import hashlib
from pathlib import Path
import tempfile
import unittest
from tools.pramaankatha_learning import tree_hash
from tools.pramaankatha_mirror import repair
from tools.pramaankatha_audit import scan

class MirrorTests(unittest.TestCase):
    def setUp(self):
        t=tempfile.TemporaryDirectory();self.addCleanup(t.cleanup);self.root=Path(t.name).resolve();self.name='pramaankatha-self-improving'
        self.src=self.root/'.agents/skills'/self.name/'SKILL.md';self.dst=self.root/'.claude/skills'/self.name/'SKILL.md'
        for p,data in [(self.src,'new'),(self.dst,'old')]:p.parent.mkdir(parents=True);p.write_text(data)
        self.version=tree_hash(self.root,self.name);self.old=hashlib.sha256(b'old').hexdigest()
    def run_repair(self,**kwargs):return repair(self.root,self.name,'SKILL.md',self.version,self.old,**kwargs)
    def test_repair(self):
        r=self.run_repair(authorized=True);self.assertEqual(self.dst.read_text(),'new');self.assertEqual((Path(r['recovery'])/'preimage.bin').read_bytes(),b'old')
    def test_unauthorized(self):
        with self.assertRaises(ValueError):self.run_repair()
        self.assertEqual(self.dst.read_text(),'old')
    def test_rollback(self):
        with self.assertRaises(ValueError):self.run_repair(authorized=True,validate=lambda:False)
        self.assertEqual(self.dst.read_text(),'old')
    def test_drift(self):
        self.dst.write_text('unexpected')
        with self.assertRaises(ValueError):self.run_repair(authorized=True)
        self.assertEqual(self.dst.read_text(),'unexpected')
    def test_audit_collisions(self):
        self.src.write_text('---\nname: example\ndescription: One\n---\n');self.dst.write_text('---\nname: example\ndescription: Two\n---\n')
        report=scan([self.src.parent.parent,self.dst.parent.parent]);self.assertEqual(report['directory_count'],2);self.assertTrue(report['collisions'][0]['divergent_manifest_hashes']);self.assertEqual(report['collisions'][0]['runtime_winner'],'NOT_VERIFIED')
