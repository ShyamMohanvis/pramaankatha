"""Shared PK checkpoints with draft-only delivery after the final verified QA checkpoint."""
import argparse, datetime as dt, hashlib, json, sqlite3, sys
from pathlib import Path
from pk_sync import validate, CONFIG
from pk_intelligence import read_json, verify_receipt
from pk_qualify import verify_ready
from validate_learning import validate as validate_experiment
STAGES=('learning','script','scene_plan','render','qa')
AGENTS=('codex','antigravity','claude')

def digest(p):
    with p.open('rb') as f: return hashlib.file_digest(f,'sha256').hexdigest() if hasattr(hashlib,'file_digest') else hashlib.sha256(f.read()).hexdigest()

def now(): return dt.datetime.now(dt.timezone.utc).isoformat()

class Ledger:
    def __init__(self, workspace):
        self.root=Path(workspace).resolve(strict=True)
        config=self.root/'.agents/skills/pramaankatha-research/brand.json'
        c=json.loads(config.read_text(encoding='utf-8'))
        if c.get('brand_id')!='PK' or c.get('spreadsheet_id')!=CONFIG['spreadsheet_id']: raise ValueError('PK workspace marker mismatch')
        state=self.root/'.pk-workflow';state.mkdir(exist_ok=True)
        if state.is_symlink() or state.resolve().parent!=self.root: raise ValueError('Unsafe state directory')
        db=state/'jobs.sqlite3'
        if db.is_symlink(): raise ValueError('Unsafe database path')
        self.db=sqlite3.connect(db,timeout=5,isolation_level=None)
        self.db.row_factory=sqlite3.Row
        self.db.execute('CREATE TABLE IF NOT EXISTS jobs (idea TEXT PRIMARY KEY, owner TEXT, status TEXT NOT NULL, stage INTEGER NOT NULL DEFAULT 0, approval TEXT NOT NULL, snapshot_sha TEXT NOT NULL, updated TEXT NOT NULL)')
        self.db.execute('CREATE TABLE IF NOT EXISTS checkpoints (idea TEXT, stage INTEGER, path TEXT NOT NULL, sha TEXT NOT NULL, PRIMARY KEY(idea,stage))')
        self.db.execute('CREATE TABLE IF NOT EXISTS experiment_receipts (idea TEXT PRIMARY KEY, path TEXT NOT NULL, sha TEXT NOT NULL)')
        self.db.execute('CREATE TABLE IF NOT EXISTS intelligence_receipts (idea TEXT PRIMARY KEY, receipt TEXT NOT NULL, source TEXT NOT NULL, sha TEXT NOT NULL, source_sha TEXT NOT NULL)')
        self.db.execute('CREATE TABLE IF NOT EXISTS qualification_receipts (idea TEXT PRIMARY KEY, receipt TEXT NOT NULL, sha TEXT NOT NULL)')
    def get(self,idea):
        r=self.db.execute('SELECT * FROM jobs WHERE idea=?',(idea,)).fetchone()
        if not r: raise ValueError('Job not found')
        return dict(r)
    def verify(self,idea):
        for r in self.db.execute('SELECT * FROM checkpoints WHERE idea=?',(idea,)):
            p=self.artifact(r['path'])
            if digest(p)!=r['sha']: raise ValueError('Checkpoint changed: '+r['path'])
        receipt = self.db.execute('SELECT path,sha FROM experiment_receipts WHERE idea=?',(idea,)).fetchone()
        if receipt and digest(self.artifact(receipt['path'])) != receipt['sha']:
            raise ValueError('Experiment receipt changed: ' + receipt['path'])
        intelligence = self.db.execute('SELECT * FROM intelligence_receipts WHERE idea=?',(idea,)).fetchone()
        if intelligence and (digest(self.evidence_path(intelligence['receipt'])) != intelligence['sha'] or
                             digest(self.evidence_path(intelligence['source'])) != intelligence['source_sha']):
            raise ValueError('Pre-production intelligence evidence changed')
        qualification = self.db.execute('SELECT * FROM qualification_receipts WHERE idea=?',(idea,)).fetchone()
        if qualification and digest(self.evidence_path(qualification['receipt'])) != qualification['sha']:
            raise ValueError('Ready qualification evidence changed')

    def artifact(self,path):
        p=(self.root/path).resolve(strict=True)
        if not p.is_relative_to(self.root) or not p.is_file() or not p.stat().st_size or p.is_relative_to(self.root/'.pk-workflow'): raise ValueError('Artifact must be a nonempty workspace file outside state directory')
        return p
    def evidence_path(self, path):
        candidate = (self.root / path).resolve(strict=True)
        if not candidate.is_relative_to(self.root) or not candidate.is_file() or not candidate.stat().st_size:
            raise ValueError('Intelligence evidence must be stored inside the PK workspace')
        return candidate

    def intelligence_binding(self, idea, snapshot, intelligence, qualification, approval):
        if not snapshot or not intelligence:
            raise ValueError('Fresh pre-production intelligence receipt and snapshot required')
        source = self.evidence_path(snapshot)
        receipt = self.evidence_path(intelligence)
        doc = read_json(source)
        result = validate(doc)
        if idea not in result['ready_ids']:
            raise ValueError('Idea not Ready in fresh verified snapshot')
        proof = verify_receipt(read_json(receipt), doc)
        if proof['mode'] != 'intelligence_verified' or proof['decision']['idea_id'] != idea:
            raise ValueError('Production requires a verified intelligence receipt for this exact Ready idea')
        if not qualification:
            raise ValueError('Verified Research-to-Ready qualification receipt required')
        ready = self.evidence_path(qualification)
        state = verify_ready(read_json(ready), doc, proof, approval)
        if state['idea_id'] != idea:
            raise ValueError('Qualification belongs to another idea')
        return ((idea,str(receipt.relative_to(self.root)),str(source.relative_to(self.root)),digest(receipt),digest(source)),
                (idea,str(ready.relative_to(self.root)),digest(ready)))

    def apply(self,cmd,idea,agent=None,snapshot=None,approval=None,stage=None,path=None,intelligence=None,qualification=None):
        if not isinstance(idea,str) or not idea.startswith('PK|') or not idea[3:].strip(): raise ValueError('Invalid PK idea ID')
        if cmd!='status' and agent not in AGENTS: raise ValueError('Invalid agent')
        self.db.execute('BEGIN IMMEDIATE')
        try:
            if cmd=='claim':
                if not approval or not approval.strip(): raise ValueError('Explicit job approval reference required')
                if self.db.execute("SELECT 1 FROM jobs WHERE status='active'").fetchone(): raise ValueError('Another local job is active; pause it first')
                binding,ready=self.intelligence_binding(idea,snapshot,intelligence,qualification,approval)
                self.db.execute('INSERT INTO jobs VALUES (?,?,?,?,?,?,?)',(idea,agent,'active',0,approval,binding[-1],now()))
                self.db.execute('INSERT INTO intelligence_receipts VALUES (?,?,?,?,?)',binding)
                self.db.execute('INSERT INTO qualification_receipts VALUES (?,?,?)',ready)
            elif cmd=='refresh-intelligence':
                job=self.get(idea)
                if job['status']!='active' or job['owner']!=agent or job['stage']>STAGES.index('script'):
                    raise ValueError('Only the active owner may refresh intelligence before the script checkpoint')
                self.verify(idea)
                old_ready=self.db.execute('SELECT receipt FROM qualification_receipts WHERE idea=?',(idea,)).fetchone()
                binding,ready=self.intelligence_binding(idea,snapshot,intelligence,
                    qualification or (old_ready['receipt'] if old_ready else None),job['approval'])
                self.db.execute('INSERT OR REPLACE INTO intelligence_receipts VALUES (?,?,?,?,?)',binding)
                self.db.execute('INSERT OR REPLACE INTO qualification_receipts VALUES (?,?,?)',ready)
                self.db.execute('UPDATE jobs SET snapshot_sha=?,updated=? WHERE idea=?',(binding[-1],now(),idea))
            elif cmd=='recover':
                r=self.get(idea)
                if r['status']!='active' or not approval or not approval.strip(): raise ValueError('Recovery requires active job and explicit user confirmation old agent AND renderer stopped')
                self.verify(idea)
                self.db.execute("UPDATE jobs SET owner=?,status='paused',updated=? WHERE idea=?",(agent,now(),idea))
            elif cmd=='resume':
                r=self.get(idea)
                if r['status']!='paused': raise ValueError('Only paused jobs can resume')
                if self.db.execute("SELECT 1 FROM jobs WHERE status='active'").fetchone(): raise ValueError('Another local job is active')
                self.verify(idea)
                self.db.execute("UPDATE jobs SET owner=?,status='active',updated=? WHERE idea=?",(agent,now(),idea))
            elif cmd in ('pause','checkpoint'):
                r=self.get(idea)
                if r['status']!='active' or r['owner']!=agent: raise ValueError('Not current active owner')
                self.verify(idea)
                if cmd=='pause': self.db.execute("UPDATE jobs SET status='paused',updated=? WHERE idea=?",(now(),idea))
                else:
                    i=r['stage']
                    if i>=len(STAGES) or stage!=STAGES[i]: raise ValueError('Wrong next stage')
                    if stage=='script':
                        proof=self.db.execute('SELECT * FROM intelligence_receipts WHERE idea=?',(idea,)).fetchone()
                        if not proof: raise ValueError('Script checkpoint requires pre-production intelligence evidence')
                        verify_receipt(read_json(self.evidence_path(proof['receipt'])),read_json(self.evidence_path(proof['source'])))
                    p=self.artifact(path)
                    if stage == 'learning':
                        receipt = self.artifact(p.with_name('EXPERIMENT_RECEIPT.json'))
                        if receipt == p:
                            raise ValueError('The learning report and experiment receipt must be separate files')
                        raw_receipt = receipt.read_bytes()
                        data = json.loads(raw_receipt.decode('utf-8-sig'))
                        if data.get('idea_id') != idea or validate_experiment(data)['state'] != 'planned':
                            raise ValueError('Learning requires a planned experiment for this idea')
                        self.db.execute('INSERT INTO experiment_receipts VALUES (?,?,?)',
                                        (idea,str(receipt.relative_to(self.root)),hashlib.sha256(raw_receipt).hexdigest()))
                    rel=str(p.relative_to(self.root))
                    if self.db.execute('SELECT 1 FROM checkpoints WHERE idea=? AND path=?',(idea,rel)).fetchone(): raise ValueError('Each stage needs a distinct immutable artifact')
                    self.db.execute('INSERT INTO checkpoints VALUES (?,?,?,?)',(idea,i,str(p.relative_to(self.root)),digest(p)))
                    self.db.execute('UPDATE jobs SET stage=?,status=?,updated=? WHERE idea=?',(i+1,'complete' if i+1==len(STAGES) else 'active',now(),idea))
            elif cmd=='status': self.verify(idea)
            else: raise ValueError('Unknown command')
            result=self.get(idea);result['next_stage']=STAGES[result['stage']] if result['stage']<len(STAGES) else None
            result['checkpoints']=[dict(r) for r in self.db.execute('SELECT * FROM checkpoints WHERE idea=? ORDER BY stage',(idea,))]
            self.db.execute('COMMIT');return result
        except Exception:
            self.db.execute('ROLLBACK');raise

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--workspace',required=True);p.add_argument('command',choices=['claim','resume','pause','recover','checkpoint','status','studio-retry','refresh-intelligence']);p.add_argument('--idea',required=True);p.add_argument('--agent',choices=AGENTS);p.add_argument('--snapshot');p.add_argument('--intelligence');p.add_argument('--qualification');p.add_argument('--approval');p.add_argument('--stage',choices=STAGES);p.add_argument('--artifact');a=p.parse_args()
    try:
        ledger=Ledger(a.workspace)
        action='status' if a.command=='studio-retry' else a.command
        job=ledger.apply(action,a.idea,a.agent,a.snapshot,a.approval,a.stage,a.artifact,a.intelligence,a.qualification)
        if a.command=='studio-retry' or (a.command=='checkpoint' and a.stage=='qa'):
            if job['status']!='complete' or ledger.root!=Path(__file__).resolve().parents[4]:
                raise ValueError('Studio handoff requires a completed job in the PramaanKatha production workspace')
            sys.path.insert(0,str(ledger.root/'distribution/cloud'))
            from studio_handoff import checkpoint_handoff
            job['studio']=checkpoint_handoff(ledger,job)
        print(json.dumps(job,indent=2));return 0
    except Exception as e: print('PK JOB BLOCKED: '+str(e),file=sys.stderr);return 1
if __name__=='__main__':sys.exit(main())
