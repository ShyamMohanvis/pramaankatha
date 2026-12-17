from PIL import Image
import os
import shutil

ROOT = r'D:\Video maker\reel\renders\daily_scene_dispatch_repair'
ARTIFACTS = r'C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5'

# 1. Konark Sthapati head crop
p_konark = os.path.join(ROOT, 'contact_sheet_frames', 'daily04_heritage_konark', 'daily04_heritage_konark_s4_mid_f621.png')
if os.path.exists(p_konark):
    im_k = Image.open(p_konark)
    crop_k = im_k.crop((580, 200, 900, 560))
    crop_k.save(os.path.join(ROOT, 'sthapati_head_crop_v2.png'))
    crop_k.save(os.path.join(ARTIFACTS, 'sthapati_head_crop_v2.png'))
    print('Sthapati head crop v2 saved')

# 2. Upanishad Shvetaketu head crop
p_shvet = os.path.join(ROOT, 'contact_sheet_frames', 'daily03_upanishad_salt', 'daily03_upanishad_salt_s4_mid_f430.png')
if os.path.exists(p_shvet):
    im_s = Image.open(p_shvet)
    crop_s = im_s.crop((630, 400, 950, 760))
    crop_s.save(os.path.join(ROOT, 'shvetaketu_head_crop_v2.png'))
    crop_s.save(os.path.join(ARTIFACTS, 'shvetaketu_head_crop_v2.png'))
    print('Shvetaketu head crop v2 saved')

# 3. Upanishad Uddalaka head crop
p_udd = os.path.join(ROOT, 'contact_sheet_frames', 'daily03_upanishad_salt', 'daily03_upanishad_salt_s1_mid_f93.png')
if os.path.exists(p_udd):
    im_u = Image.open(p_udd)
    crop_u = im_u.crop((210, 600, 470, 960))
    crop_u.save(os.path.join(ROOT, 'uddalaka_head_crop_v2.png'))
    crop_u.save(os.path.join(ARTIFACTS, 'uddalaka_head_crop_v2.png'))
    print('Uddalaka head crop v2 saved')

# 4. Mahabharata Yudhishthira head crop
p_yudh = os.path.join(ROOT, 'contact_sheet_frames', 'daily02_mahabharata_nakula', 'daily02_mahabharata_nakula_s3_mid_f347.png')
if os.path.exists(p_yudh):
    im_y = Image.open(p_yudh)
    crop_y = im_y.crop((130, 460, 390, 800))
    crop_y.save(os.path.join(ROOT, 'yudhishthira_head_crop_v2.png'))
    crop_y.save(os.path.join(ARTIFACTS, 'yudhishthira_head_crop_v2.png'))
    print('Yudhishthira head crop v2 saved')

# Copy all contact sheets to artifacts
for fname in os.listdir(ROOT):
    if fname.endswith('.png'):
        src = os.path.join(ROOT, fname)
        dst = os.path.join(ARTIFACTS, fname)
        shutil.copy2(src, dst)
print('Contact sheets copied to artifacts')
