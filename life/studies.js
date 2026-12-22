import {b0 as esc,A1,s1,n1,i8,iF,f1,a8,P1,Fe,Vi,ka,L1,h2} from '../engine.js'
import {sample} from './model.js'
import {plateData,plateHtml,initPlate} from './palace.js'
import {gods,stems,profileOf} from './lens.js'
import {aim} from '../readings/core.js'
export function exampleTool(id){
 const t={id,calendar:'solar',date:'2026-12-22',time:'15:30',gender:'female',year:'2026',month:'11',roll:'0',leap:'split',sun:'no',concern:'work'}
 if(['ziwei','bazi','mang','match','stars','qizheng'].includes(id))Object.assign(t,sample,{id})
 if(['face','bone'].includes(id))t.area='1'
 if(['fu','zhu','course'].includes(id))t.topic='1'
 if(id==='palm')Object.assign(t,{hand:'右手',life:'1',head:'1',emotion:'0',origin:'1',gap:'2',vertical:'1'})
 if(id==='feng')Object.assign(t,{angle:'168',north:'真北',entry:'20',opening:'0'})
 if(id==='stars')Object.assign(t,{city:'custom',tz:'8',lon:'116.4',lat:'39.9'})
 if(id==='qizheng')t.node='0'
 if(id==='match')Object.assign(t,{d2:'1990-05-18',t2:'09:30'})
 if(id==='tarot')Object.assign(t,{spread:'path',pick:'4,53,71'})
 if(id==='liuyao'){t.mode='manual';t.lines='7,8,6,8,7,9';t.lines.split(',').forEach((v,i)=>t['line'+i]=v)}
 if(id==='zeji')t.target='入宅'
 if(id==='meihua')t.mode='date'
 if(id==='liuren')t.light='auto'
 if(id==='word')Object.assign(t,{word:'明',structure:'先左后右',a:'4',b:'4'})
 if(id==='misc')Object.assign(t,{a:'3',b:'4',c:'2'})
 if(id==='person')Array.from('34254522415254132435').forEach((q,i)=>t['q'+i]=q)
 return t
}
export function toolLinks(){
 return `<details class="az-detail az-examples"><summary>查看 24 个板块的实测样例</summary><p>命盘类采用同一份虚构生辰。问事按 2026 年 12 月 22 日 15:30 演示。手相为手录、塔罗牌序和六爻固定，问卷、方位及第二人生辰均为演示值。</p><div>${Fe.map(b=>'<a href="#sample/tool/'+b.id+'">'+b.name+'</a>').join('')}</div></details>`
}
const actions={
 qimen:['问事先核对谁有权拍板','把所取的门当成办事入口，值使看执行环节。答应的人与最后签字的人不同时，先弄清实际顺序。','向经办人要一份最近办成的例子，倒着核对申请、转交、确认分别由谁完成。','若已有负责人的明确确认，直接按确认内容推进，别等盘面改变。'],
 tarot:['把牌阵读成可以验证的假设','逐张改写成当事人能回答的问题。逆位可检视受阻或用力过度，不能推断对方动机。','挑最不舒服的一张，写一个吻合经历和一个相反经历，请知情人描述同一件事。','两条经历都成立时，先不贴标签。选一件可逆的小事试一周。'],
 liuren:['三传里，哪一环缺少回音','以初传看起因、中传看转接、末传看可核验结果。三者不一定按次序发生。','按谁发起、谁经手、谁验收重排上次沟通，向缺回执的一方核对。','若经手人确认已转交，去检查接收方的标准，不要只催同一个人。'],
 xiaoliu:['区分等待和停滞','有明确回复日的等待和不知谁负责的搁置，需要不同处理。','记下最后联络时间和对方承诺的下一步。没有时间点就主动约定一次。','到期后按实际回执决定后续，避免反复起课寻找肯定。'],
 taiyi:['复核年份所在的三年段','岁计的宫段反映推排位置，个人工作与家庭另需现实材料。','年份各减一、加一复排，对比积年、局数和宫段。留意七十二局余零的取法。','局序相同却落宫不同时，先查历元和中心宫处理。'],
 zeji:['日期之外，人和场地能否到位','通书没列出的事项属于未列。先看能否同时满足各方限制。','保留两个候选，核对人员、开放时间、交通、交接和最晚取消日。','硬条件一致才把习俗当作偏好。关键人员尚未确认时保留替代日。'],
 meihua:['动爻改变的那一步，能否单独试验','静的一侧作体，动的一侧作用。可将体对应保留的目标，用对应调整的方法。','只改一个条件，例如交付顺序。先写下若方法有效，哪里最先有变化。','若同时换了人或资源，补一次条件一致的比较。'],
 liuyao:['用神、世应，各自代表什么','先分清所求、自己和对方。多个候选用爻时，各列一条取舍理由。','列出可自行核实和须对方提供的材料，挑能改变决定的那一项约定回复日。','用神不现或候选难分，保留两种解释。重视当事人的明确回复。'],
 face:['换了角度，位置还能对上吗','术语用于定位。焦距、表情和光照会改变比例，不能用外貌评判品性、婚姻或职业。','在平视图和侧面图中各找两个固定界标，以本人视角标注左右。','只有一张能看清的部位，记为受角度影响，暂缓其他结论。'],
 bone:['分开标出结构、阴影与画法','区分骨性界标和外观区域，二维阴影无法证明骨骼形状。','分开标注连续轮廓和明暗边缘，换一个光源方向对照。','随光线移动的边界归为影调。资料不够就留白，不推断健康、能力或运势。'],
 word:['先看拆字口径，再解释结果','字形、笔顺及两部分的顺序会影响取数和上下卦。','固定字形，交换前后段。对比哪些解释来自字义，哪些来自取数。','若交换后判断截然相反，回到实际沟通核实。'],
 stars:['目标、恢复和初次接触','太阳可提示目标，月亮看恢复偏好，上升看初次接触方式。性格描述需用实际经历验证。','选一次起步顺利却后来疲惫的经历，写下最初动机、外在做法和需要的支持。','出生时刻仅精确到时辰时，复排前后半小时，暂缓跨过宫界的判断。'],
 person:['维度差异是否随场景变化','每维四题，分值反映这次自我报告，没有常模时不能换算人群排名。','选一项高分行为，在家和工作中各找一次反例。两周后用相同时间范围再答。','若情境不同差异明显，把结论缩小到具体场合。问卷不作心理诊断。'],
 feng:['先排除测量误差，再看日常动线','坐向与开口应使用相同的北向基准。靠近山界时小变化也可能换山。','远离金属和电器，重复测三次，记录早晚的采光、噪声和通风。','跨界时保留两个候选。调整家具后以动线是否更顺畅判断。'],
 qizheng:['读位置时，把距离和方向分开','图中七曜采用地心视黄经。日月角距可解释相位，无法代替实际观测条件。','前后各移一天，比较日月行星位移。跨过零度时按圆周取差。','与其他星历不同，先核对时区、地心或站心、平位置或视位置及交点命名。'],
 match:['同一份承诺，两人理解一致吗','双方互看的十神是两个视角。合冲数量不能衡量爱意或决定关系走向。','分别写出愿意承担的家务、共同支出和独处时间。交换后先复述对方最重视的部分。','以两周履约记录调整。分清没有时间、没说清和不愿承担。'],
 misc:['换一个输入，解释还稳不稳','前两数定卦，第三数取动爻。把原始问题留下再核对变化。','仅把第三数加一，检验本卦是否保持不变，写下前后共有的实际约束。','若一换数字就改变主意，暂停取数，先说明哪些客观条件会影响决定。'],
 fu:['分清题名、图形与印记来源','图形、正文名称和后加印章可能属于不同年代，不能直接证明作者或功效。','对照两种版本，将卷次、页码、图题、印文和缺笔位置分别记录。','另一版本若缺印记，把收藏或重刻列为可能原因。'],
 zhu:['原文和注释分别能说明什么','区分古代原文、后人注释和现代转述。历史记载不等同疗效证据。','记录术语前后各一句和篇名，另列注家年代，核对哪些细节只见于后注。','解读矛盾时保留未定项。如有身体不适，寻求正规诊疗。'],
 course:['哪一步最容易换口径','固定节气、日柱和时柱。将输入、查表和推演所得分开记录。','遮住本讲的关键数字重新推算，换临近节气或时辰的时间再试。','找到首次差异，再核实后续盘式。不同起点的结果不适合相互印证。']
}
const grid=items=>'<div class="az-flow">'+items.map(([a,b])=>'<div><small>'+esc(a)+'</small>'+esc(b)+'</div>').join('')+'</div>'
const bars=(data,limit)=>'<div class="az-bars">'+data.map(([k,n])=>'<div><label>'+esc(k)+'</label><span><i style="width:'+100*n/limit+'%"></i></span><b>'+n+' / '+limit+'</b></div>').join('')+'</div>'
const note=(label,title,data,body,act,rev,detail='')=>`<section class="az-note"><small>${esc(label)}</small><h3>${esc(title)}</h3>${data}<p>${esc(body)}</p>${detail}<div class="az-acts"><p><b>亲自核对</b>${esc(act)}</p><p><b>调整条件</b>${esc(rev)}</p></div></section>`
const hex=n=>{const b=f1(n);return a8[b.u][b.l]}
function wheel(ps){
 const pos=(a,r)=>[180+Math.sin(a*Math.PI/180)*r,180-Math.cos(a*Math.PI/180)*r]
 const text=(a,r,s)=>{const [x,y]=pos(a,r);return `<text x="${x}" y="${y+4}" fill="#d9ece8" font-size="12" text-anchor="middle">${s}</text>`}
 const ticks=Array.from({length:72},(_,i)=>`<path d="M180 29 V${i%6?36:144}" transform="rotate(${i*5} 180 180)" stroke="#345665"/>`+(i%6?'':text(i*5,165,i*5+'°'))).join('')
 const points=ps.map((p,i)=>{const r=139-8.4*i,[x,y]=pos(p.x,r),c=['#f5cc89','#93d6c6','#d1acc1','#9cceed','#f39a87'][i%5]
 return `<circle cx="180" cy="180" r="${r}" stroke="#284856" fill="none"/><path d="M${x} ${y} L${pos(p.x,151).join(' ')}" stroke="${c}"/><circle cx="${x}" cy="${y}" r="4" fill="${c}"/>${text(p.x+((i%2?1:-1)*8*130/r),r,i+1)}`}).join('')
 return `<figure class="az-wheel"><svg role="img" aria-label="星曜黄经图" viewBox="0 0 360 360">${ticks}${points}${text(0,0,'黄经')}</svg><figcaption>${ps.map((p,j)=>'<span>'+(j+1)+' '+p.name+' '+p.x.toFixed(1)+'°</span>').join('')}</figcaption></figure><p class="az-hint">零度在上，顺时针增加。编号与下方对应，半径只为分层标注，与距离无关。</p>`
}
function pillars(t,p){
 const fy=+(t.year||L1().slice(0,4))
 const {cols,da,calendarYear,year}=p||{cols:A1(t).cols,calendarYear:fy,year:h2(fy-4)}
 const me=cols[2][0],month=cols[1][1],cg=n1.ZHI_HIDE_GAN[month][0],name=n1.SHI_SHEN[me+cg],key=gods[name],g=gods[n1.SHI_SHEN[me+year[0]]],profile=profileOf(t),mang=t.id==='mang'
 const count=[...'木火土金水'].map(x=>[x,[...cols.join('')].filter(k=>s1(k)===x).length])
 const context=profile.notes[['energy','family','bond','job','money','energy','energy'][profile.choices.focus]]||profile.notes.job
 const ties=mang?iF(cols).filter(x=>x[1]==='宾主之间').map(x=>x[0]+x[2]):cols.flatMap((a,i)=>cols.slice(i+1).flatMap(b=>Vi(a,b).map(v=>a+'与'+b+v)))
 const question=profile.choices.job===1?key.learn:({1:key.home,2:key.love,3:key.job,4:key.wealth})[profile.choices.focus]||key.strength
 return note(mang?'宾主对照 · 年月为宾，日时为主':'四柱合看 · 八个明字的五行分布',me+s1(me)+'日主 · '+name+'的'+key.theme,bars(count,8)+grid([['月令本气',month+'藏'+cg+' · '+name],['所选岁运',calendarYear+' '+year+' · '+(mang?'流年':da?da+'运':'运外')],['岁干十神',n1.SHI_SHEN[me+year[0]]]]),
 (mang?'从年月看外部要求，日时看自己能调配的时间。宾主之间':'五行按明字逐个统计，不含藏干，不据此判断强弱或缺补。原局之间')+(ties.length?'可见'+ties.join('、')+'。':'未见本站简表内的合冲害或同支。')+'月令本气取'+key.role+'为线索。'+question+'。留心'+key.shadow+'。',
 (mang?'把外部承诺与自己能决定的条件逐条配对。':'复盘时先问，'+key.question+'？')+g.step+'。',
 '一个月后，用实际结果核实'+g.question+'。若条件没变，先调整做法，避免只凭换运作重大决定。',
 '<p><b>近况对照</b>　'+esc(context||stems[me].restore+'。')+'</p><p><b>年度取舍</b>　'+esc(g.opportunity)+'。同时留心'+esc(g.caution)+'。</p>')
}
function palm(p){
 const values=[['弧度较大','贴近拇指','分段可见','看不清'],['大致平直','向下弯曲','起点分开','看不清'],['末端上扬','近似平直','末端分叉','看不清']]
 const names=['生命线','智慧线','感情线'],missing=p.vals.flatMap((v,i)=>v===3?[names[i]]:[]),details=p.details.filter(Boolean).length
 const issue=p.details[0]&&p.vals[1]===2&&p.details[0]!==2
 return note('手动观察 · '+(p.side?'左手':'右手'),issue?'起点与交会记录需要复核':missing.length?'尚需辨认'+missing.join('、'):'把主线、交会和细纹分开看',grid(names.map((s,i)=>[s,values[i][p.vals[i]]])),
 '已记录 '+(3-missing.length)+' 条主线和 '+details+' 组补充观察。'+(issue?'智慧线选起点分开，但虎口交会记为相贴或交会，请重新辨认。':missing.length?'无法辨清的主线保持空白。':'从虎口向掌心找主线分开的位置，仔细辨认横线末端是否分叉。'),
 '自然摊开手掌，均匀光线下拍两次，先排除临时褶皱，再从同一点沿线追踪。','保留两次都清晰的部分。掌纹名称是传统称谓，不能换算寿命、病情或感情结局。')
}
function guide(t,r){
 const {id}=t,s=r.study,rows=r.studyRows
 const [title,base,act,rev]=actions[id]
 const [area,,test,decision]=aim(t)
 const focus=['tarot','qimen','liuren','xiaoliu','meihua','liuyao','word','misc'].includes(id)
 let sections=rows.slice(0,3).map(([n],i)=>[['起点','对照','验证'][i],n])
 let graph='',reading=rows[0][1].split(/[。\n]/)[0]+'。',extra=''
 if(['meihua','misc','word','liuyao'].includes(id)){
   const moves=id==='liuyao'?s.moves:[s.i]
   sections=[['本卦',hex(s.x)],['动位',moves.map(i=>'初二三四五上'[i]+'爻').join('、')||'六爻皆静'],['变卦',hex(s.v)]]
   const side=moves.some(i=>i<3),other=moves.some(i=>i>=3)
   reading=(moves.length?(side&&other?'上下两卦都有变动，先处理自己能控制的部分。':side?'动在下卦。先查准备和自己能调整的条件。':'动在上卦。先问外部要求有无变化、谁能给出确认。'):'六爻皆静，沿用本卦。无动爻不代表现实不会变化。')+(id==='liuyao'?'世在'+'初二三四五上'[s.s.world]+'爻，'+rows[0][0]+'。':'互卦为'+hex(s.h)+'。')
   if(id==='word')reading+='所填“'+t.word+'”拆为 '+s.a+' 与 '+s.b+' 画。'
   extra=rows.find(x=>/体用|用位/.test(x[0]))?.[1]?.split('\n')[0]||''
 }
 if(id==='qimen'||id==='course'){
   const a=A1(t),q=ka(a.term,a.db,a.hr),which=Object.keys(q.board).find(n=>q.board[n]?.door===aim(t)[5]||q.board[n]?.god===aim(t)[5])
   const desc=n=>n?n+'宫 · '+(q.board[n]?.door||'中寄坤')+' '+(q.board[n]?.star||''):'见下方九宫'
   sections=[['遁局',(q.dir===1?'阳':'阴')+'遁'+q.ju+'局'],['值使',desc(q.gate)],['值符',desc(Object.keys(q.board).find(n=>q.board[n]?.god==='值符'))]]
   if(which)extra='所取'+aim(t)[5]+'在'+desc(which)+'，'+(+which===+q.gate?'与执行入口同宫，可先问实际经手人。':'与值使分处两宫，核对从答应到执行有没有遗漏交接。')
 }
 if(id==='tarot'){
   sections=s.map(z=>[z.pos,z.card[0]+(z.rev?' · 逆位':' · 正位')])
   const key=s[1]||s[0]
   reading=key.pos+'的'+key.card[0]+'可问，'+key.card[2].replace(/[？。]$/,'')+'？'
   extra='用“'+s.at(-1).card[1]+'”想一个可尝试的替代行动。先写清哪种结果会让你改变想法。'
 }
 if(id==='liuren'){
   sections=s.trans.map((x,j)=>[['初传','中传','末传'][j],'子丑寅卯辰巳午未申酉戌亥'[x]+' · '+['发起','转交','验收'][j]])
   reading=s.method+'。'+s.brief.join('')+(new Set(s.trans).size<3?'传位有重复，核对同一环节是否既在发起又在验收。':'三传各异，试找出两次移交发生在哪里。')
 }
 if(id==='xiaoliu'){
   const a=A1(t),steps=i8(a.mo,a.dd,a.hi)
   sections=steps.map((v,j)=>[['月宫','日宫','时宫'][j],['大安','留连','速喜','赤口','小吉','空亡'][v]])
   extra=['保留可用条件。','把等待变成明确回复日。','先核实消息的来源和有效期。','各自复述一次事实，标清不一致的原话。','小范围尝试看能否继续。','把未知前提单列，等待证据。'][steps[2]]
 }
 if(id==='zeji'){
   const day=P1(t.date),target=t.target||'入宅'
   sections=[0,1,2].map(i=>{const a=day.next(i),p=a.getLunar();return [a.toYmd(),p.getZhiXing()+'日 · '+(p.getDayJi(2).includes(target)?'列忌':p.getDayYi(2).includes(target)?'列宜':'未列')]})
   reading=(t.target?'所选事项为':'未指定事项，用作演示的是')+target+'。'+reading
 }
 if(id==='person'){
   const list=[...s].sort((a,b)=>b[1]-a[1])
   graph=bars(s,20)
   const top=list.filter(x=>x[1]===list[0][1]).map(x=>x[0]).join('、')
   reading=list[0][1]===list.at(-1)[1]?'五维同分，无法选出单一突出维度。请核对是否按同一情境作答。':'在本次答案里，'+top+'较高，最高与最低相差 '+(list[0][1]-list.at(-1)[1])+' 分。'+(rows.find(x=>x[0].startsWith(list[0][0]))?.[1]?.split('\n')[0]||'')
 }
 if(id==='stars'||id==='qizheng'){
   const ps=s.p||s.bodies
   graph=wheel(ps)
   if(id==='stars')reading=[ps[0],ps[1],ps.find(x=>x.name==='上升')].filter(Boolean).map(p=>p.name+'在'+p.sg).join('，')+'。'+reading
   else extra='七政计算位置见图。罗计、月孛、紫气采用不同口径，单列于后文。'
 }
 if(id==='match'){
   const a=A1(t).cols,b=A1({...t,date:t.d2,time:t.t2}).cols,rel=a.map((g,j)=>Vi(g,b[j]))
   sections=[['甲方日柱',a[2]],['同位关系',rel.flat().length+' 项'],['乙方日柱',b[2]]]
   extra=rel.map((r,j)=>r.length?'年月日时'[j]+'柱'+r.join('、')+'，核对'+['家庭惯例','作息','私人空间','长期分工'][j]:'').filter(Boolean).join('。')||'同位没有表内关系，先从两人的日常安排看。'
 }
 if(id==='feng'){
   const angle=+t.angle%360,offset=(angle+7.5)%15,delta=Math.min(offset,15-offset)
   sections=[['坐度',((angle+180)%360).toFixed(1)+'°'],['向度',angle.toFixed(1)+'°'],['距山界',delta.toFixed(2)+'°']]
   extra=delta<=2?'若有正负两度偏差，可能跨界。先复测再使用山名。':'按正负两度误差复核，仍处同一山向范围。'
 }
 if(['face','bone','fu','zhu'].includes(id))extra=rows[1][1].split('\n')[0]
 const detail=(extra?'<p><b>交叉检查</b>　'+esc(extra)+'</p>':'')+(focus?'<p><b>'+esc(area)+'</b>　'+esc(test+'。'+decision+'。')+'</p>':'')
 return note('分项研读 · '+rows[0][0],title,graph||grid(sections),reading+base,act,rev,detail)
}
export function enhance(t,r){
 let data,extra=''
 if(t.id==='ziwei'){
   const birth=A1(t).date,now=L1().slice(0,10),age=+now.slice(0,4)-Number(birth.slice(0,4))-(now.slice(5)<birth.slice(5)?1:0)
   data=plateData(t,r.payload,age<18)
   const old='<section class="panel"><h3>十二宫命盘</h3>',a=r.html.indexOf(old),b=r.html.indexOf('</section>',a)
   extra='<section class="panel">'+plateHtml(data)+'</section>'
   if(a>=0&&b>a){r.html=r.html.slice(0,a)+extra+r.html.slice(b+10);extra=''}
 }else if(t.id==='palm')extra=palm(r.payload)
 else if(['mang','bazi'].includes(t.id))extra=pillars(t,r.payload)
 else extra=guide(t,r)
 const index=r.html.indexOf('</button>')+9
 r.html=r.html.slice(0,index)+extra+r.html.slice(index)
 return data
}
export function wireStudy(root,data){if(data)initPlate(root,data)}

