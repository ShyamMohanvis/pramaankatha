"""Narrow cooperative mirror repair; no independent owner authentication."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
try:
    from .pramaankatha_learning import safe_path, tree_hash, digest, NAME, record
except ImportError:
    from pramaankatha_learning import safe_path, tree_hash, digest, NAME, record


def contents(root, relative):
    folder=safe_path(root,relative)
    if not folder.is_dir():raise ValueError('package not present')
    out={};seen=set()
    for p in sorted(folder.rglob('*')):
        safe_path(root,p.relative_to(root))
        key=p.relative_to(folder).as_posix()
        if key.casefold() in seen:raise ValueError('case collision')
        seen.add(key.casefold())
        if p.is_file():out[key]=hashlib.sha256(p.read_bytes()).hexdigest()
        elif not p.is_dir():raise ValueError('unsupported file')
    return out


def replace_bytes(p,data):
    fd,tmp=tempfile.mkstemp(prefix='.pk-',dir=p.parent)
    try:
        with os.fdopen(fd,'wb') as f:f.write(data);f.flush();os.fsync(f.fileno())
        os.replace(tmp,p)
    finally:
        if os.path.exists(tmp):os.unlink(tmp)


def repair(root,skill,relative,expected_source,expected_old,authorized=False,validate=None):
    root=root.resolve(strict=True)
    if not authorized:raise ValueError('explicit maintenance authorization required')
    if not NAME.fullmatch(skill):raise ValueError('invalid skill name')
    source_base='.agents/skills/'+skill;target_base='.claude/skills/'+skill
    source=safe_path(root,source_base+'/'+relative);target=safe_path(root,target_base+'/'+relative)
    if not source.is_file() or not target.is_file():raise ValueError('only existing regular mirror files are supported')
    lock=safe_path(root,'review/skill-learning/.mirror-writer');lock.parent.mkdir(parents=True,exist_ok=True);lock.mkdir()
    try:
        if tree_hash(root,skill)!=digest(expected_source):raise ValueError('canonical version mismatch')
        a=contents(root,source_base);b=contents(root,target_base)
        if set(a)!=set(b):raise ValueError('package topology differs')
        differences=[k for k in a if a[k]!=b[k]]
        if differences!=[relative]:raise ValueError('requires exactly one stale existing file')
        old=target.read_bytes();new=source.read_bytes()
        if hashlib.sha256(old).hexdigest()!=digest(expected_old) or hashlib.sha256(new).hexdigest()!=a[relative]:raise ValueError('preimage mismatch')
        recovery=safe_path(root,'review/skill-learning/mirror-recovery');recovery.mkdir(parents=True,exist_ok=True)
        tx=Path(tempfile.mkdtemp(prefix='repair-',dir=recovery));(tx/'preimage.bin').write_bytes(old)
        if (tx/'preimage.bin').read_bytes()!=old:raise ValueError('backup verification failed')
        (tx/'transaction.json').write_text(json.dumps({'target':str(target.relative_to(root)),'old':expected_old,'new':a[relative],'canonical':expected_source},indent=2),encoding='utf-8')
        if target.read_bytes()!=old or tree_hash(root,skill)!=digest(expected_source):raise ValueError('concurrent change before application')
        replace_bytes(target,new)
        try:
            if contents(root,target_base)!=contents(root,source_base) or tree_hash(root,skill)!=digest(expected_source) or (validate and not validate()):raise ValueError('validation failed')
        except Exception:
            if target.read_bytes()!=new:raise RuntimeError('rollback conflict; preserve current file and inspect '+str(tx))
            replace_bytes(target,old)
            if target.read_bytes()!=old:raise RuntimeError('rollback verification failed '+str(tx))
            raise
        return {'status':'MIRROR_BYTES_REPAIRED','recovery':str(tx),'regression':'PASS' if validate else 'NOT_RUN','authorization':'caller assertion; not independently authenticated'}
    finally:lock.rmdir()

if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__);ap.add_argument('--root',required=True,type=Path);ap.add_argument('--skill',required=True);ap.add_argument('--file',required=True,help='POSIX relative path inside skill');ap.add_argument('--expected-source-version',required=True);ap.add_argument('--expected-old-hash',required=True);ap.add_argument('--session',required=True,help='Stable SHA-256 maintenance session ID');ap.add_argument('--authorized-maintenance',action='store_true');args=ap.parse_args()
    try:
        root=args.root.resolve(strict=True)
        marker=safe_path(root,'review/skill-learning/PROJECT_ID.json')
        if json.loads(marker.read_text(encoding='utf-8')).get('project')!='pramaankatha':raise ValueError('project marker required')
        # The installer creates this separately reviewed allowlist, not this helper.
        approved=json.loads(safe_path(root,'review/skill-learning/MIRROR_ALLOWLIST.json').read_text(encoding='utf-8'))
        if approved.get('versions',{}).get(args.skill)!=digest(args.expected_source_version):raise ValueError('skill/version is not in reviewed mirror allowlist')
        if not args.authorized_maintenance:
            raise ValueError('explicit maintenance authorization required')
        rel = Path(args.file).as_posix()
        if rel not in {'SKILL.md', 'references/evals.md'}:
            raise ValueError('only reviewed package files may be repaired')
        def token(value):
            return hashlib.sha256(value.encode()).hexdigest()
        proposal = {
            'status': 'PROPOSED', 'incident': token(f'claude-mirror-drift/{args.skill}/{rel}'),
            'session': digest(args.session), 'evidence': digest(args.expected_old_hash),
            'candidate': token(f'{digest(args.expected_source_version)}/{digest(args.expected_old_hash)}'),
            'category': 'maintenance', 'skill': args.skill, 'context': 'claude-mirror',
            'defect': 'stale-mirror', 'check': 'Verify the mirror against its locked canonical package.'
        }
        verifier = safe_path(root, 'tools/verify_cross_agent.py')
        if not verifier.is_file():
            raise ValueError('offline verifier required')
        record(root, proposal)
        def validate():
            return subprocess.run([sys.executable, '-B', str(verifier)], cwd=root, timeout=900,
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0
        print(json.dumps(repair(root,args.skill,rel,args.expected_source_version,args.expected_old_hash,True,validate),indent=2))
    except (OSError,ValueError,RuntimeError,KeyError,subprocess.SubprocessError) as e:ap.exit(1,'BLOCKED: '+str(e)+'\n')
