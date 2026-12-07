// 角色全谱发现：搜索"全角色/全英雄/新英雄"类视频 + 逐个候选角色名搜索验证
import { execFile } from 'node:child_process'
import fs from 'node:fs'
import { promisify } from 'node:util'
const exec = promisify(execFile)
const CLI='/data/dsh/home/dsh-bili-watch/tools/look.mjs'
const OUT='/data/dsh/home/egg-arena/data'
async function run(args){
  for(let i=1;i<=3;i++){
    try{ const {stdout}=await exec('node',[CLI,...args],{maxBuffer:40e6,timeout:150000}); return stdout }
    catch(e){ process.stderr.write(`retry ${i}: ${String(e.message).slice(0,60)}\n`); await new Promise(r=>setTimeout(r,3500*i)) }
  }
  return ''
}
function parse(text){
  const out=[]; const L=text.split('\n')
  for(let i=0;i<L.length;i++){
    const m=L[i].match(/(BV[0-9A-Za-z]+)\s+(\S+)播放\s+(\S+)\s+(\d{4}-\d{2}-\d{2})\s+(.*)$/)
    if(!m) continue
    const play=Number(m[2].replace(/[^0-9.]/g,''))*(m[2].includes('万')?10000:1)
    out.push({bvid:m[1],play,pubdate:m[4],title:m[5].trim(),author:(L[i+1]||'').match(/UP\s+(.+)$/)?.[1]?.trim()||''})
  }
  return out
}
const kw=[
 '超燃竞技场 全角色','超燃竞技场 全英雄','超燃竞技场 所有英雄','超燃竞技场 英雄 一览',
 '超燃竞技场 新英雄','蛋仔派对 超燃竞技场 角色','超燃竞技场 英雄强度','超燃竞技场 角色强度',
 '蛋仔派对 蛋蛋荣耀 英雄','蛋仔派对 超燃 坦克','蛋仔派对 超燃 刺客','蛋仔派对 超燃 射手',
 '蛋仔派对 超燃 辅助','蛋仔派对 超燃 战士','蛋仔派对 超燃 法师','蛋仔派对 超燃 新角色',
 '蛋仔派对 超燃 矿工','蛋仔派对 超燃 竹月','蛋仔派对 超燃 寻宝','蛋仔派对 超燃 爆破',
 '超燃竞技场 专属卡牌','超燃竞技场 装备卡','超燃竞技场 卡牌 全','超燃竞技场 选卡',
]
const seen=new Map()
for(const k of kw){
  const t=await run(['search',k,'--limit','30','--order','click'])
  const items=parse(t)
  for(const it of items) if(!seen.has(it.bvid)) seen.set(it.bvid,{...it,keyword:k})
  fs.writeFileSync(`${OUT}/roster_${k.replace(/[^\w\u4e00-\u9fff]+/g,'_')}.json`,JSON.stringify(items,null,2))
  console.log(`${k} → ${items.length}`)
  await new Promise(r=>setTimeout(r,1200))
}
fs.writeFileSync(`${OUT}/roster_all.json`,JSON.stringify([...seen.values()],null,2))
console.log('roster total',seen.size)
