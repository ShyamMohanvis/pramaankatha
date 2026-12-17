import unittest, sys, copy
from datetime import datetime,timezone,timedelta
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from pk_sync import validate,CONFIG,column
NOW=datetime(2026,11,30,12,tzinfo=timezone.utc)
def sample():
    tabs={k:[v[:]] for k,v in CONFIG['headers'].items()}
    tabs['Master Dashboard'].append(['Brand ID','PK'])
    for region,handles in CONFIG['competitors'].items():
        tabs['Competitor Tracker'].extend([[h,region,'','','Fixed'] for h in handles])
    return {'spreadsheet_id':CONFIG['spreadsheet_id'],'fetched_at':NOW.isoformat(),'tabs':tabs}
class Test(unittest.TestCase):
    def test_cold_start(self):
        r=validate(sample(),NOW);self.assertEqual(r['ready_ids'],[]);self.assertEqual(r['owned_analytics_rows'],0)
    def test_wrong_id(self):
        d=sample();d['spreadsheet_id']='wrong';self.assertRaises(ValueError,validate,d,NOW)
    def test_wrong_brand(self):
        d=sample();d['tabs']['Master Dashboard'][1][1]='OTHER';self.assertRaises(ValueError,validate,d,NOW)
    def test_schema(self):
        d=sample();d['tabs']['Story Sources'][0]=['bad'];self.assertRaises(ValueError,validate,d,NOW)
    def test_roster(self):
        d=sample();d['tabs']['Competitor Tracker'].pop();self.assertRaises(ValueError,validate,d,NOW)
    def test_duplicate(self):
        d=sample();d['tabs']['Trial Reel Ideas'] += [['PK|x'],['PK|x']];self.assertRaises(ValueError,validate,d,NOW)
    def test_foreign_key(self):
        d=sample();d['tabs']['Learning Memory'].append(['OTHER|x']);self.assertRaises(ValueError,validate,d,NOW)
    def test_ready_with_verified_report(self):
        d=sample();d['tabs']['Daily Research'].append(['PK|run','2026-11-30',25,25,0,0,'','','','SAVED']);d['tabs']['Trial Reel Ideas'].append(['PK|x']+['']*8+['Ready']);self.assertEqual(validate(d,NOW)['ready_ids'],['PK|x'])
        d['fetched_at']=(NOW-timedelta(hours=40)).isoformat();self.assertEqual(validate(d,NOW)['ready_ids'],[])
    def test_not_saved(self):
        d=sample();d['tabs']['Daily Research'].append(['PK|run','2026-11-30',25,25,0,0,'','','','NOT SAVED']);d['tabs']['Trial Reel Ideas'].append(['PK|x']+['']*8+['Ready']);self.assertEqual(validate(d,NOW)['ready_ids'],[])
    def test_columns(self):self.assertEqual((column(19),column(27)),('S','AA'))
