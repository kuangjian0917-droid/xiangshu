import {P1,A1,h2,Vi,s1,n1,s4,L1,iF} from '../engine.js'
import {stems,stars,gods,profileOf} from './lens.js'

export const sample={id:'life',calendar:'solar',date:'1994-09-16',time:'16:20',gender:'female',sun:'no',roll:'0',leap:'split',job:'3',family:'3',money:'4',bond:'4',kid:'2',energy:'3',focus:'3',example:'1'}
const houses=['性情与方向','手足与同伴','亲密关系','子女与传承','收支与价值','日常负荷','迁居与环境','朋友与合作','工作与发展','居住与家务','内心与休息','长辈与传承']
const cues=[
 '看看自己最近三个决定里，哪一个真正出于自己的意愿',
 '长期互助能否持续，取决于有人退出时还有没有替补',
 '留意时间如何分配，尤其是两个人都忙的那一周',
 '把一项会留下来的技能或作品交给别人实际使用',
 '回到真实账目，核对手中资源能支持多久的安排',
 '把休息当成一项有起止时间的安排，留意什么总把它挤走',
 '先体验新环境最普通的一天，再评价它适不适合长期生活',
 '看对方如何处理一次意见相反的合作，别只看顺利时的默契',
 '辨别新增的责任有没有配套资源，谁拥有最后的决定权',
 '看居住安排中的时间、通勤与家庭分工由谁承担',
 '回看哪些时刻能让你恢复耐心，给它留出固定的位置',
 '分清长辈传下来的经验中，哪些仍适合自己现在的处境'
]
const shifts={禄:'可借用的支持',权:'决策与分工',科:'经验与认可',忌:'容易反复牵挂的事'}
const roles=['年柱','月柱','日柱','时柱']

const ageOn=(d,now)=>+now.slice(0,4)-Number(d.slice(0,4))-(now.slice(5,10)<d.slice(5,10)?1:0)
export function createModel(input,now=L1()){
 const t={...input,id:'life'}
 if(!t.time || !['female','male'].includes(t.gender))throw Error('请核对出生时间和排运性别。')
 const birth=A1(t)
 if(birth.date+'T'+t.time>now)throw Error('出生时间不能晚于当前北京时间。')
 const ref=P1(now.slice(0,10),now.slice(11)),l=ref.getLunar(),age=ageOn(birth.date,now)
 const date=ref.toYmd(),current=ref.getYear(),fy=l.getYearInGanZhiExact()===h2(current-4)?current:current-1
 const {cols}=birth,me=cols[2][0],self=stems[me],year0=birth.birth.getYear()
 const mapGod=token=>{const name=n1.SHI_SHEN[me+token[0]];return {name,...gods[name]}}
 const pillars=cols.map((gz,i)=>{
   const hidden=n1.ZHI_HIDE_GAN[gz[1]]
   return {gz,role:roles[i],seen:mapGod(gz),root:mapGod(hidden[0]),hidden}
 })
 const [origin,career,heart,later]=pillars.map(p=>p.root)
 const counts=[...'木火土金水'].map(x=>[x,[...cols.join('')].filter(g=>s1(g)===x).length])
 const ties=iF(cols),trait=pillars[1].seen,roots=pillars.filter(p=>p.hidden.some(h=>s1(h)===s1(me))).map(p=>p.role)
 const chart=birth.l0.getEightChar();chart.setSect(birth.sect)
 const run=chart.getYun(t.gender==='male'?1:0,2),start=run.getStartSolar()
 const cycles=run.getDaYun(11).slice(1).map((c,i)=>{
   const gz=c.getGanZhi(),from=start.nextYear(i*10).toYmd(),end=start.nextYear((i+1)*10).toYmd()
   return {gz,from,end,first:c.getStartYear(),last:c.getEndYear(),ages:c.getStartAge()+'–'+c.getEndAge(),god:mapGod(gz),base:mapGod(n1.ZHI_HIDE_GAN[gz[1]][0])}
 })
 const active=cycles.find(c=>c.from<=date&&date<c.end)
 const periodLabel=active?active.gz+'大运':date<cycles[0].from?'尚未起运':'十步大运表外'
 const zwInput={...t,id:'ziwei',year:String(l.getYear()),month:String(Math.abs(l.getMonth())),leap:t.leap||'split'}
 const zw=s4.ziwei(zwInput).payload
 const palace=zw.palaces.map(([title,names,changes,body],i)=>{
    const opposite=zw.palaces[(i+6)%12]
    const signs=names.length?names:opposite[1]
    const ref=title+(names.length?'坐':'空宫，借对宫'+opposite[0]+'的')+(signs.join('、')||'主星待核')
    const [main,also]=signs.map(k=>stars[k])
    return {title,topic:houses[i],cue:cues[i],names,changes,body,signs,main,also,ref,
      evidence:ref+(changes.length?'，本宫'+changes.join('、'):''),
      quality:signs.map(k=>stars[k].value).join('与'),branch:zw.extras[i][0][1]}
 })
 const body=palace.find(p=>p.body)||palace[0]
 const transform=palace.flatMap(p=>p.changes.map(s=>({name:s,title:p.title,topic:p.topic,note:shifts[s.at(-1)],cue:p.cue})))
 const relations=(gz,da)=>[...cols,...(da?[da.gz]:[])].flatMap((p,i)=>Vi(p,gz).map(type=>({label:(roles[i]||'大运')+p+type,type,i})))
 function annual(y){
    const gz=h2(y-4),da=cycles.find(c=>c.first<=y&&c.last>=y)
    const link=relations(gz,da)
    const key=palace.find(p=>p.branch===gz[1])
    const sector=mapGod(n1.ZHI_HIDE_GAN[gz[1]][0])
    const god=mapGod(gz)
    const change=link.filter(x=>x.type==='六冲'||x.type==='相害'),join=link.filter(x=>['干合','六合'].includes(x.type))
    const idx=(change[0]||join[0]||link[0])?.i
    const nudge=['长辈的安排是否影响自己的时间','工作或学习的要求是否变化','亲密关系与个人意愿能否兼顾','长期计划有没有被临时的事打断','十年主线和这一年的优先级是否一致'][idx]
    const bridge=change.length&&join.length?'既有合也有冲害。如果一项邀约既有吸引力又让你为难，先谈清条件再承诺。':change.length?'出现冲或害。若察觉安排难以兼容，把不能改变的条件摆到前面谈。':join.length?'岁运见合。关系和资源可能一起被带进来，先确认各方想要的是同一件事。':link.length?'同支重现。可留意自己是否还在用过去熟悉的方法处理新的处境。':'本表所列的合、冲、同支与害均未出现。用这一年的实际目标作主线即可。'
    return {y,gz,da,key,god,sector,link,count:link.length,bridge:bridge+(nudge?'可核对'+nudge+'。':''),turn:da?.first===y?da.from:''}
 }
 const matches=l.getYearInGanZhiExact()
 const monthStart=l.getPrevJie()
 const months=[]
 let cursor=monthStart
 for(let i=0;i<12;i++){
   const point=cursor.getSolar(),inside=point.next(1).getLunar(),gz=inside.getMonthInGanZhiExact()
   const next=inside.getNextJie()
   months.push({term:cursor.getName(),date:point.toYmdHms().slice(0,16),until:next.getSolar().toYmdHms().slice(0,16),gz,god:mapGod(gz),link:relations(gz)})
   cursor=next
 }
 const day=l.getDayInGanZhi()
 const daily={gz:day,god:mapGod(day),link:relations(day)}
 const profile=profileOf(t)
 const focus=profile.choices.focus
 const section=['overview','family','love','work','money','social','time'][focus]
 const profileAge=age<18?'成长与学习':age<26?'探索与试错':age<40?'职业与生活的取舍':age<55?'责任分配与经验传递':age<65?'角色转变与生活重心':'自主生活与传承'
 const readings={t,birth,me,self,cols,roots,counts,roles,pillars,origin,career,heart,later,trait,ties,cycles,active,periodLabel,forward:run.isForward(),palace,body,transform,age,date,current,fy,year0,zw,profile,profileAge,section,months,daily,annual,year:annual(fy),yearGz:matches,ageHint:age<18}
 return readings
}
export function context(m){
 const c=m.profile.choices,child=m.ageHint
 if(child)return ['学习和自主空间','把下周的一项任务交给本人选时间与做法，照护者只约定安全界限和复盘时间。观察独立完成的意愿，不据命盘替孩子选专业或职业。']
 if([2,3,4,5].includes(c.job)&&([4,5].includes(c.family)||c.kid===2)){
   return ['工作机会也会改变家里的分工',c.job===3?'换岗前，和家人一起模拟新岗位最忙的一周。晚归两次、一次临时出差时，原来由你做的事分别由谁接？如果没有替补，通勤和弹性就该成为谈条件的重点。':'把最需要连续专注的工作与家里必须到场的时间放在同一张日历上。重叠的那几格才是真正需要协商的地方。先约定一位能完整接手的人，再增加长期任务。']
 }
 if([3,4,5].includes(c.job)&&[2,3,4].includes(c.money))return ['先算过渡期，再决定变动的幅度','把下一笔确定进账、不能推迟的支出和新机会最早兑现的时间排成一条线。若中间有空档，哪一项可以小范围试做，哪项必须等到条件确定，再分别决定。']
 if(c.bond>=3&&c.bond<=5&&[2,4,5].includes(c.family))return ['伴侣与家人，先排清哪些事要共同决定','把一件涉及长辈的事拆成时间、费用、决定权三部分。先在伴侣之间确认各自能给多少，再与家人商量。可以单方面答应的部分只限于自己的投入。']
 if(c.energy===2||c.energy===5)return ['先找回一段不被打断的时间','回看过去一周最常被挪用的那段时间。若总在替人补缺，先约定替补轮次。若由自己频繁加项，延后一个非必要的承诺，看看主要任务是否更容易完成。']
 return [m.body.topic+'与'+(m.body.title==='官禄'?'内心感受':'职业选择'),m.body.title==='官禄'?'工作上得到肯定时很容易继续加码。回想一次被认可却没有感到轻松的经历，看看你想保留的是解决问题的乐趣，还是别人对你的需要。':'身宫落在'+m.body.title+'，可把“'+m.body.topic+'”当作检查职业机会的另一把尺。'+m.body.cue+'。如果换到更好的岗位却在这里持续付出代价，先谈改变条件的可能。']
}

