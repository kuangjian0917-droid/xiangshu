import {uF,t4,n4,e4,h2} from '../engine.js'
import {stars,profileOf} from './lens.js'
const name='命宫 兄弟 夫妻 子女 财帛 疾厄 迁移 仆役 官禄 田宅 福德 父母'.split(' ')
const tags=['本宫','三合','三合','对宫'],color=['#f6cf8c','#95dac6','#95dac6','#f6a998']
const stages='长生 沐浴 冠带 临官 帝旺 衰 病 死 墓 绝 胎 养'.split(' ')
const flyMap=['廉贞 破军 武曲 太阳','天机 天梁 紫微 太阴','天同 天机 文昌 廉贞','太阴 天同 天机 巨门','贪狼 太阴 右弼 天机','武曲 贪狼 天梁 文曲','太阳 武曲 太阴 天同','巨门 太阳 文曲 文昌','天梁 紫微 左辅 武曲','破军 巨门 太阴 贪狼']
const layout=[[2,3],[1,3],[0,3],[0,2],[0,1],[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[3,3]]
const issues='个人选择 手足同辈 亲密关系 子女传承 财务收支 身心负荷 迁移环境 朋友合作 事业学业 家宅分工 内心休息 长辈支持'.split(' ')
const ask=['自己想留下什么','同辈能否轮替','亲近的人是否同意','谁能接手后续','回报何时兑现','时间和精力是否够用','换个环境能否适应','谁能兑现承诺','职责和权限是否匹配','日常空间怎样分配','心里能否真正放下','谁有经验、谁有决定权']
const areas=['energy','family','bond','kid','money','energy','job','job','job','family','energy','family']
const check={
 紫微:'列清谁定方向、谁只需知情。若每一步都要等同一个人点头，先把一项小决定完整交出去。',
 天机:'把两个方案并排写下来，圈出最能改变结果的一个未知条件。查清它之后就停止增加选项。',
 太阳:'让掌握情况的人直接说明，看看自己能否少做一次传话人。',
 武曲:'同时记录成果和投入的小时数。如果成果增加而个人时间一直被挤占，重新约定投入上限。',
 天同:'若大家很快说好，留一分钟让每个人单独写下不同意见。口头一致时尤其值得试。',
 廉贞:'把熟人间默认的例外写出来。假如同样的要求换个人来提，自己会照样同意吗？',
 天府:'列出手里没动用的一项资源及启用条件。两周后核实，保留它是否确实换来了更大选择余地。',
 太阴:'明确说出一件希望别人注意到的事，看对方行动是否改变。这样可以区分没看见和不愿做。',
 贪狼:'给新尝试排一次不起眼的重复劳动。热度过去后仍愿意完成，再考虑增加承诺。',
 巨门:'把争论里最模糊的词换成双方都看得见的结果。若争论就此结束，矛盾主要在理解。',
 天相:'让相关两人直接交换要求，自己只记录一次共识。观察接下来谁主动跟进。',
 天梁:'别人来求助时先问是希望听意见还是需要你出手。留下一步由对方完成，再看是否要介入。',
 七杀:'决定前先问受影响最大的人，假如选错，哪一步最难退回？把那一步放在最后。',
 破军:'留存一份旧办法的结果，再改一个环节。到约定日期比较效果，不划算就恢复原办法。'
}
const tasks=[
 ['你想选的路，能否撑过一个普通的星期','两条路都不错时，关键在于你愿意承担哪种代价。先分清自己最想保留自主、稳定还是成长。','把最近三次答应别人的事写下，标记一项原本想拒绝的。','只改这一项，记录临时改变主意的次数。','若决定一直很稳定，只是执行被打断，先调日程。'],
 ['遇到难事，谁能从头帮到尾','临时有人帮忙和稳定有人接手差别很大，尤其看谁负责提醒和收尾。没有手足时可对照同辈。','与同伴交接一件有期限的事，连同资料和决定权限一起交出。','记下自己还要追问几次，缺人时谁自动补位。','若一次说清就能按约完成，保留现有分工。'],
 ['时间、钱和决定权，哪一样最难谈','若分歧总在临时改约时发生，先确认彼此对承诺的理解。没有固定关系时可检查自己的边界。','挑双方都方便的时间问“临时要改约，你希望我提前多久说，哪件事得先商量？”','回看两次变更，看提出变更的人是否主动补上安排。','若都能说明并补救，差异可能只是偏好。'],
 ['照顾和代办之间，哪里该松一点','每次都要提醒才能完成时，先区分对方缺经验、工具，还是没有选择机会。也适用于带教与作品。','挑一件安全且可撤回的任务，先问对方想怎么做，再给最低完成标准。','第二次少提示一步，比较独立完成的环节和仍需协助的部分。','若受限于时间或工具，先补条件，别急着评判能力。'],
 ['真正紧的可能是日期，而非总额','把确定到账与预期回报分栏。总数相同的两份安排，一旦出现延期，能留下的选择可能不同。','按日期排出下月确定收入、必要支出与可顺延事项，圈出最早要协调的一天。','逐笔对照实际到账日和原定日期，找到误差最大的一项。','若延期也不影响必要安排，转而比较长期维护成本与时间占用。'],
 ['最累的一天，究竟累在哪个环节','把任务时长、被打断的次数与恢复时间分开。疾厄宫仅用来观察生活负荷。','连续七天记下收工时间、临时加项及次日主观精力。','试着保护一段连续空档，在相似工作量下对比能否按时结束。','若持续不适，请向专业医护人员咨询，不用命盘判断病情。'],
 ['换个环境，旧问题会跟着走吗','向往新团队或城市时，先弄清吸引你的是环境的优势，还是暂时远离旧压力。','选普通工作日模拟目标地点的作息，包含通勤高峰和晚间家事。','找一位有亲身经历的人，核实一项隐性成本与一种可用的支持。','若新旧环境限制相同，先试着换分工，再考虑搬动。'],
 ['能一起商量的人，能否一起交付','合作最值得观察的是意见冲突、资源紧张时，对方仍能兑现什么。','做一次范围很小的合作，约定交付物、期限以及退出时怎么交接。','记录变动后谁主动说明影响、谁给新日期、谁最后确认。','一次迟到不能概括一个人。多次都能解释和补救，可以逐步增加合作。'],
 ['下一步该争取资源，还是换个位置','工作量增大但决定权始终不清时，先核对交付标准和配套资源。学习阶段可对照目标与反馈渠道。','问直接合作者“上次目标变更时，谁决定取舍？旧任务删掉了哪一项？”','做一个可交付的小成果，让实际使用者指出一项改进和一项保留。','若授权清楚、反馈稳定，可先试内部调整再比较去留。'],
 ['住得是否合适，晚上一小时最能说明','居所既影响通勤，也改变谁更容易被叫去处理琐事。先看生活动线和时间分配。','画出回家到睡前的活动，标出等待、折返和需要安静的时段。','调整一处经常冲突的分区或轮值，比较每周被打断的次数。','若位置调整没有效果，改查谁一直负责提醒和收尾。'],
 ['空下来了，心里能停下来吗','若空闲时还在怕自己忘事，未完的承诺可能比时间不足更难处理。','收工前写一张明日清单，只圈一项必须先做的事。空出一晚做没有成果要求的活动。','对照四个周末，看休息后更有耐心，还是又多了要追赶的目标。','如果独处反而消耗精力，试试轻松的陪伴活动。'],
 ['听取意见后，决定和责任归谁','面对长辈或指导者的意见，分清可复用的经验、当时的环境与今天真正可用的支持。','问“当年你这样选时，谁提供了帮助？现在还有哪些条件可以用？”不便询问时可查旧记录。','将建议里能验证的一条做成小实验，让实际承担后果的人评价。','若建议所依赖的条件已变，保留目的，另选办法。']
]
function tailored(i,c){
 if(i===8&&c.job===3&&c.kid===2)return ['换岗前先问清，最忙时谁能接上','你在考虑换工作，也在养育孩子。两份岗位最值得先比的是突发加班时有没有替手。对方只说“通常不忙”，还不足以安排接送。','问未来同事上次临时加班提前多久通知，在家模拟一次晚归和一次临时出差。','把两份岗位的通勤、临时加班和可用替手排进同一张周历，标清谁已明确答应。','若忙时也有稳定交接，再比较能否独立负责项目。若无人补位，优先谈弹性或到岗时间。']
 if(i===4&&c.money===4&&c.job===3)return ['换工作的空档会不会碰上那笔大支出','换工作和准备大额支出同时出现，先确认首笔新收入与支出期限是否重叠。','把末次工资、首次新收入和最晚支付日放在一条线上，暂不计未确定的奖金。','分别推演如期到岗和晚一个月到岗。为最早出现缺口的一天列出能顺延的项目。','若两种情况下必要开支都有着落，再比较一年内交通与维护成本。']
 if(i===2&&c.bond===4&&c.job===3)return ['换工作这件事，两个人各要多做什么','你们正在共同生活。换岗最易漏算的是晚归以后，另一方要接住多少原本不用做的事。','各自写下新作息中需要对方顶上的两件事，逐条问“你能持续做到哪一步？”','试排两周，记下实际加班与替补次数，先谈频率再谈长期安排。','若伴侣时间也紧，先确认外部支持，再一起决定能承受的变化幅度。']
 if(i===11&&c.family===3)return ['人在异地，哪些事仍能从头管到尾','你牵挂远方家人。先弄清对方最希望有人接走的是联络、跑腿还是费用记录。','认领一件可以远程办完的事，从查流程、约时间到最后确认都由你跟进。','问家人“上个月少跑了几次，哪一步你还得替我催？”','若真正缺的是现场陪伴，改成约定一次到访或联系能到场的人。']
 if(i===8&&c.job===1)return ['备考或选课，先看反馈是否够早','分清没学懂、会做却慢、看错题意三种失分。','选三道错题，隔天换题面重做，标出首次出错的步骤。','比较两次限时练习的同类错误，少看单次总分。','若正确率稳定，再练时间分配。仍卡在同一处时请人示范。']
}
export function four(i){return [i,(i+4)%12,(i+8)%12,(i+6)%12]}
export function plateData(t,zw,minor=false){
 const {a}=uF(t),{lunarInfo:l,birthInfo:r}=a,profile=profileOf(t)
 const cells=zw.palaces.map(([title,names,changes,body],i)=>{
  const [gz,,,span]=zw.extras[i],p=a.palaces.find(x=>x.name===title),b=p.branch
  const signs=names.length?names:zw.palaces[(i+6)%12][1]
  const growth=stages[((b-({水:8,土:8,木:11,火:2,金:5})[a.wuxingJuName[0]])*(['阳男','阴女'].includes(a.yinYangGender)?1:-1)+12)%12]
  const ages=Array.from({length:10},(_,j)=>1+((b-[10,7,4,1][l.yearBranch%4])*(t.gender==='male'?1:-1)+12)%12+12*j)
  const groups=[growth,t4(l.yearStem,r.gender,b),n4(l.yearBranch,b),e4(l.yearBranch,b)]
  const flags=[...zw.flow,zw.period?.[3]].map((s,j)=>s===title?[zw.period?.[4],'年命','月命','小限'][j]:'').filter(Boolean)
  return {i,b,name:title,names,changes,body,gz,signs,span,growth,ages,groups,flags,all:p.stars,main:p.stars.filter(s=>s.type==='major'),extra:p.stars.filter(s=>s.type!=='major'),text:signs.map(x=>stars[x].value).join('与'),ref:names.length?names.join('、'):'空借'+name[(i+6)%12]+' '+signs.join('、')}
 })
 const fly=k=>flyMap['甲乙丙丁戊己庚辛壬癸'.indexOf(k)].split(' ').map((s,j)=>({s,v:'禄权科忌'[j],to:cells.findIndex(x=>x.all.some(y=>y.name===s))})).filter(x=>x.to>=0)
 const annual=zw.period?fly(h2(zw.period[0]-4)[0]):[],decade=zw.period?.[4]==='大限'?fly(cells.find(x=>x.name===zw.flow[0]).gz[0]):[]
 return {cells,zw,a,profile,minor,annual,decade,fly,focus:[0,11,2,8,4,7,0][+t.focus]??0}
}
const flyText=xs=>xs.map(x=>x.s+'化'+x.v+'入'+name[x.to]).join('，')
const named=c=>c.name+(c.i?'宫':'')
const layers=['能借到哪种支持','谁有决定权','如何让成果被看见','哪件事反复消耗时间']
export function palaceText(d,i){
 const {cells,profile,zw}=d,c=cells[i],set=four(i).map(j=>cells[j])
 const k=areas[i],person=profile.labels[k],local=tailored(i,profile.choices)
 let [title,now,week,month,rev]=local||tasks[i]
 if(!local&&person&&!d.minor)now+=' '+profile.notes[k]
 if(d.minor&&[2,3,4,8].includes(i)){
  title=({2:'朋友相处的边界',3:'把学过的方法教给别人',4:'零用与学习用品',8:'学习进度'})[i]
  now='从本人愿意讨论的学习与相处经历出发。先问“哪部分想自己试，哪部分希望大人帮助？”'
  week=({2:'说清一项不想参加的活动。',3:'向同伴示范一道题。',4:'记录一周学习用品使用情况。',8:'选一个能独立完成的小目标。'})[i]
  month='每周留下一条本人愿意分享的记录，比较哪一步比上次更顺利。'
  rev='若增加了压力，减少目标并和可信任的成年人商量。'
 }
 const among=x=>set.some(a=>a.i===x.to),signals=d.annual.filter(among),decade=d.decade.filter(among)
 const timed=zw.period?[...zw.flow,zw.period[3]].flatMap((v,j)=>set.some(a=>a.name===v)?[[zw.period[4],'流年','流月','小限'][j]+'在'+v]:[]):[]
 const turn=signals.find(x=>x.to===i)||signals.find(x=>x.v==='忌')||signals[0]
 const meet=decade.flatMap(x=>signals.filter(v=>x.s===v.s).map(v=>x.s+'同时见限'+x.v+'、年'+v.v))
 const time=zw.period?(timed.length?timed.join('，')+'。':'本组未直接叠入四个限位。')+(decade.length?'大限'+flyText(decade)+'。':'')+(turn?'流年'+flyText(signals)+'。把'+name[turn.to]+'的「'+issues[turn.to]+'」单列出来，核实'+layers['禄权科忌'.indexOf(turn.v)]+'。':'本组没有流年四化直接落入，先按实际需要安排。')+(meet.length?meet.join('，')+'。同星不同层，分别查长期责任和今年新增的安排。':''):'所选虚岁不在 1 至 120 岁内，暂只看本命。'
 const tie='从'+named(c)+'看'+issues[i]+'，两处三合要一起核对'+issues[set[1].i]+'与'+issues[set[2].i]+'。'+named(set[3])+'在对面，尤其要问，'+ask[set[3].i]+'？'
 const points=set.map((s,j)=>{
  const [p,q]=s.signs.map(x=>stars[x])
  if(!j)return p.gift+'。'+(q?'同时，'+q.gift+'。':'')+'留心'+(q||p).cost+'。'
  if(j===3&&!s.names.length)return '对宫借回本宫主星，不能当成两份独立证据。现实中再看'+ask[s.i]+'。'
  if(j===3&&!c.names.length)return '这里是本宫借星的来源。把“'+s.text+'”放回'+issues[s.i]+'中验证，检查'+ask[s.i]+'。'
  return ['','能用的条件是','要算进的代价是','换个角度要留意'][j]+(j===1?p.gift:(q||p).cost)+'。核对'+ask[s.i]+'。'
 })
 const probe=(c.names.length?'取':'借对宫')+c.signs[0]+'作一个检验。'+check[c.signs[0]]
 return {title,now,week,month,rev,set,time,tie,points,person,probe}
}
const mark=s=>`<span class="az-star">${s.name}<small>${s.brightnessRaw||''}</small>${s.siHua?'<i data-hua="'+s.siHua+'">'+s.siHua+'</i>':''}</span>`
function center(d,i){
 const hubs=four(i).map(k=>d.cells[k]),pos=k=>(k-1.5)*43+100,point=x=>layout[x.b].map(pos).join(',')
 return `<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="#78abbd" stroke-width=".8"><circle cx="100" cy="100" r="86" stroke-dasharray="1 4"/><circle cx="100" cy="100" r="64" opacity=".4"/><circle cx="100" cy="100" r="40" opacity=".36"/>${[0,30,60,90,120,150].map(a=>'<path d="M100 11V189" transform="rotate('+a+' 100 100)" opacity=".2"/>').join('')}</g><polygon points="${hubs.slice(0,3).map(point).join(' ')}" stroke="#8cdac5" fill="#134450" fill-opacity=".55" stroke-width="1.6"/><polyline points="${point(hubs[0])} ${point(hubs[3])}" fill="none" stroke="#f39c82" stroke-width="2" stroke-dasharray="5 3"/>
 ${d.cells.map(x=>{const k=hubs.indexOf(x),[a,b]=layout[x.b];return `<g transform="translate(${pos(a)} ${pos(b)})"><circle r="${k>=0?15:3.2}" fill="${k>=0?color[k]:'#43667a'}"/>${k>=0?'<text text-anchor="middle" y="4" fill="#091c2b" font-weight="700" font-size="12">'+x.name+'</text>':''}</g>`}).join('')}</svg>`
}
function story(d,c){
 const x=palaceText(d,c.i),home=d.fly(c.gz[0]),self=home.filter(a=>a.to===c.i)
 const short=s=>s.name+(s.brightnessRaw?'·'+s.brightnessRaw:'')+(s.siHua?'化'+s.siHua:'')
 const minor={左辅:'分工',右弼:'协助',文昌:'文书',文曲:'表达',天魁:'引荐',天钺:'提点',禄存:'积存',天马:'走动',擎羊:'碰撞',陀罗:'拖延',火星:'突发',铃星:'紧绷',地空:'落差',地劫:'耗损'}
 const assist=x.set.flatMap(p=>p.extra.filter(s=>minor[s.name]).map(s=>p.name+'的'+s.name+'看'+minor[s.name]))
 return `<section class="az-story" data-z-story="${c.i}" ${c.i!==d.focus?'hidden':''}>
 <div class="az-seal"><span>${c.gz}　${named(c)}${c.body?' · 身宫':''}</span>${issues[c.i]}</div>
 <h3>${x.title}</h3><p><b>${x.person&&!d.minor?'你填写了「'+x.person+'」':'对照近况'}</b>　${x.now}</p>
 <div class="az-quad">${x.set.map((s,k)=>`<div><div style="color:${color[k]}"><small>${tags[k]}</small> ${s.name} · ${s.gz}</div><strong>${s.ref}</strong><p>${x.points[k]}</p></div>`).join('')}</div>
 <p><b>四宫合看</b>　${x.tie}</p><p><b>限年叠盘</b>　${x.time}</p><p><b>怎么验证</b>　${x.probe}</p>
 <div class="az-acts"><p><b>7 天内</b>${x.week}</p><p><b>30 天内</b>${x.month}</p><p><b>换个判断</b>${x.rev}</p></div>
 <details class="az-detail"><summary>${c.name}的星曜明细、宫干飞化与取法</summary>
 <p>${c.gz} · 大限虚岁 ${c.span.join('–')}　${c.flags.join(' / ')}。${c.main.length?'主星 '+c.main.map(short).join('、'):'本宫没有十四主星，只参照对宫主星，四化不随借星搬移'}。</p>
 <p>辅杂曜　${c.extra.map(short).join('、')||'无'}。长生 · ${c.groups[0]}，博士 · ${c.groups[1]}，岁前 · ${c.groups[2]}，将前 · ${c.groups[3]}。</p>
 <p>小限虚岁　${c.ages.join('、')}。每十二年循环，列至虚岁 120，仅为定位索引。</p>
 ${assist.length?'<p>四宫辅煞　'+assist.join('，')+'。仅作提问线索，不能单独定吉凶。</p>':''}
 <p>${c.gz[0]}干飞化　${flyText(home)}。${self.length?'其中'+self.map(v=>v.s+'自化'+v.v).join('、')+'，起点与落点在同一宫。':'本宫没有自化。'}</p>
 <p>本命四化　${x.set.flatMap(s=>s.changes.map(h=>h+'在'+s.name)).join('，')||'这组宫位无生年四化直接落入'}。</p>
 </details></section>`
}
function periodPanel(d){
 const {zw,annual,decade}=d
 if(!zw.period)return ''
 const m=zw.period[1],k=name.indexOf(zw.flow[2]),months=Array.from({length:12},(_,i)=>d.cells[(k+m-1-i+12)%12])
 return `<details class="az-detail"><summary>行限叠盘 · 四化去向与十二流月</summary>
 <p>生年 ${zw.yearStem}　${d.cells.flatMap(x=>x.changes.map(s=>s+'入'+x.name)).join('，')}。</p>
 <p>${zw.period[4]}在${zw.flow[0]}　${decade.length?flyText(decade):'尚在童限，不套用大限四化'}。</p>
 <p>流年 ${h2(zw.period[0]-4)}　${flyText(annual)}。小限在${zw.period[3]}。</p>
 <div class="az-months">${months.map((p,i)=>`<button type="button" data-z-go="${p.i}" class="${m===i+1?'is-now':''}"><b>${i+1} 月 · ${p.name}</b><span>${ask[p.i]}</span></button>`).join('')}</div>
 <p>正月起斗君，地支顺排，闰月沿用同月序。点月份会定位到相应的本命宫，排盘月份保持不变。生年、限干、年干、宫干分别计算，重复星曜不能用作独立证据。</p></details>`
}
export function plateHtml(d){
 const {a,cells,focus,zw}=d,hubs=four(focus),v=zw.period
 return `<section class="az-plate" data-z-plate>
 <div class="az-heading"><div><small>紫微斗数　/　${a.yinYangGender} · ${a.wuxingJuName}</small><h3>十二宫 · 三方四正</h3></div><button type="button" data-z-dense aria-pressed="false">展开全星曜</button></div>
 <p class="az-hint"><span>${v?v[0]+' 年 · 农历 '+v[1]+' 月 · 虚岁 '+v[2]:'所选年在行限表外'}</span>　<span>命主 ${a.mingZhu} · 身主 ${a.shenZhu}</span>${v?'<br>'+v[4]+' · '+zw.flow[0]+'　流年命宫 · '+zw.flow[1]+'　流月命宫 · '+zw.flow[2]+'　小限 · '+v[3]:''}</p>
 <div class="az-board">${[5,6,7,8,4,9,3,10,2,1,0,11].map(b=>{
 const c=cells.find(p=>p.b===b),[x,y]=layout[b],i=c.i
 return `<button type="button" data-z-idx="${i}" data-z-role="${hubs.indexOf(i)}" aria-pressed="${i===focus}" style="grid-column:${x+1};grid-row:${y+1}" aria-label="${named(c)} ${c.gz} ${c.ref} ${c.changes.join(' ')}">
 <span class="az-top">${c.gz}<i>${c.body?'身':''}</i></span><strong>${c.name}</strong>
 <span class="az-maj">${c.main.map(mark).join('')||'<span>空宫</span>'}</span>
 <span class="az-more">${c.extra.map(mark).join('')||'无辅杂曜'}<small>${c.groups.join(' · ')}</small></span>
 <span class="az-span">${c.span.join('–')}${c.flags.length?'<em>'+c.flags.join(' ')+'</em>':''}</span></button>`
 }).join('')}<div class="az-centre"><div data-z-centre>${center(d,focus)}</div><strong data-z-name>${cells[focus].name} · 三方四正</strong><small>点选外圈任一宫位</small></div></div>
 <div class="az-key"><span>本宫</span><span>两处三合</span><span>对宫</span><small>宫内数字为大限虚岁</small></div>
 <div class="az-nav"><button type="button" data-z-shift="-1">‹ 上一宫</button><button type="button" data-z-go="0">回命宫</button><button type="button" data-z-shift="1">下一宫 ›</button></div>
 <div aria-live="polite">${cells.map(c=>story(d,c)).join('')}</div>
 <button type="button" class="az-showall" data-z-all aria-pressed="false">展开十二宫全部解读</button>
 ${periodPanel(d)}
 <details class="az-detail"><summary>如何看盘 · 宫位、亮度和借星</summary><p>命宫起，逆排兄弟到父母。选定本宫，沿地支各隔四位取两处三合，再取相隔六位的对宫。三合连三角，虚线连对宫。命宫的三合为财帛、官禄，对宫为迁移。</p><p>展开全星曜后，星名旁小字是引擎所列亮度（庙、旺、得、利、平、不、陷），无记录时留空。色签为生年禄、权、科、忌。“身”为身宫。生年采用本站原盘表，飞化沿用专业版十干表。</p><p>格内末行依次为长生、博士、岁前、将前。长生按金巳、木亥、水土申、火寅起，阳男阴女顺、阴男阳女逆。小限沿原盘男顺女逆法，流派有别。传统名称不能用来推断健康或寿命。近况以本人填写为准。</p></details></section>`
}
export function initPlate(root,d){
 const host=root.querySelector('[data-z-plate]')
 if(!host)return
 let current=d.focus,all=false
 const get=s=>host.querySelector(s)
 function show(i,move){
  current=(i+12)%12;const keys=four(current)
  for(const b of host.querySelectorAll('[data-z-idx]')){
   const id=+b.dataset.zIdx
   b.dataset.zRole=keys.indexOf(id);b.setAttribute('aria-pressed',String(id===current))
  }
  get('[data-z-centre]').innerHTML=center(d,current)
  get('[data-z-name]').textContent=d.cells[current].name+' · 三方四正'
  for(const s of host.querySelectorAll('[data-z-story]'))s.hidden=!all&&+s.dataset.zStory!==current
  if(move)get('[data-z-story="'+current+'"]').scrollIntoView({block:'start'})
 }
 function toggle(v){all=v;const b=get('[data-z-all]');b.setAttribute('aria-pressed',String(v));b.textContent=v?'仅看选中宫位':'展开十二宫全部解读'}
 host.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return
  const x=b.dataset
  if('zDense'in x){const full=host.classList.toggle('az-full');b.setAttribute('aria-pressed',String(full));b.textContent=full?'收起辅杂曜':'展开全星曜'}
  if('zAll'in x){toggle(!all);show(all?0:current,true)}
  if('zIdx'in x)show(+x.zIdx,all||host.classList.contains('az-full'))
  if('zGo'in x)show(+x.zGo,all||!b.closest('.az-nav'))
  if('zShift'in x)show(current+Number(x.zShift),all)
 })
 return i=>{toggle(false);show(i,false)}
}
