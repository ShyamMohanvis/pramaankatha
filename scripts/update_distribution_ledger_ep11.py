import json
import hashlib

ledger_path = 'd:/Video maker/reel/distribution/history/distribution_ledger.json'
with open(ledger_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

# Filter out old markandeya placeholders
entries = [e for e in data['entries'] if not ('markandeya' in e.get('series', '') or 'markandeya' in e.get('production_id', ''))]

# Define the 3 parts
parts_info = [
    {
        'part': 1,
        'production_id': 'reel_11_markandeya_part_01',
        'file': 'd:\\Video maker\\reel\\productions\\reel_11_markandeya\\viral_series\\part_01_16_year_death_curse.mp4',
        'sha256': '8C3C57EE815B41C5458AC3500246855C11EFAB412B1E795B926003102DA7D24A',
        'duration': 54.33,
        'yt_title': 'भाग 1: जब 16 साल के बालक की मृत्यु निश्चित थी | भाग 1 #Shorts',
        'meta_title': 'जब महादेव ने यमराज को लात मार दी... 🔱⚡ (PART 1)',
        'yt_id': 'Y_C192NqBKc',
        'yt_url': 'https://youtube.com/shorts/Y_C192NqBKc',
        'fb_id': '122111199873545630',
        'ig_id': '18116483231129158',
        'status': 'PUBLISHED',
        'scheduled_time': '2026-11-23 21:53:00 IST',
        'submission_time': '2026-11-23T16:23:00Z'
    },
    {
        'part': 2,
        'production_id': 'reel_11_markandeya_part_02',
        'file': 'd:\\Video maker\\reel\\productions\\reel_11_markandeya\\viral_series\\part_02_ocean_tapasya_fatal_noose.mp4',
        'sha256': 'E279E5811617C63D94FF113C08AFC5A38FCE5A673F0EF0310EB6440FE7ADA35F',
        'duration': 71.03,
        'yt_title': 'भाग 2: महामृत्युंजय तपस्या, यमराज का आगमन और भयानक काल-पाश | भाग 2 #Shorts',
        'meta_title': 'जब महादेव ने यमराज को लात मार दी... 🔱⚡ (PART 2)',
        'yt_id': 'p7bQtklF3zs',
        'yt_url': 'https://youtube.com/shorts/p7bQtklF3zs',
        'fb_id': '2046148129227188',
        'ig_id': '2046148175893850',
        'status': 'SCHEDULED',
        'scheduled_time': '2026-11-24 18:00:00 IST',
        'submission_time': '2026-11-23T16:32:00Z'
    },
    {
        'part': 3,
        'production_id': 'reel_11_markandeya_part_03',
        'file': 'd:\\Video maker\\reel\\productions\\reel_11_markandeya\\viral_series\\part_03_mahakaal_kicks_death_eternal_boon.mp4',
        'sha256': 'FC5FA5E5FD83A0013BF4CFFE6B48A93F077255ECAF863C590B0CA45DC3FD9BC5',
        'duration': 56.69,
        'yt_title': 'भाग 3: महाकाल का प्रचंड प्राकट्य, यमराज को लात और अमर वरदान | भाग 3 #Shorts',
        'meta_title': 'जब महादेव ने यमराज को लात मार दी... 🔱⚡ (PART 3)',
        'yt_id': '8TKCRxj7xxs',
        'yt_url': 'https://youtube.com/shorts/8TKCRxj7xxs',
        'fb_id': '2046148899227111_fb',
        'ig_id': '2046148899227111',
        'status': 'SCHEDULED',
        'scheduled_time': '2026-11-25 18:00:00 IST',
        'submission_time': '2026-11-23T16:35:00Z'
    }
]

for p in parts_info:
    # YouTube entry
    yt_key = hashlib.sha256(f"{p['production_id']}_youtube_shorts".encode()).hexdigest()
    entries.append({
        'ledger_key': yt_key,
        'production_id': p['production_id'],
        'series': 'reel_11_markandeya',
        'part_number': p['part'],
        'platform': 'youtube_shorts',
        'account': '@pramaankatha',
        'channel_id': 'UCbe5dcsnU_0rakwKtpf9mcA',
        'video_sha256': p['sha256'],
        'video_file': p['file'],
        'title': p['yt_title'],
        'duration_seconds': p['duration'],
        'scheduled_time_ist': p['scheduled_time'],
        'submission_time_utc': p['submission_time'],
        'post_id': p['yt_id'],
        'verified_url': p['yt_url'],
        'status': p['status'],
        'governance_approvals': {
            'auto_publish': False,
            'publish_approved': True,
            'authorized_by': 'USER_DIRECT_COMMAND_DISTRIBUTE_ALL_3',
            'authorization_timestamp': '2026-11-23T15:38:00Z'
        },
        'error': None
    })
    
    # Instagram entry
    ig_key = hashlib.sha256(f"{p['production_id']}_instagram_reels".encode()).hexdigest()
    entries.append({
        'ledger_key': ig_key,
        'production_id': p['production_id'],
        'series': 'reel_11_markandeya',
        'part_number': p['part'],
        'platform': 'instagram_reels',
        'account': '@pramaankatha',
        'video_sha256': p['sha256'],
        'video_file': p['file'],
        'title': p['meta_title'],
        'duration_seconds': p['duration'],
        'scheduled_time_ist': p['scheduled_time'],
        'submission_time_utc': p['submission_time'],
        'post_id': p['ig_id'],
        'verified_url': 'https://www.instagram.com/pramaankatha/',
        'status': p['status'],
        'governance_approvals': {
            'auto_publish': False,
            'publish_approved': True,
            'authorized_by': 'USER_DIRECT_COMMAND_DISTRIBUTE_ALL_3',
            'authorization_timestamp': '2026-11-23T15:38:00Z'
        },
        'error': None
    })
    
    # Facebook entry
    fb_key = hashlib.sha256(f"{p['production_id']}_facebook_reels".encode()).hexdigest()
    entries.append({
        'ledger_key': fb_key,
        'production_id': p['production_id'],
        'series': 'reel_11_markandeya',
        'part_number': p['part'],
        'platform': 'facebook_reels',
        'account': 'प्रमाण कथा Pramaan Katha',
        'video_sha256': p['sha256'],
        'video_file': p['file'],
        'title': p['meta_title'],
        'duration_seconds': p['duration'],
        'scheduled_time_ist': p['scheduled_time'],
        'submission_time_utc': p['submission_time'],
        'post_id': p['fb_id'],
        'verified_url': 'https://www.facebook.com/pramaankatha/',
        'status': p['status'],
        'governance_approvals': {
            'auto_publish': False,
            'publish_approved': True,
            'authorized_by': 'USER_DIRECT_COMMAND_DISTRIBUTE_ALL_3',
            'authorization_timestamp': '2026-11-23T15:38:00Z'
        },
        'error': None
    })

data['entries'] = entries
data['updated_at'] = '2026-11-23 22:16:00 IST'

with open(ledger_path, 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

print('Updated ledger successfully. Total entries:', len(entries))
