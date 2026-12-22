// 浏览器和 Worker 使用相同的字段定义，页面可在提交前展示完整摘要。
export const settings={
  focus:['眼下最想理清什么',['综合梳理','家庭与父母','感情与婚姻','工作与学业','财运与收支','人际与身心','当下与未来']],
  job:['工作与学习',['暂不填写','在读或备考','在职求发展','考虑换工作','自营或自由职业','暂时休整或待业','退休或半退休']],
  family:['家庭责任',['暂不填写','独立生活','与父母同住','异地牵挂家人','照护长辈','多代共同生活']],
  bond:['感情状态',['暂不填写','单身','正在了解','稳定交往','已婚或共同生活','磨合或异地','分开后重新适应']],
  kid:['抚育与传承',['暂不填写','目前没有孩子','正在养育孩子','子女已独立','以带教或作品为重']],
  money:['收支状态',['暂不填写','收支相对稳定','收入有波动','固定开支较重','准备一笔大额支出','家人共同管理']],
  energy:['近期感受',['暂不填写','状态平稳','琐事多、时间不够','对变化拿不定主意','想尝试新的方向','想放慢节奏']]
}

export const topics={all:'整卷合参',family:'家庭亲缘',love:'感情婚恋',work:'事业学业',money:'财富收支',social:'人际身心',time:'当下与未来',plan:'行动取舍'}
const houses=['命宫','兄弟','夫妻','子女','财帛','疾厄','迁移','仆役','官禄','田宅','福德','父母']
const stars='紫微 天机 太阳 武曲 天同 廉贞 天府 太阴 贪狼 巨门 天相 天梁 七杀 破军'.split(' ')
const gods='比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split(' ')
const links=['同支','干合','六合','六冲','相害']
const roles=['年柱','月柱','日柱','时柱','大运']
const bands=['18至25岁','26至39岁','40至54岁','55至64岁','65岁以上']
const isnum=(v,max)=>Number.isInteger(v)&&v>=0&&v<max
const isArr=(t,n)=>Array.isArray(t)&&t.length===n
function must(v){if(!v)throw Error('摘要校验未通过，请重新排盘。')}
const god=s=>{must(gods.includes(s));return s}
const gz=s=>typeof s==='string'&&/^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]$/.test(s)
export function questionText(x){
 if(typeof x!=='string'||x.length>160||/[\u0000-\u0008\u000e-\u001F\u007f\u202a-\u202e\u2066-\u2069<>]/.test(x))throw Error('请用 160 字以内的普通文字提问。')
 if(/(?:\d[\s-]*){7,}|\S+@\S+|https?:|www\.|(?:19|20)\d\d[年.\/-]\d{1,2}[月.\/-]\d{1,2}|微信号|身份证号|银行卡号|授权码/i.test(x))throw Error('请去掉日期、号码、地址链接或联系方式，再提交。')
 return x.replace(/\s+/g,' ').trim()
}
export function makeBrief(m,useProfile=true){
 if(m.ageHint)throw Error('未成年人的报告仅在本机解读。')
 const c=m.profile.choices
 return {
   band:m.age<26?0:m.age<40?1:m.age<55?2:m.age<65?3:4,
   mode:m.t.approx==='1'?1:0,
   self:m.me, elements:m.counts.map(r=>r[1]),
   gods:m.pillars.map((p,i)=>[i===2?'日主':p.seen.name,p.root.name]),
   houses:m.palace.map(p=>[p.names,p.changes,Number(!!p.body)]),
   period:m.active?[m.active.gz,m.active.god.name]:null,
   years:Array.from({length:6},(_,j)=>{
    const r=m.annual(m.fy+j)
    return [r.y,r.gz,r.god.name,r.sector.name,houses.indexOf(r.key.title),r.link.map(x=>[x.i,x.type]),r.turn?r.da.gz:'']
   }),
   profile:useProfile?Object.keys(settings).map(k=>c[k]):null
 }
}
export function briefLines(q){
 must(q&&typeof q==='object'&&Object.keys(q).sort().join(',')==='band,elements,gods,houses,mode,period,profile,self,years')
 must(isnum(q.band,5)&&isnum(q.mode,2)&&typeof q.self==='string'&&/^[甲乙丙丁戊己庚辛壬癸]$/.test(q.self))
 must(isArr(q.elements,5)&&q.elements.every(n=>isnum(n,9))&&q.elements.reduce((s,n)=>s+n,0)===8)
 must(isArr(q.gods,4)&&isArr(q.houses,12)&&isArr(q.years,6))
 const info=[]
 if(q.profile!==null){
   must(isArr(q.profile,7))
   Object.values(settings).forEach(([t,items],i)=>{const v=q.profile[i];must(isnum(v,items.length));if(v)info.push((i===0?'关注':t)+' · '+items[v])})
 }
 const stems=q.gods.map((r,i)=>{
   must(isArr(r,2));if(i===2)must(r[0]==='日主');else god(r[0])
   return roles[i]+r[0]+'／'+god(r[1])
 })
 const p=q.houses.map((r,i)=>{
   must(isArr(r,3)&&Array.isArray(r[0])&&r[0].length<=2&&r[0].every(n=>stars.includes(n))&&isnum(r[2],2))
   must(Array.isArray(r[1])&&r[1].length<=4&&r[1].every(x=>typeof x==='string'&&/^[\u4e00-\u9fff]{2}化[禄权科忌]$/.test(x)&&[...stars,'文昌','文曲','左辅','右弼'].includes(x.slice(0,2))))
   return houses[i]+(r[2]?'兼身宫':'')+'·'+(r[0].join('、')||'空宫')+(r[1].length?'（'+r[1].join('、')+'）':'')
 })
 must(q.period===null||(isArr(q.period,2)&&gz(q.period[0])&&god(q.period[1])))
 const ys=q.years.map((r,i)=>{
   must(isArr(r,7)&&isnum(r[0],2201)&&r[0]>=1900&&r[0]===q.years[0][0]+i&&gz(r[1])&&isnum(r[4],12)&&(r[6]===''||gz(r[6])))
   must(Array.isArray(r[5])&&r[5].length<=12)
   const rel=r[5].map(x=>{must(isArr(x,2)&&isnum(x[0],5)&&links.includes(x[1]));return roles[x[0]]+x[1]})
   return r[0]+'年 '+r[1]+'，干'+god(r[2])+'、支本气'+god(r[3])+'，岁支对应'+houses[r[4]]+(rel.length?'，'+rel.join('、'):'')+(r[6]?'，年内交入'+r[6]+'运':'')
 })
 return [
 '年龄段为'+bands[q.band]+(q.mode?'，出生时辰为估计，相关结论须保留余地':''),
 '近况（自述）　'+(info.join('，')||'未提供'),
 '日主'+q.self+'，明字五行数　'+[...'木火土金水'].map((x,i)=>x+q.elements[i]).join('、'),
 '天干／地支本气　'+stems.join('，'),
 '紫微十二宫　'+p.join('，'),
 '当下大运　'+(q.period?q.period.join(' '):'在表外'),
 '以立春为界的当年和未来五个流年',...ys
 ]
}

