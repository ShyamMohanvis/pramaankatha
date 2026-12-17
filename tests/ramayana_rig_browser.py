"""Run production Canvas joint fixtures and optionally stage the silent review cut."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "review/cross-agent/ramayana-gada-repair"
PROGRAM = r"""
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'), {chromium}=require('playwright-core');
(async()=>{
 const [stage,render]=process.argv.slice(1);
 const exePath = process.env.CHROME_PATH || (fs.existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : undefined);
 const browser=await chromium.launch({...(exePath ? {executablePath: exePath} : {}),
   args:['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--disable-component-update','--disable-accelerated-2d-canvas']});
 try {
  const context=await browser.newContext({offline:true,viewport:{width:1080,height:1920}});
  const page=await context.newPage();
  const requests=[];
  await page.route(/^https?:/,route=>{requests.push(route.request().resourceType());return route.abort()});
  await page.goto(pathToFileURL(stage).href);
  const results=await page.evaluate(()=>{
   const c=document.querySelector('canvas'), ctx=c.getContext('2d');
   const alpha=p=>ctx.getImageData(Math.round(p.x),Math.round(p.y),1,1).data[3];
   const poses=[['standing',0,1,0],['bent-knee',0,1,0.55],['anticipation',0.07,0.91,0.81],
                ['straight-flight',0,0.84,1],['rotated-flight',-0.39,0.84,1],['maximum-tilt',-0.52,0.76,1],
                ['small-scale',-0.1,0.72,0.25],['large-scale',0,1.15,0.52]];
   const checks=poses.map(([name,tilt,scale,powerStance])=>{
    ctx.reset();
    ctx.translate(650,1480);ctx.rotate(tilt);
    const result=window.checkRamayanaJoints(ctx,()=>window.pkHanuman(ctx,{x:0,y:0,scale,powerStance,
        showFloorShadow:false,showGada:false,auraIntensity:0,breath:0.5}));
    const samples=result.joints.map(({cuff,shin,foot})=>[alpha(cuff),alpha(shin),alpha(foot)]);
    if (samples.flat().some(value=>value<145)) throw Error(name+' '+JSON.stringify(samples));
    return {name,rotation:tilt,scale,samples,...result,image:c.toDataURL('image/png').split(',')[1]};
   });
   const fit=Array.from({length:201},(_,i)=>window.pkFlight(i/200,i/30,1080,1920));
   if (fit.some(p=>p.bounds[0]<75 || p.bounds[1]<191 || p.bounds[2]>1005 || p.bounds[3]>1575)) throw Error('Camera fit');
   return checks;
  });
  const grips=await page.evaluate(()=>{
   const c=document.querySelector('canvas'),ctx=c.getContext('2d');
   return [['standing-grip',0,1,0,0.18,0.15],
           ['bent-arm-grip',0,1,-0.31,0.65,-0.22],
           ['flight-grip',-0.52,0.84,0.24,0.61,0.13]].map(([name,tilt,scale,shoulderAngle,elbowAngle,wristAngle])=>{
     ctx.reset();ctx.translate(610,1480);ctx.rotate(tilt);
     const [grip]=window.checkHanumanGrip(ctx,()=>window.pkHanuman(ctx,{x:0,y:0,scale,
       showFloorShadow:false,showGada:true,auraIntensity:0,rightArm:{shoulderAngle,elbowAngle,wristAngle}}),1);
     if (grip.finalPixel[3]!==255 || grip.shaftPixel[3]!==255 ||
         grip.outsideFinal[3]!==255 || grip.shaftPixel.slice(0,3).every((v,i)=>Math.abs(v-grip.finalPixel[i])<13)) {
       throw Error('No foreground finger occlusion: '+JSON.stringify(grip));
     }
     return {name,...grip,image:c.toDataURL('image/png').split(',')[1]};
   });
  });
  const folder=path.dirname(stage);
  if(render!=='test'){
   for(const pose of results) fs.writeFileSync(path.join(folder,pose.name+'.png'),Buffer.from(pose.image,'base64'));
   for(const grip of grips) fs.writeFileSync(path.join(folder,grip.name+'.png'),Buffer.from(grip.image,'base64'));
  }
  for(const pose of results) delete pose.image;
  for(const grip of grips) delete grip.image;
  const checks=[];
  if(render==='gada'){
   for(let i=695;i<919;i++){
    const check=await page.evaluate(frame=>{
     const ctx=document.querySelector('canvas').getContext('2d'), id='daily01_ramayana_hanuman';
     const timeline=window.EPISODE_TIMELINES[id];
     const scene=timeline.scenes.find(s=>frame>=s.startFrame&&frame<s.endFrame);
     const legs=scene.transition?.type==='crossfade'&&frame-scene.startFrame<(scene.transition.durationFrames??0)?4:2;
     let result;
     const grips=window.checkHanumanGrip(ctx,()=>{
      result=window.checkRamayanaJoints(ctx,()=>window.renderDailyFullFrame(id,frame),legs);
     },legs/2);
     return {frame,...result,grips,image:ctx.canvas.toDataURL('image/jpeg',0.9).split(',')[1]};
    },i);
    fs.writeFileSync(path.join(folder,'frame-'+String(i-695).padStart(4,'0')+'.jpg'),Buffer.from(check.image,'base64'));
    delete check.image;
    checks.push(check);
   }
  }
  assert.equal(requests.length,0);
  assert.ok(await page.evaluate(()=>window.verifyCodeOnlyRenderer().passed));
  console.log(JSON.stringify({poses:results,grips,frames:checks}));
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
"""


def run(mode="test"):
    esbuild_local = ROOT / "node_modules" / ".bin" / ("esbuild.cmd" if os.name == "nt" else "esbuild")
    if esbuild_local.is_file():
        esbuild = str(esbuild_local)
    elif shutil.which("esbuild"):
        esbuild = str(shutil.which("esbuild"))
    else:
        cache = Path(os.environ.get("LOCALAPPDATA", "")) / "npm-cache/_npx"
        installed = sorted(cache.glob("*/node_modules/@esbuild/win32-x64/esbuild.exe")) if cache.is_dir() else []
        esbuild = str(installed[0])
    with tempfile.TemporaryDirectory(prefix="pk-rig-") as directory:
        work = Path(directory)
        stage = work / "stage.html"
        src_stage = ROOT / "renders/daily_full_episodes/stage.html"
        if src_stage.is_file():
            shutil.copyfile(src_stage, stage)
        else:
            stage.write_text(
                '<!DOCTYPE html><html><body style="margin:0;background:#000">'
                '<canvas id="previewCanvas" width="1080" height="1920"></canvas>'
                '<script src="daily_full_bundle.js"></script></body></html>',
                encoding="utf-8",
            )
        source = work / "rig.ts"
        scene = (ROOT / "src/renderer/scenes/daily_scenes/scenes_ramayana_six_beats.ts").as_posix()
        rig = (ROOT / "src/renderer/characters/premium/hanuman_premium.ts").as_posix()
        source.write_text(
            f'import {{ramayanaFlightCamera}} from {json.dumps(scene)};'
            f'import {{renderHanumanPremium}} from {json.dumps(rig)};'
            'Object.assign(window,{pkFlight:ramayanaFlightCamera,pkHanuman:renderHanumanPremium});', encoding="utf-8")
        with stage.open("a", encoding="utf-8") as stream:
            stream.write('<script src="rig.js"></script><script src="ramayana_joint_probe.js"></script>'
                         '<script src="ramayana_grip_probe.js"></script>')
        shutil.copyfile(ROOT / "tests/ramayana_joint_probe.js", work / "ramayana_joint_probe.js")
        shutil.copyfile(ROOT / "tests/ramayana_grip_probe.js", work / "ramayana_grip_probe.js")
        inputs = [(source, "rig.js"), ("src/renderer/entry_daily_full_episodes.ts", "daily_full_bundle.js")]
        for entry, output in inputs:
            subprocess.run([esbuild, str(entry), "--bundle", "--format=iife", "--platform=browser",
                            f"--outfile={work / output}"], cwd=ROOT, capture_output=True, check=True, timeout=30)
        result = subprocess.run(["node", "--require", str(ROOT / "tools/deny_node_network.cjs"), "-e", PROGRAM,
                                 str(stage), mode], cwd=ROOT, capture_output=True, text=True, timeout=300)
        if result.returncode:
            raise RuntimeError(result.stderr)
        evidence = json.loads(result.stdout)
        if mode != "test":
            OUTPUT.mkdir(exist_ok=True)
            for item in work.glob("*.png"):
                shutil.copyfile(item, OUTPUT / item.name)
            (OUTPUT / ("joint-evidence.json" if mode == "gada" else "pose-evidence.json")).write_text(
                json.dumps(evidence, indent=2), encoding="utf-8")
        if mode == "gada":
            candidate = OUTPUT / "ramayana-leap-candidate-gada-fixed-silent.mp4"
            subprocess.run(["ffmpeg","-v","error","-n","-framerate","30","-i",str(work/"frame-%04d.jpg"),
                            "-an","-c:v","libx264","-crf","16","-pix_fmt","yuv420p",str(candidate)], check=True, timeout=120)
            subprocess.run(["ffmpeg","-v","error","-xerror","-i",str(candidate),"-f","null","-"],check=True,timeout=60)
        return evidence


if __name__ == "__main__":
    results = run("gada" if "--render" in sys.argv else "proof" if "--proof" in sys.argv else "test")
    print(len(results["poses"]), len(results["frames"]))
