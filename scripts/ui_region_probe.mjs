#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { HEROES } from '../algo/data/heroes.mjs'
import { CARDS } from '../algo/data/cards.mjs'

const FF='/data/dsh/home/egg-arena/node_modules/ffmpeg-static/ffmpeg'
const DIR='/data/dsh/home/egg-arena/analysis/frames'
const W=958, H=720, OUT='/data/dsh/home/egg-arena/analysis/region_map.json'
const REGIONS={
  top:{x:0,y:0,w:1,h:0.10},
  bottom:{x:0,y:0.84,w:1,h:0.16},
  leftPanel:{x:0,y:0.35,w:0.4,h:0.45},
  center:{x:0.28,y:0.28,w:0.44,h:0.44},
  right:{x:0.62,y:0,w:0.38,h:1},
}
const files=fs.readdirSync(DIR).filter(f=>f.endsWith('.jpg')).sort()
const picks=[...files.filter(f=>f.startsWith('f')).slice(8,11),...files.filter(f=>f.startsWith('g')).slice(8,14)]
const regionHits=fs.existsSync(OUT)?JSON.parse(fs.readFileSync(OUT,'utf8')):{}
const save=()=>fs.writeFileSync(OUT,JSON.stringify(regionHits,null,2))
const note=(rn,token,text)=>{regionHits[rn]=regionHits[rn]||{};regionHits[rn][token]=regionHits[rn][token]||{n:0,samples:[]};const e=regionHits[rn][token];e.n++;if(e.samples.length<4)e.samples.push(text.slice(0,60))}
let last=0
async function ocrBuf(buf,name){
  const gap=Date.now()-last; if(gap<1150)await new Promise(r=>setTimeout(r,1150-gap)); last=Date.now()
  const fd=new FormData()
  fd.append('file',new Blob([buf]),name); fd.append('language','chs'); fd.append('OCREngine','2'); fd.append('detectOrientation','false')
  const r=await fetch('https://api.ocr.space/parse/image',{method:'POST',headers:{apikey:'helloworld'},body:fd,signal:AbortSignal.timeout(40000)})
  if(r.status===429||r.status===403){await new Promise(s=>setTimeout(s,40000));return null}
  const j=await r.json().catch(()=>null)
  if(!j||j.IsErroredOnProcessing)return null
  return String(j.ParsedResults?.[0]?.ParsedText||'')
}
let done=0
for(const f of picks){
  for(const [rn,r] of Object.entries(REGIONS)){
    const cw=Math.round(r.w*W),ch=Math.round(r.h*H),cx=Math.round(r.x*W),cy=Math.round(r.y*H)
    let buf
    try{ buf=execFileSync(FF,['-hide_banner','-loglevel','error','-i',path.join(DIR,f),'-vf',`crop=${cw}:${ch}:${cx}:${cy}`,'-q:v','3','-f','image2pipe','-vcodec','mjpeg','pipe:1'],{maxBuffer:1e8}) }catch{ continue }
    if(buf.length>900_000)buf=buf.slice(0,900_000)
    const text=await ocrBuf(buf,f)
    if(!text)continue
    const clean=text.replace(/\s+/g,' ')
    if(clean.length<2)continue
    for(const h of HEROES) if(clean.includes(h)) note(rn,'英雄:'+h,clean)
    for(const c of CARDS) if(clean.includes(c)) note(rn,'卡牌:'+c,clean)
    if(/第\s*\d+\s*回合/.test(clean)) note(rn,'回合',clean)
    if(/\d+\s*秒/.test(clean)) note(rn,'计时',clean)
    if(/刷新/.test(clean)) note(rn,'刷新按钮',clean)
    if(/击败|助攻/.test(clean)) note(rn,'击杀信息',clean)
    if(/霸体|护盾|无敌|隐身/.test(clean)) note(rn,'状态',clean)
    if(/\d+\s*级/.test(clean)) note(rn,'等级',clean)
    if(/金币/.test(clean)) note(rn,'金币',clean)
  }
  done++; save()
  process.stderr.write(`[${done}/${picks.length}] ${f} 已保存\n`)
}
save()
console.log('=== 区域 → 文字类别 ===')
for(const [rn,toks] of Object.entries(regionHits)){
  console.log(`\n[${rn}]`)
  for(const [t,e] of Object.entries(toks).sort((a,b)=>b.n-a.n)) console.log(`  ${t} ×${e.n}  例: ${e.samples[0]}`)
}
