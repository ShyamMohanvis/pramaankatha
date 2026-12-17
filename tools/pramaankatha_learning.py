"""Offline cooperative learning ledger. Review status is advisory, not authorization."""
import argparse
import hashlib
import json
import ntpath
import os
from pathlib import Path
import re
import stat
import sys
from contextlib import contextmanager

HEX = re.compile(r'[0-9a-fA-F]{64}\Z')
NAME = re.compile(r'[a-z0-9]+(?:-[a-z0-9]+)*\Z')
STATES = {'PROPOSED','VALIDATED','REJECTED','OBSOLETE','BLOCKED','ROLLED_BACK'}


def digest(value):
    if not isinstance(value, str) or not HEX.fullmatch(value):
        raise ValueError('expected 64 hexadecimal characters')
    return value.lower()


def safe_path(root, relative):
    rel = Path(relative)
    if rel.is_absolute() or rel.drive or any(
        x in ('..', '') or ':' in x or x.endswith((' ', '.')) or ntpath.isreserved(x)
        for x in rel.parts
    ):
        raise ValueError('unsafe relative path')
    current = root
    for part in rel.parts:
        current = current / part
        try:
            info = current.lstat()
        except FileNotFoundError:
            continue
        if (stat.S_ISLNK(info.st_mode)
                or getattr(info, 'st_file_attributes', 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT
                or stat.S_ISREG(info.st_mode) and info.st_nlink != 1):
            raise ValueError('alias/reparse path refused')
    if not current.resolve().is_relative_to(root):
        raise ValueError('path escape')
    return current


def tree_hash(root, skill):
    if not NAME.fullmatch(skill):
        raise ValueError('invalid skill name')
    folder = safe_path(root, '.agents/skills/' + skill)
    if not (folder / 'SKILL.md').is_file():
        raise ValueError('canonical skill missing')
    rows = []
    seen = set()
    for f in sorted(folder.rglob('*')):
        rel = f.relative_to(folder).as_posix()
        safe_path(root, f.relative_to(root))
        if rel.casefold() in seen:
            raise ValueError('case-insensitive collision')
        seen.add(rel.casefold())
        if f.is_file():
            rows.append([rel, hashlib.sha256(f.read_bytes()).hexdigest()])
        elif not f.is_dir():
            raise ValueError('unsupported file type')
    return hashlib.sha256(json.dumps(rows, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()


def store(root):
    return safe_path(root, 'review/skill-learning/events')


def records(root):
    folder = store(root)
    if not folder.exists():
        return []
    result = []
    for f in sorted(folder.glob('*.json')):
        safe_path(root, f.relative_to(root))
        row = json.loads(f.read_text(encoding='utf-8'))
        if row.get('project') != 'pramaankatha' or row.get('seq') != len(result)+1 or f.name != f'{len(result)+1:012d}.json':
            raise ValueError('ledger scope or sequence invalid')
        result.append(row)
    return result


@contextmanager
def writer(root):
    folder = store(root)
    folder.mkdir(parents=True, exist_ok=True)
    lock = folder / '.writer'
    lock.mkdir()  # fail closed on concurrent or interrupted writer; never auto-clear
    try:
        yield folder
    finally:
        lock.rmdir()


def clean_text(value, maxlen=500):
    if not isinstance(value, str) or not value.strip() or len(value)>maxlen or any(ord(c)<32 for c in value):
        raise ValueError('invalid text field')
    # This is only a basic guard, not comprehensive secret detection.
    if re.search(r'(?i)(bearer\s+\S+|sk-[a-z0-9_-]{12,}|(?:api[_ -]?key|password|secret)\s*[:=])', value):
        raise ValueError('possible secret; sanitize before recording')
    return value.strip()


def record(root, data):
    """Record a candidate or review decision; no edits to canonical skill files."""
    root = root.resolve(strict=True)
    state = data.get('status')
    if state == 'NO_CHANGE':
        return {'status':'NO_CHANGE'}
    if state not in STATES:
        raise ValueError('invalid status')
    row = {'project':'pramaankatha','status':state}
    for key in ('incident','evidence','candidate','session'):
        row[key] = digest(data.get(key))
    for key in ('category','skill','context','defect','check'):
        row[key] = clean_text(data.get(key), 1000 if key=='check' else 160)
    row['version'] = tree_hash(root, row['skill'])
    with writer(root) as folder:
        history = records(root)
        previous = [r for r in history if r['incident']==row['incident'] and r['candidate']==row['candidate']]
        revalidation = data.get('revalidates')
        if revalidation is not None:
            if (state != 'VALIDATED' or not previous or type(revalidation) is not int
                    or previous[-1]['seq'] != revalidation
                    or previous[-1]['status'] not in {'PROPOSED', 'VALIDATED'}
                    or previous[-1]['version'] == row['version']
                    or previous[-1]['evidence'] == row['evidence']):
                raise ValueError('revalidation requires the latest eligible old-version record and fresh review evidence')
            for key in ('category','skill','context','defect','check','session'):
                if previous[-1][key] != row[key]:
                    raise ValueError('revalidation does not match candidate: '+key)
            row['revalidates'] = revalidation
        elif state=='PROPOSED':
            if any(r['incident']==row['incident'] and r['status']=='BLOCKED' and r['evidence']==row['evidence'] for r in history):
                raise ValueError('unchanged blocker')
            if previous:
                raise ValueError('duplicate candidate')
            attempts = [r for r in history if r['status']=='PROPOSED']
            if sum(r['incident']==row['incident'] for r in attempts)>=2 or sum(r['session']==row['session'] for r in attempts)>=2:
                raise ValueError('attempt limit reached')
        else:
            if not previous or previous[-1]['status'] not in {'PROPOSED','VALIDATED','BLOCKED'}:
                raise ValueError('review requires an existing eligible candidate')
            first = previous[-1]
            for key in ('category','skill','context','defect','check','version','session'):
                if first[key]!=row[key]:
                    raise ValueError('review does not match candidate: '+key)
            if previous[-1]['status']==state and previous[-1]['evidence']==row['evidence']:
                raise ValueError('duplicate decision')
        row['seq']=len(history)+1
        row['review_is_caller_assertion']=True
        target=folder/f"{row['seq']:012d}.json"
        tmp=folder/f".{row['seq']:012d}.{os.getpid()}.tmp"
        try:
            with tmp.open('x', encoding='utf-8') as f:
                json.dump(row,f,ensure_ascii=False,indent=2)
                f.flush(); os.fsync(f.fileno())
            # cooperative lock only; arbitrary writes by same user are not restricted
            if target.exists():
                raise ValueError('concurrent ledger modification')
            os.replace(tmp,target)
        finally:
            if tmp.exists():tmp.unlink()
    return row


def retrieve(root, category, skill, context, defect=None):
    root=root.resolve(strict=True)
    version=tree_hash(root,skill)
    latest={}
    for row in records(root):
        latest[(row['incident'],row['candidate'])]=row
    result=[]; seen=set()
    for row in sorted(latest.values(),key=lambda r:r['seq'],reverse=True):
        if (row['status']!='VALIDATED' or row['version']!=version or row['category']!=category or row['skill']!=skill or row['context']!=context or (defect is not None and row['defect']!=defect)):
            continue
        normalized=' '.join(row['check'].casefold().split())
        if normalized in seen:continue
        seen.add(normalized); result.append(row)
        if len(result)==5:break
    return {'status':'ADVISORY_ONLY','checks':result}


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--root',required=True,type=Path,help='Explicit verified PramaanKatha project root')
    sp=ap.add_subparsers(dest='cmd',required=True)
    r=sp.add_parser('record',help='Read sanitized JSON candidate/review from file'); r.add_argument('json_file',type=Path)
    q=sp.add_parser('retrieve'); q.add_argument('--category',required=True); q.add_argument('--skill',required=True);q.add_argument('--context',required=True);q.add_argument('--defect')
    h=sp.add_parser('version');h.add_argument('skill')
    args=ap.parse_args()
    try:
        root=args.root.resolve(strict=True)
        if not (root/'review/skill-learning/PROJECT_ID.json').is_file() or json.loads(safe_path(root,'review/skill-learning/PROJECT_ID.json').read_text(encoding='utf-8')).get('project')!='pramaankatha':
            raise ValueError('verified PramaanKatha project marker required; see installation instructions')
        if args.cmd=='record': result=record(root,json.loads(args.json_file.read_text(encoding='utf-8')))
        elif args.cmd=='retrieve': result=retrieve(root,args.category,args.skill,args.context,args.defect)
        else:result={'version':tree_hash(root,args.skill)}
        print(json.dumps(result,ensure_ascii=False,indent=2))
    except (OSError,ValueError,KeyError,TypeError) as e:
        print('BLOCKED: '+str(e),file=sys.stderr);return 1
    return 0

if __name__=='__main__':raise SystemExit(main())
