import {context} from './model.js'
import {palaceText} from './palace.js'
const groups=[
 ['事业',[8,6],['job'],3,'work','工作选择'],
 ['财帛',[4,9],['money'],4,'money','收支与居所'],
 ['感情',[2,0],['bond'],2,'love','关系与自主'],
 ['家庭',[11,3],['family','kid'],1,'family','父母与传承'],
 ['人际',[7,1],[],5,'social','同辈和协作'],
 ['精力',[10,5],['energy'],5,'social','休息与负荷']
]
const paint=['#8edcca','#ffab8f','#edcb8e']
const fonts='system-ui,PingFang SC,Microsoft YaHei,sans-serif'
const svg=(w,h,label,inside)=>`<svg class="az-pic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" font-family="${fonts}"><title>${label}</title>${inside}</svg>`
const txt=(x,y,s,sz=14,c='#bdced6')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${c}" text-anchor="middle">${s}</text>`
const dot=(x,y,r,fill,stroke='#102533')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>`
const path=(points,c,w=1.4)=>`<polyline points="${points}" fill="none" stroke="${c}" stroke-linejoin="round" stroke-width="${w}"/>`
export function dimensions(m,d){
 return groups.map(([name,ids,fields,focus,chapter,label],j)=>{
  const p=ids.map(i=>d.cells[i]),set=new Set(p.map(x=>x.name)),value=fields.map(k=>m.profile.labels[k]).filter(Boolean).join('、')
  const key=m.profile.choices.focus===focus,hua=p.flatMap(x=>x.changes).join('、'),body=p.find(x=>x.body)
  const flow=m.zw.flow.filter(s=>set.has(s)),annual=d.annual.filter(s=>ids.includes(s.to))
  const factors=[value&&'自述 · '+value,key&&'关注 · '+m.profile.labels.focus,body&&'身宫 · '+body.name,hua&&'生年 · '+hua,flow.length&&'限年或流月 · '+[...new Set(flow)].join('、'),annual.length&&'流年 · '+annual.map(v=>v.s+'化'+v.v).join('、')].filter(Boolean)
  const i=ids[j===3&&!m.profile.labels.family&&m.profile.labels.kid?1:0]
  return {name:m.ageHint?['学习','资源','相处','家庭','同伴','精力'][j]:name,p,chapter,label,factors,score:factors.length,i,key,value}
 })
}
function radar(axes,k){
 const pos=(j,r)=>[+(185+r*Math.sin(j*Math.PI/3)).toFixed(2),+(155-r*Math.cos(j*Math.PI/3)).toFixed(2)]
 const loop=r=>axes.map((_,j)=>pos(j,r).join(',')).join(' ')
 const ring=axes.map((_,j)=>pos(j,18*axes[j].score)),label=axes.map(x=>x.name+x.score).join('，')
 const layers=[1,2,3,4,5,6].map(r=>`<polygon points="${loop(r*18)}" stroke="${r%2?'#254151':'#36596b'}" fill="none"/>`).join('')
 return svg(370,332,'六维关注图，'+label,layers+axes.map((_,j)=>path('185,155 '+pos(j,108),'#3c5f6e',.8)).join('')+`<polygon points="${ring.join(' ')}" stroke="${paint[0]}" stroke-width="2" fill="#61cbbb" fill-opacity=".22"/>`+ring.map(([x,y],j)=>dot(x,y,k===j?5:3.6,k===j?paint[2]:paint[0])).join('')+
 axes.map(({name,score},j)=>{const [x,y]=pos(j,139);return `<g data-az-axis="${j}">${txt(x,y+5,name+' '+score,15,j===k?paint[2]:'#deebe9')}<rect x="${x-33}" y="${y-19}" width="66" height="37" fill="transparent"/></g>`}).join('')+txt(185,323,'每圈一类线索 · 共六类',12,'#96b5c6'))
}
const tab=(key,v,body,press)=>`<button type="button" data-az-${key}="${v}" aria-pressed="${press}">${body}</button>`
function axis(a,d,selected){
 const z=palaceText(d,a.i)
 return `<article class="az-axis" data-axis="${a.i}" ${selected?'':'hidden'}><small>${a.label}　/　${a.score} 类线索</small><h4>${z.title}</h4><p>${a.p.map(x=>x.name+' · '+x.ref).join('　/　')}</p><p>${z.week}</p><p class="az-factors">${a.factors.join('　')||'本组未命中六类标记，仍可按近况核实。'}</p><button type="button" class="plain" data-az-pal="${a.i}">看${d.cells[a.i].name}宫三方四正 ↗</button></article>`
}
export function yearSeries(m){
 const years=[]
 for(let i=Math.max(m.year0,m.fy-3);i<=m.fy+5;i++){
  const r=m.annual(i),s=[['干合','六合'],['六冲','相害'],['同支']].map(arr=>r.link.filter(x=>arr.includes(x.type)).length)
  years.push({...r,s})
 }
 return years
}
function trend(ys,selected,fy){
 const max=Math.max(3,...ys.flatMap(r=>r.s)),x=j=>36+j*(552/(ys.length-1)),y=v=>187-v*147/max
 const j=ys.findIndex(r=>r.y===selected)
 return svg(624,242,'岁运走势，横轴为立春年份，纵轴为合、冲害、同支项数',
 `<rect x="${x(j)-23}" y="14" width="46" height="211" rx="10" fill="#d6b47c" opacity=".11"/>`+
 Array.from({length:max+1},(_,v)=>txt(11,y(v)+4,v,17)+path('29,'+y(v)+' 605,'+y(v),'#345261',.8)).join('')+
 ys.map((r,k)=>txt(x(k),208,r.y,17,selected===r.y?paint[2]:'#ccdee6')+txt(x(k),229,r.gz,17,fy===r.y?paint[0]:'#98afbb')).join('')+
 paint.map((col,l)=>path(ys.map((r,k)=>x(k)+','+y(r.s[l])).join(' '),col,l===2?1.5:2.4)).join('')+
 ys.map((r,k)=>r.s.map((v,l)=>dot(x(k),y(v),[6.4,4.7,2.6][l],l===2?paint[2]:'#0e2433',paint[l])).join('')).join('')+
 txt(x(j),27,selected===fy?'当年':selected<fy?'回顾':'展望',16,paint[2])+ys.map((r,k)=>`<rect data-az-year="${r.y}" x="${x(k)-32}" y="0" width="64" height="240" fill="transparent"/>`).join(''))
}
function yearText(r,m){
 const then=r.y<m.fy
 const advice=m.ageHint?r.god.learn:({family:r.god.home,work:r.god.job,love:r.god.love,money:r.god.wealth})[m.section]||r.god.opportunity
 return `<article class="az-axis" data-yy="${r.y}" ${r.y===m.fy?'':'hidden'}><small>${r.y} · ${r.gz}　${r.da?r.da.gz+'运':'运外'}　${r.god.name}</small><h4>${r.god.theme} · ${r.key.title}</h4><p class="az-stats"><span>干合 / 六合　${r.s[0]}</span><span>冲 / 害　${r.s[1]}</span><span>同支　${r.s[2]}</span></p><p>${r.link.map(x=>x.label).join('、')||'当年未见表内关系'}。${r.turn?'交运日 '+r.turn+'，交运前后需分看。':''}${r.bridge}</p><p><b>${then?'回看':'尝试'}</b>　${advice}。${r.key.cue}。</p><p><b>核实</b>　${r.god.question}？</p></article>`
}
const title=(h,t,k)=>`<div class="az-heading"><div><small>${h}</small><h3>${t}</h3></div><button type="button" data-az-save="${k}">保存图卡 ↓</button></div>`
export function overviewHtml(m,d){
 const axes=dimensions(m,d),k=axes.reduce((a,v,j)=>v.key&&!axes[a].key||v.key===axes[a].key&&v.score>axes[a].score?j:a,0),[head,body]=context(m)
 return `<div class="az-first"><small>先看眼前 · ${m.date}</small><h3>${head}</h3><p>${body}</p><div class="az-jumps"><button type="button" data-az-pal="${d.focus}">紫微十二宫 ↗</button><button type="button" data-leaf="time">运势图 ↗</button><button type="button" data-leaf="plan">行动清单 ↗</button></div></div>
 <section class="az-viz" data-figure="six">${title('01　/　六个生活侧面','六维关注图','six')}
 <div class="az-split"><div class="az-svg">${radar(axes,k)}</div><div><div class="az-switch">${axes.map((a,j)=>tab('axis',j,a.name+' '+a.score,j===k)).join('')}</div>
 <div aria-live="polite">${axes.map((a,j)=>axis(a,d,k===j)).join('')}</div></div></div>
 <details class="az-detail"><summary>这六个数字是怎么算的？</summary><p>每维对应两个本命宫。本人填写相关近况、主动关注、身宫、生年四化、大限或流年或流月命宫、流年四化，各类命中算一项，最多六项。本站没有单独采集人际近况，人际维度只使用关注选择和盘面线索。</p><p>这是本站自定的阅读顺序提示。数值高表示可核对的材料多，零也不代表缺少能力、关系或机会。不能据此比较命运优劣。</p></details></section>`
}
export function fortuneHtml(m){
 const ys=yearSeries(m)
 return `<section class="az-viz" data-figure="years">${title('02　/　立春换年','岁运走势 · 合、冲害与同支','years')}
 <div class="az-legend">${['干合与六合','六冲与相害','同支'].map((n,j)=>'<span style="color:'+paint[j]+'">● '+n+'</span>').join('')}</div><div class="az-svg">${trend(ys,m.fy,m.fy)}</div>
 <div class="az-switch az-years">${ys.map(r=>tab('year',r.y,r.y,r.y===m.fy)).join('')}</div>
 <div aria-live="polite">${ys.map(r=>yearText(r,m)).join('')}</div>
 <p class="az-hint">逐年对照流年与四柱、表内大运。纵轴是关系项数，同值圆环重叠。合不保证成功，冲害也不等于坏事。下方可切换其他年份，交运以实日为准。</p></section>`
}
export function mirror(m,d,id){
 const j=groups.findIndex(g=>g[4]===id)
 if(j<0)return ''
 const a=dimensions(m,d)[j],z=palaceText(d,a.i),p=d.cells[a.i],god=[m.career,m.heart,m.heart,m.origin,m.later][j]
 return `<section class="az-first"><small>紫微 · ${p.name}　/　八字 · ${god.name}</small><h3>${z.title}</h3><p>${z.now}</p><p><b>两种线索</b>　${p.ref}取“${p.text}”之意。${['月支','日支','日支','年支','时支'][j]}本气为${god.name}，可借它反问，${god.question}？</p><p><b>先试一周</b>　${z.week}</p><p><b>一个月后</b>　${z.month}${z.rev}</p><button class="plain" type="button" data-az-pal="${p.i}">展开${p.name}宫的三方四正 ↗</button></section>`
}
function download(blob,name){
 const a=document.createElement('a'),url=URL.createObjectURL(blob)
 a.download=name;a.href=url;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function saveGraphic(g,k,toast){
 const fig=g.querySelector('svg.az-pic'),six=k==='six',width=720,height=six?740:480,name='海棠相术馆-'+(six?'六维关注图':'岁运走势图')
 const src=`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="${height*2}" viewBox="0 0 ${width} ${height}" font-family="${fonts}"><rect width="100%" height="100%" rx="16" fill="#0e2433"/>${txt(360,48,name,24,paint[2])}${fig.outerHTML.replace('<svg ','<svg x="16" y="64" width="688" height="'+(six?600:280)+'" ')}${six?'':paint.map((c,i)=>txt(185+i*175,377,'● '+['干合与六合','六冲与相害','同支'][i],18,c)).join('')}${txt(360,height-40,six?'六类提示的命中数 · 仅供自我观察':'立春换年 · 纵轴为对应项数 · 仅供自我观察',17)}</svg>`
 const blob=new Blob([src],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob),img=new Image()
 const backup=()=>{URL.revokeObjectURL(url);download(blob,name+'.svg');toast('已改为矢量图下载')}
 img.onerror=backup
 img.onload=()=>{try{const c=document.createElement('canvas');c.width=1440;c.height=height*2;c.getContext('2d').drawImage(img,0,0);URL.revokeObjectURL(url);c.toBlob(b=>{if(b){download(b,name+'.png');toast('已生成高清图卡')}else backup()},'image/png')}catch{backup()}}
 img.src=url
}
export function initAtlas(root,m,d,go,toast,syncYear){
 const list=dimensions(m,d),ys=yearSeries(m)
 root.addEventListener('click',e=>{
  const b=e.target.closest('button,[data-az-axis],[data-az-year]');if(!b)return
  const h=b.closest('[data-figure]'),a=b.dataset
  if('azPal'in a)go(+a.azPal)
  if(a.azSave)saveGraphic(h,a.azSave,toast)
  if('azAxis'in a||'azYear'in a){
   const axis='azAxis'in a,v=axis?+a.azAxis:+a.azYear
   if(!axis)syncYear(v)
   h.querySelector('.az-svg').innerHTML=axis?radar(list,v):trend(ys,v,m.fy)
   for(const t of h.querySelectorAll('.az-switch button'))t.setAttribute('aria-pressed',String((axis?+t.dataset.azAxis:+t.dataset.azYear)===v))
   for(const el of h.querySelectorAll('.az-axis'))el.hidden=axis?+el.dataset.axis!==list[v].i:+el.dataset.yy!==v
  }
 })
}
