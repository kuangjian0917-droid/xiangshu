import {make,G,Z,seq,part,mod,group,pairs,rel,effect} from './core.js';
const dirs=['','北','西南','东','东南','中','西北','西','东北','南'],pal=' 水土木木土金金土火',gate={休:'水',死:'土',伤:'木',杜:'木',开:'金',惊:'金',生:'土',景:'火'};
const star={蓬:'在未知中试探',芮:'查找积压的问题',冲:'迅速启动',辅:'梳理和传达经验',心:'权衡方案与取舍',柱:'指出阻碍与分歧',任:'按部就班承担',英:'对外展示成果'};
const god={值符:'谁负责统筹',腾蛇:'哪些推测被当成事实',太阴:'有没有遗漏幕后的准备',六合:'各方怎样协商',白虎:'执行时会有哪些摩擦',玄武:'哪些信息还要查来源',九地:'既有基础能否承托',九天:'目标是不是定得过远'};
const qiBranches=['','子','未申','卯','辰巳','','戌亥','酉','丑寅','午'];
const interaction=['门宫比和，行动与环境同调，也须防止惯性','门生宫，行动先向环境投入，回看时间与精力的去处','门克宫，按门迫读，方式与环境有抵触，须调整做法','宫克门，环境制门，先解除权限或条件的限制','宫生门，环境能助行动，确认可用的工具和支持'];
function qimen(t,r,c,a){
 const {add,list}=make(),e=c.A1(t),q=c.ka(e.term,e.db,e.hr),b=q.board,ring=[1,8,3,4,9,2,7,6],empty=c.de(e.hr);
 const name=k=>c.xe[k]+k+'宫',id=j=>ring.find(k=>[b[k].door,b[k].god].includes(j)),pick=id(a[5])||q.gate;
 const starpos=ring.every(k=>b[k].star[1]===c.hr[k])?'星盘伏吟':ring.every(k=>b[k].star[1]===c.hr[10-k])?'星盘反吟':'九星转位';
 const doorpos=ring.every(k=>b[k].door[0]===c.Lt[k])?'门盘伏吟':ring.every(k=>b[k].door[0]===c.Lt[10-k])?'门盘反吟':'八门转位';
 const check=k=>[...qiBranches[k]].filter(x=>empty.includes(x)).join('');
 const desc=k=>{const {door,star:st,god:sp,above,below}=b[k],p=pal[k],d=gate[door[0]],z=check(k);return door+'属'+d+'，'+name(k)+'属'+p+'。'+interaction[rel(d,p)]+'。\n'+st+'侧重'+star[st[1]]+(st.includes('禽')?'，含天禽寄随':'')+'。'+sp+'同宫，可问'+god[sp]+'？天盘'+above+'临地盘'+below+'，以本干对读为'+effect(part(above[0]),part(below))+'。'+(z?'本宫所辖'+z+'落时旬空，标在支上，不把全宫作废。':'')};
 if(t.id==='course'){
 const idx=Number(t.topic),test=[
 ['交节瞬间',e.prev.getName()+'于'+e.prev.getSolar().toYmdHms()+'交节，到'+e.next.getName()+'以前仍沿本节。冬至起阳遁，夏至起阴遁。','同一公历日若跨交节，日柱不变也可能换局。'],
 ['五日为元',e.db+'在六十甲子中从零数为'+c.oa(e.db)+'，退'+c.oa(e.db)%5+'日得'+q.fu+'。'+q.fu[1]+'属'+['子午卯酉','寅申巳亥','辰戌丑未'][q.yuan]+'一组。','不能把每月初一当作上元。此法由符头定元，再查当节局数。'],
 ['地盘验算','戊从'+name(q.ju)+'起，下一位己在'+name(q.earth.indexOf('己'))+'，末位乙在'+name(q.earth.indexOf('乙'))+'。','排九干时经过五宫，转外圈时才用寄宫。不能从一开始便跳过五。'],
 ['旬与甲',e.hr+'在六十甲子的第'+(c.oa(e.hr)+1)+'位，向前退'+c.oa(e.hr)%10+'位为'+q.xun+'，所遁之仪为'+q.hide+'。','用时柱查旬，不能用日柱的旬空替换。地盘找'+q.hide+'在'+name(q.p)+'。'],
 ['值符落宫','原宫'+name(q.p)+(q.p===5?'，天禽随芮寄坤二':'')+'，目标在'+name(q.target)+'。天盘该宫所载为'+b[q.target].above+'。','时干为甲时用遁仪代甲。星盘从原位到目标一起转，不能只改值符格。'],
 ['值使落宫','旬首地盘宫数为'+q.p+'，按'+(q.dir>0?'顺':'逆')+'数'+c.oa(e.hr)%10+'步，原数到'+(mod(q.p-1+q.dir*(c.oa(e.hr)%10),9)+1)+'。','若落五宫须寄到坤二。值使随时序数宫，值符另循地盘时干。']
 ][idx];
 add('本讲复算 · '+test[0],test[1]+'\n'+test[2],'qm qm2 dl','课后');
 add('串联六步',e.term+' → '+q.fu+'符头 → '+(q.dir>0?'阳':'阴')+'遁'+q.ju+'局 → '+q.xun+'遁'+q.hide+' → '+b[q.target].star+'至'+name(q.target)+' → '+b[q.gate].door+'至'+name(q.gate)+'。\n换一时辰时，先检验是否跨日、跨旬或交节，再决定哪些层要重排。','qm dun','课后');
 }
 const self=ring.find(k=>b[k].above.includes(e.db[0]==='甲'?q.hide:e.db[0])),thing=ring.find(k=>b[k].above.includes(e.hr[0]==='甲'?q.hide:e.hr[0]));
 add(a[0]+' · '+(a[5]==='值使'?'值使'+b[pick].door:a[5])+'在'+name(pick),'以'+a[1]+'为题，先取'+a[5]+'。此处八门取象为'+c.Vo[b[pick].door[0]]+'。'+desc(pick)+'\n《遁甲演义》说“宫制其门不为迫，门制其宫是迫雄”。在这里，先辨克的方向，才能看出该改做法还是先松动环境条件。'+a[2]+'。'+a[3]+'。','dun qb','读局');
 add('值符与值使 · '+(q.target===q.gate?'同宫':'分宫'),'值符随时干到'+name(q.target)+'，'+b[q.target].star+'看'+star[b[q.target].star[1]]+'。值使落'+name(q.gate)+'，'+b[q.gate].door+'提示'+c.Vo[b[q.gate].door[0]]+'。\n'+(q.target===q.gate?'两者同宫，主导条件和行动方法放在同一场景里核对。':'两宫五行为'+effect(pal[q.target],pal[q.gate])+'。'+['有相近条件，仍应划分谁决策、谁执行','统筹端要向执行端持续提供条件','决策对执行有约束，查权限与可用时间','落实时的限制可能改变原定目标','执行中的反馈能补足原来的判断'][rel(pal[q.target],pal[q.gate])]+'。')+(q.p===5?'旬首在中五，天禽寄坤随芮，门以坤位起。':''),'qm dun dl','读局');
 add('日干与时干 · 主体和所问','本例用天盘日干看发问者、时干看事情。日干'+e.db[0]+'在'+name(self)+'，配'+b[self].door+'。时干'+e.hr[0]+'在'+name(thing)+'，配'+b[thing].door+'。'+([e.db[0],e.hr[0]].includes('甲')?'遇甲按本局时旬遁仪'+q.hide+'定位。':'')+'\n'+(self===thing?'同宫先查自己能直接改变的部分。':'从日到时，'+['两宫比和，先查双方相同的条件','日宫生时宫，先核实自己能为事情投入多少时间','日宫克时宫，能调整的范围取决于实际权限','时宫克日宫，先查外部要求是否超过可用条件','时宫生日宫，核实外部的协助能否兑现'][rel(pal[self],pal[thing])]+'。')+'选题参照点在'+name(pick)+'，与主客标记'+([self,thing].includes(pick)?'重合，重读一次即可。':'分开，需要多查一个环境条件。'),'dun wen','读局');
 add('伏吟、反吟与旬空',starpos+'，'+doorpos+'。星看原宫是否重合或转到对宫，门另查，不因一格重合便给全盘定名。\n时旬空'+empty+'，在'+group(ring.filter(check).map(k=>name(k)+'的'+check(k)))+'。对应现实可先查尚未拿到的凭据。'+([starpos,doorpos].some(s=>s.includes('伏吟'))?'本次见伏吟，留意有没有反复使用同一办法。':[starpos,doorpos].some(s=>s.includes('反吟'))?'本次见反吟，把改变前后的条件分别写明。':'本次两盘均未构成整盘伏吟或反吟。'),'dun qm2','读局');
 for(const k of [4,9,2,3,5,7,8,1,6]){
   if(k===5)add('中五 · '+q.earth[5]+'寄坤','地盘中央保留'+q.earth[5]+'。天禽随芮转至'+name(ring.find(k=>b[k].star.includes('禽')))+'，天盘双干中的第二字为寄干。中宫不另增第九扇门。','qm dl','九宫');
   else add(name(k)+' · '+dirs[k]+' · '+b[k].door+(k===pick?'〔所问〕':''),desc(k)+'\n依门取象可从“'+c.Vo[b[k].door[0]]+'”切入。'+(k===q.target?'这是值符落处。':'')+(k===q.gate?'这是值使落处。':''),'dun qb','九宫');
 }
 add('比较不同起局法','本站以时家转盘拆补法算得'+e.term+'、'+'上中下'[q.yuan]+'元、'+q.ju+'局。对照岱林的中五宫讲例时可单看寄宫。翁子奇的课程目录属阴盘体系，不宜把它的起局数直接代入本盘。蜻蜓FM的水沐青龙课程可按符号组合主题查找。\n黄宗羲《遁甲发凡》可查历法争议。童坤元有关兵阴阳家的文章是一种源流讨论，不能据此认定后世九宫细则在汉代已经定型。','qm2 dl wen tk smql','对读');
 return list;
}
const generals={贵人:'引荐与手续',螣蛇:'反复猜想',朱雀:'言词与文书',六合:'协调和约定',勾陈:'牵连与拖延',青龙:'可用的助力',天空:'说法和落实之间的距离',白虎:'执行成本',太常:'日常惯例',玄武:'不透明的信息',太阴:'私下的准备',天后:'照料与配合'};
const meanings={父母:'资料、凭证或支持',官鬼:'职责、压力或待处理事项',子孙:'产出或缓冲',妻财:'可支配的资源',兄弟:'同伴或资源分配'};
function liuren(t,r,c,a){
 const {add,list}=make(),{e,trans:v,ke4:k,gen,kind,method,brief,up}=r.study,voids=c.de(e.db),term=e.l0.getPrevQi().getName(),month=up(e.hi);
 const code=i=>Z[i]+part(Z[i]),fx=(i,j)=>effect(part(Z[i]),part(Z[j])),reading=i=>kind(i)+'看'+meanings[kind(i)]+'，'+gen(i)+'看'+generals[gen(i)];
 add(method+' · '+a[0],term+'后，月将'+Z[month]+'加在'+Z[e.hi]+'时，天地盘相差'+mod(month-e.hi,12)+'位。日干'+e.db[0]+'寄'+Z[k[0].b]+'，由此取干、支两组课。\n'+brief.join('')+'\n先把'+a[1]+'分为三个阶段。初传'+code(v[0])+'从'+meanings[kind(v[0])]+'看起，末传'+code(v[2])+'落在'+meanings[kind(v[2])]+'。'+a[2]+'。','lr lrz lf','发用');
 const low=k.filter(d=>rel(part(d.lo),part(Z[d.x]))===2),hi=k.filter(d=>rel(part(d.lo),part(Z[d.x]))===3);
 add('四课 · 哪一课参与取用',k.map((o,i)=>'一二三四'[i]+'课为'+['干阳','干阴','支阳','支阴'][i]+'，'+o.lo+'上见'+code(o.x)+'，'+[ '上下同气','下生上','下贼上','上克下','上生下'][rel(part(o.lo),part(Z[o.x]))]+'，乘'+gen(o.x)+'。').join('\n')+'\n下贼上见'+low.length+'课，上克下见'+hi.length+'课。'+(low.length?'先取下贼上，重见同一上神时合并候选。':hi.length?'没有下贼，转看上克下。':'无直接贼克，按课数、干支位置及天地盘关系转入相应的特殊取传法。')+'\n《六壬大全》卷一说“阳日用阳阴用阴”。多处贼克有待选上神时，比其与日干的阴阳。只有一处可用，不再多做一次筛选。','lr','发用');
 const x=k[0].x,y=k[2].x;
 add('干支两端 · 交互观察','干上'+code(x)+'，支上'+code(y)+'，二者'+fx(x,y)+'。干侧暂读作发问者的行动，支侧暂读作事情所依的条件。\n干上神对日支为'+effect(part(Z[x]),part(e.db[1]))+'，支上神对日干为'+effect(part(Z[y]),part(e.db[0]))+'。'+(rel(part(Z[x]),part(e.db[1]))===1&&rel(part(Z[y]),part(e.db[0]))===1?'符合两端交互相生的结构，可查双方具体提供了什么。':'交互两端没有同时相生。拆开考察谁先付出、谁受约束。'),'lrbi lrz','四课');
 v.forEach((j,i)=>{
 const z=Z[j],back=pairs(e.db[1],z);
 add('初中末'[i]+'传 · '+code(j)+'乘'+gen(j),['发端看最早能确认的条件','转折看事情靠什么向下推进','归着看最终要核对哪一项'][i]+'。'+reading(j)+'。'+(i?'前传'+code(v[i-1])+'与此传'+fx(v[i-1],j)+'。':'以日干'+e.db[0]+'定六亲。')+'\n'+(back?'传支与日支'+back+'。':'传支与日支无同、合、冲、害。')+(voids.includes(z)?'落日旬空，先查哪项约定还没落实。':'不落日旬空，仍须确认信息来源。')+(i===2?a[3]+'。':'下一步重点换到'+meanings[kind(v[i+1])]+'。'),'lr lrz','三传');
 });
 const chain=v.slice(1).map((b,i)=>rel(part(Z[v[i]]),part(Z[b])));
 add('传间生克与六亲取类',(chain.every(i=>i===1)?'初生中、中生末。连续相生，重点看起初投入如何传到最后。':chain.every(i=>i===4)?'末生中、中生初。可以倒过来查，最终需要的条件能否回头支持眼下。':'初至中为'+fx(v[0],v[1])+'，中至末为'+fx(v[1],v[2])+'。'+(new Set(v).size<3?'传支有重见，留意同一事项返回或停留。':'三支各异，逐段看条件改变。'))+'\n'+(meanings[a[4]]?'以'+a[4]+'为本次取类提示，三传中见'+group(v.map((v,i)=>kind(v)===a[4]?'初中末'[i]+'传'+Z[v]:'').filter(Boolean))+'。':'干支和初末传合看，不强定唯一用神。')+'六亲从日干生克定，天将另排。一支同时带有两个标签不能算作两次验证。','lr lf','三传');
 return list;
}
function xiaoliu(t,r,c,a){
 const {add,list}=make(),e=c.A1(t),names='大安 留连 速喜 赤口 小吉 空亡'.split(' '),v=c.i8(e.mo,e.dd,e.hi),[m,d,h]=v;
 const words=['已有的稳定条件','来回等待的环节','消息如何到达','说法不同的地方','能先试的小事','缺少证据的部分'];
 const steps=['找一件若维持原安排也能完成的事','把等待对象、原因和下次联系时间分别写清','查清消息是本人答复还是他人转达','各自写下原话，找出含义不同的那个词','只先落实一个容易复核的环节','把没有收到答复与明确拒绝分开'];
 const order=(u,v)=>mod(v-u,6);
 add(names[m]+'、'+names[d]+'、'+names[h]+' · '+a[0],'问'+a[1]+'，本课以月宫看背景，日宫看过程，时宫看落点。由'+words[m]+'到'+words[d]+'，最后落在'+words[h]+'。\n'+steps[h]+'。'+a[3]+'。','xl xx','三宫');
 add('月与日 · 从'+names[m]+'移到'+names[d],'本月先看'+words[m]+'。初一占起点，初一到本日实际走'+(e.dd-1)+'步。每六步回到原宫，扣除整圈后移'+order(m,d)+'位。'+(m===d?'月、日落在同一处，先看背景里的问题有没有持续。':'日宫引出新的环节。'+steps[d]+'。'),'xl','三宫');
 add('日与时 · '+names[h]+'的条件','日上起子时，到'+Z[e.hi]+'时共走'+e.hi+'步，折合'+order(d,h)+'位。'+(h===m&&m!==d?'时回月宫。先看中间的变化是否真的改变起初条件。':h===d?'时与日同宫，不把同一象重复加重。':'时与日落宫有别，先把过程与眼前可做的事分开。')+'\n'+['大安仍需有稳定的实际依据','留连不能给出等待天数','速喜指消息这条线索，消息内容仍要核查','赤口提示检视表达，不代表必有争执','小吉表示从小处试，不据此担保结果','空亡在这里是六个宫名之一，和干支旬空不同'][h]+'。','xx','三宫');
 const other=seq(12,i=>i).filter(i=>i!==e.hi&&c.i8(e.mo,e.dd,i)[2]===h);
 add('十二时辰 · 哪些位置重合','固定农历'+e.mo+'月'+e.dd+'日，各时辰依次落在下列位置。\n'+[0,6].map(z=>seq(6,j=>Z[z+j]+'时'+names[c.i8(e.mo,e.dd,z+j)[2]]).join('、')+'。').join('\n')+'\n'+Z[e.hi]+'时和'+other.map(k=>Z[k]+'时').join('、')+'同为'+names[h]+'，这是六宫每六步回到原位的结果。同宫没有提供第二份独立证据，也不能由此推断一定在该时辰发生。','xl xx','复算');
 add('换一个时辰会怎样','保持农历月日不变，前一位为'+names[mod(h-1,6)]+'，后一位为'+names[(h+1)%6]+'。跨日要重起月日，不能只移动时宫。\n《玉匣记》所举三月初五辰时，依次为速喜、大安、小吉。它校验的是起点要算作一，不能据此推导事情会应验。','xx xl','复算');return list;
}
function taiyi(t,r,c){
 const {add,list}=make(),y=+t.year,x=c.ty(y),palaces=' 乾离艮震中兑坤坎巽',label=a=>palaces[a.pal]+a.pal+'宫';
 const year=y-x.age+1,base=x.n-1,ey=[...'申酉戌乾亥子丑丑艮寅卯辰巽巳午未坤坤'],i=base%18;
 add('岁计 · '+label(x)+'的三年区间','本年太乙在'+label(x)+'第'+x.age+'年。'+(year>0?'同一宫段为'+year+'至'+(year+2)+'年。':'本年处于跨纪年边界的宫段。')+'下个宫段是'+label(c.ty(year+3))+'。\n'+['第一年宜与上一宫的末年比较，辨别换宫而非只换局','第二年仍居原宫，可以单独观察天目移次','第三年是该宫最后一年，下一年太乙移宫'][x.age-1]+'。','ty','岁计');
 add('六纪、七十二局与二十四年','积年减一为'+base+'，除360余'+base%360+'，每60年一纪，处第'+x.period+'纪第'+(base%60+1)+'年。除72余'+base%72+'，故为第'+x.ju+'局。\n太乙每宫三年，八宫共24年。天目18步一周，两者最小公倍数72年。干支60年一周，和局数再合需360年，故同局未必同干支。','ty','岁计');
 add('天目 · '+x.eyeName+'的前后位置','以申位为首，本次为18步中的第'+(i+1)+'步。前一位'+ey[mod(i-1,18)]+'，本位'+x.eye+'，后一位'+ey[(i+1)%18]+'。'+(ey[i]===ey[mod(i-1,18)]?'本年为同位第二次停留。':ey[i]===ey[(i+1)%18]?'本年为同位首次停留，下一步仍在原位。':'这里没有连驻。')+'\n《太乙金镜式经》卷一载“遇阴徳大武重留一算”。阴德在丑，大武在坤，故此两处各占两步，十六神排成十八步。把这两次停留抹去，会使后面的天目都错位。','ty ty2','天目');
 add('计神、合神与太岁','计神从寅起逆计，取积年减一除十二余'+base%12+'，得'+x.ji+'。本年太岁支为'+c.h2(y-4)[1]+'，与'+x.he+'成六合，故合神取'+x.he+'。\n计神、合神随年支移，太乙却三年一移。三项不必同位。本站列岁计位置，未推主客算与诸将，不能引申为战争或社会事件的结论。','ty ty2','对读');
 add('同一口径向后对照', [1,3,18,24,60,72].filter(z=>z+y<=9999).map(z=>{const v=c.ty(y+z);return (y+z)+' · '+c.h2(y+z-4)+'，'+v.ju+'局，'+label(v)+'，天目'+v.eye+'。'+(v.ju===x.ju?'同局复现。':v.pal===x.pal?'宫位相同，局数不同。':v.eye===x.eye?'天目同位，太乙易宫。':'另看各自周期。')}).join('\n')||'已到本工具年份上限，改用前表作回看。','ty','对读');return list;
}
export const methods={qimen,course:qimen,liuren,xiaoliu,taiyi};
