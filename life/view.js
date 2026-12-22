import {b0 as esc,w1,sr,Ee,Na,Xn,s1} from '../engine.js'
import {aiHeader,bindAI} from './ai.js'
import {settings} from './lens.js'
import {createModel} from './model.js'
import {tabs,chapters,planFor} from './chapters.js'
import {periods,annualBlock,chartWindow,monthBlock,decadeBlock} from './timeline.js'
import {plateHtml,plateData,initPlate} from './palace.js'
import {overviewHtml,fortuneHtml,mirror,initAtlas} from './atlas.js'
import {toolLinks} from './studies.js'
const num=(i)=>String(i).padStart(2,'0')
const D=(s)=>document.querySelector(s)
const pick=(key)=>`<label class="field ${key==='focus'?'full':''}"><span>${settings[key][0]}</span><select name="${key}">${settings[key][1].map((opt,i)=>`<option value="${i}">${opt}</option>`).join('')}</select></label>`
const segments=(key,title,options)=>`<fieldset class="field choice"><legend>${title}</legend><div class="segments">${options.map(([v,l],i)=>`<label><input type="radio" name="${key}" value="${v}" ${i===0?'checked':''}><span>${l}</span></label>`).join('')}</div></fieldset>`
const signs=[...'子丑寅卯辰巳午未申酉戌亥子'].map((s,i)=>[i===12?'23:30':num(2*i)+':00',s+'时'+(i===0?'（早子）':i===12?'（晚子）':'')+' · '+num(Math.max(0,2*i-1))+':00–'+num(Math.min(23,2*i))+':59'])
export function addExtras(html,id){
 if(!['ziwei','bazi','mang'].includes(id))return html
 return html.replace('<div class="full formend">','<details class="full minor"><summary>加入近况 · 选填 <small>让建议更具体</small></summary><div class="pair">'+['focus','job','family','bond','kid','money','energy'].map(pick).join('')+'</div></details><div class="full formend">')
}
export function lifeForm(root,t={}){
 const el=document.createElement('div')
 el.innerHTML=sr(Ee('ziwei'))
 const sub=(s)=>el.querySelector(s).outerHTML
 const group=name=>sub('[data-condition="'+name+'"]')
 const label=name=>el.querySelector('[name="'+name+'"]').closest('label').outerHTML
 const advanced=label('roll')+label('sun')+group('sun=yes')+label('leap')
 const extra=['job','family','bond','kid','money','energy']
 root.innerHTML=`<div class="wrap page lifepage">
 <div class="crumb"><a href="#home">首页</a><i>/</i>人生全解</div>
 <div class="formGrid"><section class="panel birthForm">
 <div class="row"><h1>人生全解</h1><a href="#sample" class="plain">${w1('book',18)}阅读样卷</a></div>
 <p class="subhead">八字与紫微合参，按你的近况解读。</p>
 <form id="dataform" class="pair">
 ${segments('calendar','出生历法',[['solar','公历'],['lunar','农历']])}
 ${segments('gender','排运性别',[['male','男'],['female','女']])}
 ${group('calendar=solar')}${group('calendar=lunar')}
 <label class="field exact"><span>出生时间 · 北京时间</span><input name="time" type="time" step="60" required></label>
 <label class="field rough" hidden><span>出生时辰 · 北京时间</span><select name="branch" disabled>${signs.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></label>
 <div class="full timeNote"><label><input type="checkbox" name="approx" value="1"> 只记得时辰</label><small class="roughNote" hidden>取所选时辰的代表时刻。节气交界或真太阳时校正可能改变结果。</small></div>
 <details class="full minor"><summary>排盘设置 <small>换日、真太阳时、闰月</small></summary><div class="pair">${advanced}</div></details>
 <div class="formRule full"></div>
 <div class="full"><h3>最近的生活 <small>选填</small></h3><p>只选你愿意分享的部分。选项会影响对应章节与行动建议。</p></div>
 ${pick('focus')}${extra.map(pick).join('')}
 <div class="full formerror" role="alert"></div>
 <button class="btn solid wide full" type="submit">${w1('compass')}生成人生全解</button>
 <small class="full safe">${w1('lock',15)}本地排盘，手动保存。可另选 AI 合参，发送摘要前须确认。</small></form></section>
 <aside class="introPanel"><section class="panel noteBook"><small>八字 · 紫微 · 岁运</small><h2>一卷看人生</h2>
 <div class="previewImage"></div>
 <dl>${[['综合总评','性格底色、优势与处事盲点'],['家庭与感情','父母、手足、子女、伴侣与居所'],['事业与财运','学习、择业、晋升、合作与积累'],['当下与未来','今日、十二节月、逐年趋势和十步大运']].map(([s,b])=>`<dt>${s}</dt><dd>${b}</dd>`).join('')}</dl>
 <a href="#sample" class="plain">${w1('book',17)}先看一份完整样卷</a></section>
 <p>若不确定出生时刻，请先和家人核实。传统象意用于自我观察，实际经历以你的叙述为准。</p></aside></div></div>`
 const form=D('#dataform')
 const {approx,example,branch,time,...rest}=t
 Na(form,{roll:'0',...rest})
 const mode=form.elements.approx,hm=form.elements.time,slot=form.elements.branch
 mode.checked=approx==='1'
 hm.value=time||''
 const fromTime=value=>signs[Math.floor((Number(value.slice(0,2))+1)/2)][0]
 let exact=hm.value
 slot.value=branch||fromTime(time||'12:00')
 let before=mode.checked
 function change(){
    const on=mode.checked
    if(on&&!before){exact=hm.value;if(exact)slot.value=fromTime(exact)}
    if(!on&&before)hm.value=exact
    before=on
    D('.exact').hidden=on;D('.rough').hidden=!on
    D('.roughNote').hidden=!on
    slot.disabled=!on
    hm.required=!on
    if(on)hm.value=slot.value
 }
 mode.onchange=change;slot.onchange=change;change()
 form.querySelector('.minor').open=rest.sun==='yes'||rest.roll==='23'||(!!rest.leap&&rest.leap!=='split')
 form.addEventListener('invalid',e=>{const d=e.target.closest('details');if(d)d.open=true},true)
}
export function lifeRow(rec){
 const v=rec.data, date=v.calendar==='lunar'?'农历 '+v.lyear+'年'+(v.lleap==='1'?'闰':'')+v.lmonth+'月'+v.lday+'日':v.date
 return `<div class="row line"><a href="#saved/${rec.key}" class="replay">${Xn(0)}<div><b>人生全解${v.example?' · 样卷':''}　${esc(date)}</b><small>${esc(v.time)} · ${v.gender==='female'?'女':'男'}　保存于 ${esc(rec.stamp)}</small></div></a><button class="plain" data-act="del-${rec.key}">删除</button></div>`
}
const go=(id,title,cls='plain')=>`<button type="button" class="${cls}" data-leaf="${id}">${title}</button>`
const element=(g)=>'e'+'木火土金水'.indexOf(s1(g))
const pillars=m=>`<div class="four">${m.pillars.map(({role,gz,seen,hidden},i)=>`<div><small>${role}</small><b class="${element(gz[0])}">${gz[0]}</b><b class="${element(gz[1])}">${gz[1]}</b><span>${i===2?'日主':seen.name}</span></div>`).join('')}</div>`
const quote=(name,title,body)=>`<div class="insight"><small>${name}</small><h3>${title}</h3><p>${body}</p></div>`
const originMap=m=>`<div class="barSet">${m.counts.map(([v,i],j)=>`<div><span class="e${j}">${v}</span><span><i class="e${j}" style="width:${i*12.5}%"></i></span>${i}</div>`).join('')}</div>`
function evidence(m){
 return `<section class="readingPiece"><h3>四柱与五行</h3><p>${esc(m.birth.meta)}。${m.t.roll==='23'?'23 时换日':'零时换日'}，八字以立春交节换年，紫微按农历年安星。</p>
 ${pillars(m)}
 <div class="keyList">${m.pillars.map(p=>`<div><b>${p.role} · ${p.gz}</b><span>藏${p.hidden.join('、')}，本气为${p.root.name}</span></div>`).join('')}</div>
 ${originMap(m)}<p>八个明字逐个统计。${m.roots.length?'与日主同五行的藏干出现在'+m.roots.join('、')+'。':'未找到与日主同五行的藏干。'}数量只反映分布，不据此断定旺衰、吉凶或需要补什么。</p>
 <p>${m.ties.length?m.ties.map(t=>t[0]+'见'+t[2]).join('。')+'。':'本盘未见本站表内的直接干支组合。'}</p></section>
 <section class="readingPiece"><h3>紫微十二宫</h3><p>身宫在${m.body.title}。空宫参考对宫主星，四化按实际落宫列出。</p>
 <div class="keyList">${m.palace.map(p=>`<div><b>${p.title} · ${p.branch}</b><span>${p.names.length?p.names.join('、'):'借'+p.signs.join('、')}${p.changes.length?'　'+p.changes.join('、'):''}<small>${p.topic} · ${p.quality}</small></span></div>`).join('')}</div></section>
 <section class="readingPiece"><h3>生年四化的四个观察点</h3>${m.transform.map(k=>`<p><b>${k.name}在${k.title}</b>　可看作${k.note}。${k.cue}。</p>`).join('')}</section>
 <section class="readingPiece"><h3>这份解读如何生成</h3><p>历法与排盘沿用馆内的 lunar-javascript 和紫微斗数引擎。对照日主、月令本气、透干、宫位主星与行运，从本站编写的象意和情境中选取文字。不同流派的起运及闰月取法可能有别。</p>
 <p>“近况”来自本人选项，现实建议是可以检验的假设。家庭经历、收入、婚育和健康无法由出生信息确定。遇到不合实际的内容，请以亲历与证据为准。</p>
 <div class="inline"><button class="btn" data-origin="bazi">查看八字原盘</button><button class="btn" data-origin="ziwei">查看紫微原盘</button><a href="#books" class="plain">典籍库</a></div></section>`
}
function actions(m){
 const plan=planFor(m),txts=['未来 7 天','未来 30 天','未来 90 天']
 return `<div class="checklist">${txts.map((label,i)=>`<label><input type="checkbox" data-tick="${i}"><span><small>${label}</small><b>${plan[i]}。</b></span></label>`).join('')}</div><p class="tracker" aria-live="polite">已完成 0 / 3 · 勾选只在本次阅读中保留</p>
 ${quote('九十天后再看','用什么来检验变化',plan[3]+'。若答案没有变化，先检查前面的尝试是否真的触及了问题。')}
 <section class="readingPiece"><h3>给自己留一个反例</h3><p>回想一次你并没有表现出“${m.career.shadow}”的经历。那次多了什么条件，谁的支持起了作用？这些细节比单一的性格标签更值得保留。</p></section>`
}
export function openLife(data,{Ln,toast,save,board,edit}){
 const isSample=data.example==='1',m=createModel(data,isSample?'2026-12-22T15:30':undefined),parts=chapters(m)
 const plate=plateData(m.t,m.zw,m.ageHint)
 const contents=[tabs[0],['purple','紫微星盘','十二宫详解'],...tabs.slice(1)]
 parts.overview.splice(2,1)
 const {labels}=m.profile
 // 第一屏先读现实处境，随后可以对照性格与原局。
 if(Object.keys(labels).length)parts.overview.unshift(parts.overview.pop())
 const marker=isSample?'完整样卷 · 虚构案例':'个人研读 · '+m.date
 const age=m.age+' 周岁'
 const groups=contents.map(([id,title,heading],i)=>{
  let html=id==='purple'?plateHtml(plate):id==='time'?fortuneHtml(m)+periods(m):id==='plan'?actions(m):id==='chart'?evidence(m):parts[id].map((piece,k)=>`<section class="readingPiece"><h3>${piece.title}</h3>${piece.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')}<div class="byline">${w1('star',13)}${esc(piece.proof)}</div></section>`).join('')
  if(id==='overview'){
   const nav=[['family','家庭',m.palace[9].quality],['work',m.ageHint?'学业':'事业',m.career.role],['love',m.ageHint?'关系':'感情',m.palace[2].quality],['time','当年',m.year.god.theme]]
   html=overviewHtml(m,plate)+`<div class="quickLook">${nav.map(([k,s,v])=>go(k,'<small>'+s+'</small><b>'+v+'</b>','summaryJump')).join('')}</div>`+html
   if(m.section!=='overview')html+=`<div class="care">你想先了解${labels.focus}${go(m.section,'阅读这一章','btn')}</div>`
  }
  if(['work','family','love','money','social'].includes(id)&&!m.ageHint){
   html=mirror(m,plate,id)+html
   const y=m.annual(m.fy+1)
   const guide={family:[m.year.god.home,y.god.home],love:[m.year.god.love,y.god.love],money:[m.year.god.wealth,y.god.wealth],work:[m.year.god.job,y.god.job],social:[m.year.god.question+'？',y.god.question+'？']}
   html+=`<section class="yearPair"><h3>从这一年看到下一年</h3>${[m.year,y].map((r,j)=>`<p><b>${r.y} · ${r.gz}　${r.god.name}</b>${guide[id][j]}${id==='social'?'':'。'}</p>`).join('')}${go('time','对照岁运走势')}</section>`
  }
  return `<article class="leaf" data-content="${id}" ${i?'hidden':''}><h2>${heading}</h2>${html}${!m.ageHint&&!['chart','purple'].includes(id)?`<button type="button" class="askChapter" data-ask-about="${id==='overview'?'all':id}">${w1('star',16)}${isSample?'查看本篇合参示例':id==='overview'?'AI 整卷合参':'与 AI 细读本篇'}</button>`:''}<div class="continue">${i?go(contents[i-1][0],'上篇 · '+contents[i-1][1]):''}${go(contents[(i+1)%contents.length][0],i===contents.length-1?'返回总评':'下篇 · '+contents[i+1][1])}</div></article>`
 }).join('')
 Ln.innerHTML=`<div class="wrap report">
 <div class="reportTools"><div>${isSample?'<a class="btn solid" href="#life">为自己排盘</a>':'<button class="plain" data-l-edit>修改资料</button>'}${isSample?'<button class="plain" data-l-edit>调整样例</button>':'<button class="plain" data-l-save>'+w1('save',17)+'保存记录</button>'}</div><div><button class="plain" data-export>${w1('book',17)}导出全文</button><button class="plain" data-act="print">${w1('print',17)}打印</button></div></div>
 <section class="titlePage"><div class="titleIntro"><small>${marker}</small><h1>${m.me+s1(m.me)}日主 <i></i> ${m.palace[0].quality}</h1>
 <p>${esc(m.birth.date)}　${data.approx?'约 ':''}${esc(m.birth.time)}　·　${data.gender==='female'?'女':'男'}　·　${age}</p>
 <div class="tags"><span>${m.periodLabel}</span><span>${m.year.gz}流年</span><span>身宫 · ${m.body.title}</span></div></div>
 ${pillars(m)}</section>
 <div class="underTitle">${Object.keys(labels).length?'已选近况　'+Object.values(labels).join(' · '):'仅按出生资料解读，可在修改资料中补充近况。'}${data.approx?'　采用时辰代表时刻，临近交节请复核。':''}</div>
 <div class="az-fast">${go('purple','十二宫星盘','btn')}<button type="button" class="btn" data-radar>六维关注图</button>${go('time','岁运走势图','btn')}</div>
 ${isSample?toolLinks():''}
 ${m.ageHint?'':aiHeader(isSample,labels)}
 <div class="volume"><aside class="toc"><small>卷内目录</small>${contents.map(([id,title],i)=>go(id,w1('star',13)+title,'chapterTab')).join('')}</aside>
 <div class="leaves">${groups}<p class="fineprint">海棠相术馆 · 传统象意与自我观察。此处的建议供对照生活，不是对人生事实的认定或结果的保证。</p></div></div>
 </div>`
 const root=D('.report')
 const selectPalace=initPlate(root,plate)
 bindAI(root,m,isSample,toast)
 const flip=(id,move=true)=>{
  for(const el of root.querySelectorAll('[data-content]'))el.hidden=el.dataset.content!==id
  for(const el of root.querySelectorAll('.chapterTab'))el.setAttribute('aria-current',el.dataset.leaf===id?'page':'false')
  if(move)D('.volume').scrollIntoView({block:'start'})
 }
 initAtlas(root,m,plate,i=>{selectPalace(i);flip('purple')},toast,y=>update(y))
 const entry=isSample?location.hash.split('/')[1]:''
 flip(contents.some(([k])=>k===entry)?entry:'overview',false)
 if(['purple','time','radar'].includes(entry))requestAnimationFrame(()=>root.querySelector(entry==='radar'?'[data-figure="six"]':'.volume')?.scrollIntoView({block:'start'}))
 let year=m.fy,tm=0
 const update=(y,focus=false)=>{
   year=y
   D('.windowPlot').innerHTML=chartWindow(m,y)
   D('.yearReading').innerHTML=annualBlock(m,y)
   if(focus)D('.windowPlot [aria-pressed=true]')?.focus({preventScroll:true})
 }
 root.addEventListener('change',e=>{
   const {target:t}=e
   if(t.hasAttribute('data-year-pick'))update(+t.value)
   if(t.hasAttribute('data-tick'))D('.tracker').textContent='已完成 '+root.querySelectorAll('[data-tick]:checked').length+' / 3 · 勾选只在本次阅读中保留'
 })
 root.addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(!b)return
   const a=b.dataset
   if(a.leaf)flip(a.leaf)
   if('radar'in a){flip('overview',false);root.querySelector('[data-figure="six"]').scrollIntoView({block:'start'})}
   if('lEdit'in a)edit({...data,example:undefined})
   if('lSave'in a)save()
   if('export'in a)exportText(root,m,toast)
   if(a.origin)board(data,a.origin)
   if(a.flow){update(+a.flow,true);if(b.hasAttribute('data-jump-year'))D('.windowPlot').scrollIntoView({block:'center'})}
   if('month'in a){
     tm=Number(a.month)
     D('.monthReading').innerHTML=monthBlock(m,tm)
     for(const t of root.querySelectorAll('[data-month]'))t.setAttribute('aria-pressed',Number(t.dataset.month)===tm)
   }
   if('decade'in a){
     D('.decadeReading').innerHTML=decadeBlock(m,+a.decade)
     for(const t of root.querySelectorAll('[data-decade]'))t.setAttribute('aria-pressed',t.dataset.decade===a.decade)
   }
 })
 window.scrollTo(0,0)
 return {...data}
}
function exportText(root,m,toast){
 const div=root.cloneNode(true)
 div.querySelectorAll('.az-months button').forEach(b=>{const p=document.createElement('p');p.textContent=b.textContent;b.replaceWith(p)})
 div.querySelectorAll('.az-examples,.az-board,.az-key,.az-fast,.aiScreen,.aiScroll:not(.aiHasText),button,select,.toc,.reportTools,.quickLook,.tracker,.windowPlot,.care,.chartPlot,.monthReading,.decadeReading,.continue,svg,.controls').forEach(el=>el.remove())
 div.querySelectorAll('.az-heading,.az-seal,.az-quad>div').forEach(el=>el.append('\n'))
 div.querySelectorAll('[hidden]').forEach(el=>el.hidden=false)
 div.querySelectorAll('h1,h2,h3,h4,p,small,.byline,.keyList>div,.four>div,.barSet>div,.tags span,summary,dt,dd,.allPrint div').forEach(el=>{el.prepend('\n');el.append('\n')})
 div.querySelectorAll('b,span').forEach(el=>el.append(' '))
 const text='海棠相术馆 · 人生全解\n'+div.textContent.replace(/ +\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()
 const url=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}))
 const a=document.createElement('a');a.href=url;a.download='海棠人生全解-'+m.date+'.txt';document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),10000);toast('已生成全文，请在下载记录中查看。')
}

