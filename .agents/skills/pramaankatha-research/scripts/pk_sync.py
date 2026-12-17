import argparse, json, sys
from pathlib import Path
from datetime import datetime, timezone, timedelta
SKILL=Path(__file__).resolve().parents[1]
CONFIG=json.loads((SKILL/'brand.json').read_text(encoding='utf-8'))
SCOPE='https://www.googleapis.com/auth/spreadsheets.readonly'

def column(n):
    s=''
    while n: n,r=divmod(n-1,26);s=chr(65+r)+s
    return s

def validate(doc,now=None):
    now=now or datetime.now(timezone.utc)
    if doc.get('spreadsheet_id')!=CONFIG['spreadsheet_id']: raise ValueError('Wrong spreadsheet ID')
    tabs=doc.get('tabs',{})
    for name,header in CONFIG['headers'].items():
        rows=tabs.get(name)
        if not isinstance(rows,list) or not rows or rows[0]!=header: raise ValueError('Wrong/missing header: '+name)
    if len(tabs['Master Dashboard'])<2 or tabs['Master Dashboard'][1][:2]!=['Brand ID','PK']: raise ValueError('Brand ID mismatch')
    roster=[r for r in tabs['Competitor Tracker'][1:] if r and r[0]]
    if len(roster)!=25: raise ValueError('Roster count mismatch')
    for region,handles in CONFIG['competitors'].items():
        got=[r[0] for r in roster if len(r)>1 and r[1]==region]
        if sorted(got)!=sorted(handles): raise ValueError('Roster mismatch: '+region)
    for name in CONFIG['headers']:
        if name in ('Master Dashboard','Competitor Tracker'): continue
        keys=set()
        for row in tabs[name][1:]:
            if not row or not row[0]: continue
            key=row[0]
            if not isinstance(key,str) or not key.startswith('PK|'): raise ValueError('Foreign key: '+name)
            if key in keys: raise ValueError('Duplicate key: '+name+' '+key)
            keys.add(key)
    fetched=datetime.fromisoformat(doc['fetched_at'].replace('Z','+00:00'))
    if fetched.tzinfo is None: raise ValueError('Timestamp must have timezone')
    age=(now-fetched).total_seconds()/3600
    fresh=0<=age<=CONFIG['max_snapshot_age_hours']
    reports=[r for r in tabs['Daily Research'][1:] if r and r[0]]
    saved=[r for r in reports if len(r)>=10 and str(r[9]).strip().lower() in ('saved','verified','saved and verified','export verified','historical import')]
    latest=max((str(r[1]) for r in saved if len(r)>1),default=None)
    # Conservative: today's or yesterday's IST date is required in addition to a fresh snapshot.
    ist=timezone(timedelta(hours=5,minutes=30)); local_date=now.astimezone(ist).date()
    try: report_fresh=latest is not None and 0 <= (local_date-datetime.fromisoformat(latest).date()).days <= 1
    except ValueError: report_fresh=False
    ready=[r[0] for r in tabs['Trial Reel Ideas'][1:] if len(r)>9 and r[0] and r[9]=='Ready']
    return {'brand':'PK','snapshot_fresh':fresh,'latest_verified_report_date':latest,'report_fresh':report_fresh,'ready_ids':ready if fresh and report_fresh else [],'research_candidate_count':sum(1 for r in tabs['Trial Reel Ideas'][1:] if len(r)>9 and r[9]=='Research'),'owned_analytics_rows':sum(1 for r in tabs['Trial Performance'][1:] if r and r[0]),'warning':'Queue readiness is not source/rights verification or user approval. Unknown export status is not verified.'}

def fetch(client=None, require_analytics=False, *, api=None):
    from pk_sheets_access import connect
    from validate_learning import fetch_account_analytics
    if client is not None:
        raise ValueError('Use pk_sheets_access.py --enroll-desktop for encrypted read-only enrollment')
    if api is None:
        api=connect()
    sid=CONFIG['spreadsheet_id']; meta=api.get(spreadsheetId=sid,fields='sheets(properties(title,gridProperties(rowCount,columnCount)))').execute()
    sizes={s['properties']['title']:s['properties']['gridProperties'] for s in meta['sheets']}
    # Read brand identity before larger reads.
    check=api.values().get(spreadsheetId=sid,range="'Master Dashboard'!B2").execute().get('values',[])
    if check!=[['PK']]: raise ValueError('Brand ID mismatch')
    tabs={}
    for name,header in CONFIG['headers'].items():
        if name not in sizes: raise ValueError('Missing tab '+name)
        end=min(sizes[name]['rowCount'],15) if name=='Master Dashboard' else sizes[name]['rowCount']
        rows=[]; width=len(header)
        # Bound each read; retain blank positions across pages.
        for start in range(1,end+1,500):
            stop=min(start+499,end)
            vals=api.values().get(spreadsheetId=sid,range=f"'{name}'!A{start}:{column(width)}{stop}",valueRenderOption='UNFORMATTED_VALUE').execute().get('values',[])
            rows.extend(vals+[[]]*(stop-start+1-len(vals)))
        while rows and not rows[-1]: rows.pop()
        tabs[name]=rows
    doc={'spreadsheet_id':sid,'fetched_at':datetime.now(timezone.utc).isoformat(),'tabs':tabs}
    try:
        doc['learning_analytics']=fetch_account_analytics(api)
        from pk_media_metadata import enrich
        enrich(doc['learning_analytics']['prior_observations'])
    except Exception as error:
        if require_analytics:
            reason = str(error) if isinstance(error, ValueError) else type(error).__name__
            raise ValueError(f'Exact-account production analytics read failed: {reason}') from None
        doc['learning_analytics_unavailable']=True
    return doc

def main():
    p=argparse.ArgumentParser(description='PK-only read/validate; no sheet writes');g=p.add_mutually_exclusive_group(required=True);g.add_argument('--oauth-client');g.add_argument('--existing-oauth',action='store_true');g.add_argument('--input');p.add_argument('--output');args=p.parse_args()
    try:
        if args.input:
            doc=json.loads(Path(args.input).read_text(encoding='utf-8'))
        else:
            doc=fetch(args.oauth_client, require_analytics=args.existing_oauth)
        result=validate(doc)
        if args.output:
            out=Path(args.output);out.parent.mkdir(parents=True,exist_ok=True);tmp=out.with_suffix(out.suffix+'.tmp');tmp.write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf-8');tmp.replace(out)
        print(json.dumps(result,ensure_ascii=False,indent=2));return 0
    except Exception as e:
        print('PK CHECK FAILED: '+str(e),file=sys.stderr);return 1
if __name__=='__main__':sys.exit(main())
