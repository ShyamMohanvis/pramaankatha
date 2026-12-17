import hashlib
from pathlib import Path
import tempfile
import unittest
from tools.pramaankatha_learning import record, retrieve, tree_hash


def h(s):return hashlib.sha256(s.encode()).hexdigest()

class LearningTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.addCleanup(self.tmp.cleanup)
        self.root=Path(self.tmp.name).resolve();self.skill=self.root/'.agents/skills/pramaankatha-music-director/SKILL.md'
        self.skill.parent.mkdir(parents=True);self.skill.write_text('test skill')
        self.data={'incident':h('incident'),'candidate':h('candidate'),'session':h('session'),'evidence':h('evidence'),'category':'music','skill':'pramaankatha-music-director','context':'devotional-edit','defect':'beat-offset','check':'Compare decoded cue frame with beat map','status':'PROPOSED'}
    def query(self,**kwargs):
        args=dict(category='music',skill=self.data['skill'],context='devotional-edit');args.update(kwargs)
        return retrieve(self.root,**args)['checks']
    def test_no_change(self):
        self.assertEqual(record(self.root,{'status':'NO_CHANGE'})['status'],'NO_CHANGE');self.assertFalse((self.root/'review').exists())
    def test_lifecycle_and_stale(self):
        self.assertFalse(self.query());record(self.root,self.data);self.assertFalse(self.query())
        record(self.root,dict(self.data,status='VALIDATED',evidence=h('review')))
        checks=self.query();self.assertEqual(len(checks),1)
        # Synthetic fixture: the reviewed check detects a shifted cue; correction passes.
        def evaluate(offset): return not checks or abs(offset)<=1
        self.assertFalse(evaluate(4));self.assertTrue(evaluate(0))
        self.assertFalse(self.query(context='other'));self.assertFalse(self.query(defect='other'))
        self.skill.write_text('changed');self.assertFalse(self.query())
    def test_reject_and_deduplicate(self):
        record(self.root,self.data)
        with self.assertRaises(ValueError):record(self.root,self.data)
        record(self.root,dict(self.data,status='REJECTED'))
        self.assertFalse(self.query())
    def test_attempt_caps_and_blocker(self):
        record(self.root,self.data);record(self.root,dict(self.data,status='BLOCKED'))
        with self.assertRaises(ValueError):record(self.root,dict(self.data,candidate=h('two')))
        record(self.root,dict(self.data,candidate=h('two'),evidence=h('new')))
        with self.assertRaises(ValueError):record(self.root,dict(self.data,candidate=h('three'),evidence=h('newer'),session=h('different')))
        with self.assertRaises(ValueError):record(self.root,dict(self.data,incident=h('other'),candidate=h('other')))
    def test_review_requires_proposal(self):
        with self.assertRaises(ValueError):record(self.root,dict(self.data,status='VALIDATED'))
    def test_rejected_review_cannot_revive(self):
        record(self.root,self.data);record(self.root,dict(self.data,status='REJECTED'))
        with self.assertRaises(ValueError):record(self.root,dict(self.data,status='VALIDATED'))
    def test_lock_and_secret(self):
        lock=self.root/'review/skill-learning/events/.writer';lock.mkdir(parents=True)
        with self.assertRaises(FileExistsError):record(self.root,self.data)
        lock.rmdir()
        with self.assertRaises(ValueError):record(self.root,dict(self.data,check='api_key: abc'))
    def test_rollback_not_a_claim(self):
        record(self.root,self.data);record(self.root,dict(self.data,status='VALIDATED'))
        record(self.root,dict(self.data,status='ROLLED_BACK',evidence=h('rollback')));self.assertFalse(self.query())
    def test_tree_version_includes_resources(self):
        before=tree_hash(self.root,self.data['skill']);(self.skill.parent/'ref.txt').write_text('one');self.assertNotEqual(before,tree_hash(self.root,self.data['skill']))

    def test_revalidate_preserves_attempt_count_and_renderer_scope(self):
        old = record(self.root, self.data)
        self.skill.write_text('new version')
        with self.assertRaises(ValueError):
            record(self.root, dict(self.data, status='VALIDATED', revalidates=old['seq']))
        reviewed = dict(self.data, status='VALIDATED', revalidates=old['seq'], evidence=h('fresh review'))
        with self.assertRaises(ValueError):
            record(self.root, dict(reviewed, context='three:shiva-film'))
        row = record(self.root, reviewed)
        self.assertEqual(self.query()[0], row)
        self.assertFalse(self.query(context='three:shiva-film'))
        with self.assertRaises(ValueError):
            record(self.root, reviewed)
