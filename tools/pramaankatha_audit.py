"""Read-only inventory. No third-party skill execution. Output JSON to stdout."""
import argparse
from collections import defaultdict
import hashlib
import json
from pathlib import Path
import re


def is_alias(p):
    return p.is_symlink() or (hasattr(p,'is_junction') and p.is_junction())


def sha(p):
    h=hashlib.sha256()
    with p.open('rb') as f:
        for chunk in iter(lambda:f.read(1024*1024),b''):h.update(chunk)
    return h.hexdigest()


def scan(roots):
    report={'scope':'direct child directories; metadata screening, not full YAML or execution','roots':[],'entries':[],'errors':[]}
    names=defaultdict(list);seen=set()
    for requested in roots:
        try:
            root=requested.resolve(strict=True)
            if not root.is_dir():raise ValueError('not a directory')
            if root in seen:continue
            seen.add(root);report['roots'].append(str(root))
            for f in sorted(root.iterdir()):
                if not f.is_dir():continue
                row={'root':str(root),'folder':f.name,'path':str(f),'status':'NOT_VERIFIED'}
                report['entries'].append(row)
                if is_alias(f):row['status']='ALIAS_NOT_SCANNED';continue
                manifest=f/'SKILL.md'
                if not manifest.is_file():row['status']='MISSING_TOP_LEVEL_MANIFEST';continue
                if is_alias(manifest):row['status']='ALIAS_NOT_SCANNED';continue
                try:
                    raw=manifest.read_text(encoding='utf-8-sig')
                    parts=re.match(r'\A---\s*\n(.*?)\n---\s*(?:\n|$)',raw,re.S)
                    meta=parts.group(1) if parts else ''
                    name=re.search(r'^name:\s*([^\n]+)',meta,re.M)
                    desc=re.search(r'^description:\s*(\S.*)',meta,re.M)
                    row['name']=(name.group(1).strip().strip('"\'')) if name else None
                    row['sha256']=sha(manifest)
                    row['status']='FIELDS_PRESENT' if name and desc else 'METADATA_REVIEW_REQUIRED'
                    row['possible_missing_relative_links']=[]
                    for link in re.findall(r'\]\(([^\s)]+)\)',raw):
                        link=link.split('#')[0]
                        if not link or ':' in link or link.startswith('/'):continue
                        if not (f/link).exists():row['possible_missing_relative_links'].append(link)
                    if row['name']:names[row['name'].casefold()].append(row)
                except (OSError,UnicodeError) as e:row['status']='READ_ERROR';row['error']=str(e)
        except (OSError,ValueError) as e:report['errors'].append({'root':str(requested),'error':str(e)})
    report['collisions']=[{'name':n,'paths':[r['path'] for r in v],'divergent_manifest_hashes':len({r['sha256'] for r in v})>1,'runtime_winner':'NOT_VERIFIED'} for n,v in sorted(names.items()) if len(v)>1]
    report['directory_count']=len(report['entries']);return report

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__);ap.add_argument('roots',nargs='+',type=Path);args=ap.parse_args();result=scan(args.roots);print(json.dumps(result,ensure_ascii=False,indent=2));raise SystemExit(1 if result['errors'] or any(r['status']=='READ_ERROR' for r in result['entries']) else 0)
