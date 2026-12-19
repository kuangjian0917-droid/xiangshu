// 海棠相术馆 · 由 verify/build-worker.mjs 合并，修改请以 xiangshu-workers/src 为准。
const bazi=(()=>{
// 采用与网站 lunar-javascript 相同的藏干顺序。藏干不折成固定百分比。
const G='甲乙丙丁戊己庚辛壬癸', Z='子丑寅卯辰巳午未申酉戌亥', W='木火土金水', P='年月日时';
const H='癸 己癸辛 甲丙戊 乙 戊乙癸 丙庚戊 丁己 己丁乙 庚壬戊 辛 戊辛丁 壬甲'.split(' ');
const gods='比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split(' ');
const topics=[
 ['独立承担、同伴并行','适合各领一段任务后合并成果','若每件事都由自己重做，分工便只剩形式','列清可以独立定夺的事和需要共同签字的事'],
 ['调动同辈或共用资源','临时缺人时能迅速补位','人情、出资与使用权容易混在一起','把谁能调动、谁要归还写进同一份记录'],
 ['把经验做成稳定产出','能靠反复练习沉淀手艺','熟悉的流程可能掩盖需求已经改变','做出一件样品，请实际使用者走完全程'],
 ['表达异议、修正旧法','遇到不合理的要求能指出矛盾','只指出漏洞容易让讨论停在争执','把质疑和一份愿意负责的替代方案放在一起'],
 ['辨认变化中的资源','善于把零散需求串成一次协作','机会越多，越难估清后续维护量','区分一次性邀约与会持续占用的时间'],
 ['稳定交换与收支记录','明确工时、报酬和兑现日期会带来秩序','容易低估没有标价的照料和准备','把答应给别人的时间也列入月度安排'],
 ['期限、竞争与非常任务','在压力下有机会分清轻重','长期用救急方式工作会挤掉必要复核','把真正的截止时间与他人催促分开'],
 ['责任、名分与标准','正式授权和清晰程序有助协作','可能把额外要求也视为自己的职责','先对照职责约定，再决定是否加项'],
 ['独立研究与非常规知识','适合钻研少有人整理的问题','过度追究例外会拖慢交付','限定查证时间，拿一例做小范围试验'],
 ['系统学习与可用支持','有教材、导师或既有流程时容易积累经验','一直等待认可会推迟自己的判断','把刚学到的方法独立讲一遍，再找人纠错']
];
const dayImages=[
 '甲木取直立生长之象。先看根脚能否承托，再看枝叶是否有舒展处',
 '乙木取柔韧延伸之象。支中有根与借旁物而立是两种不同的支撑',
 '丙火取光照之象。既要问有无燃料，又要问光能否照到合适的位置',
 '丁火取绵续之象。短时明亮和长期维持要分开读',
 '戊土取承载之象。能承多少，须联系季节的干湿与木的疏通',
 '己土取培育之象。水分、温度与所承之物比土的个数更有意义',
 '庚金取裁断成形之象。先辨金有没有根，再看锻炼与耗损的界线',
 '辛金取精细成器之象。要区别修整、显露与一味增加负荷',
 '壬水取流动汇集之象。源头、去处、约束三者要放在同一条线上',
 '癸水取润泽渗透之象。看补给能否持续，也看向哪里分流'
];
const byMonth=[
 '子月水当令，寒意重。火能否有根、土能否约水，要分开察看',
 '丑月寒湿之土收束冬令。看火有无接应，再辨金水是否连成一片',
 '寅月木气初起，仍有余寒。枝芽能否舒展要兼看水源与火暖',
 '卯月木气专。水在此可生木，木已有势时又要看火能否引出',
 '辰月为春末湿土，乙癸仍藏。先辨余木有无透出，再看水土的牵制',
 '巳月火气起，丙与庚、戊同藏。看火生土后能否转到金，水源是否有接续',
 '午月火当令，偏热。水透还需看有无金源或水根，不能只见一水便定调候完成',
 '未月暑气仍在，燥土藏丁乙。看水能否润土与木能否疏土是两条线索',
 '申月金气起，庚壬戊同支。金能生水，水能否继续流到木要另查',
 '酉月金气专。先看火的约束与水的引泄是否同时出现，再谈金的去处',
 '戌月秋末燥土，内藏辛丁。土能承火，也可能阻住水路，宜查水木实际位置',
 '亥月水旺而寒，壬甲同藏。水有木可泄还须看木有无火相接'
];
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i)), mod=(a,n)=>(a%n+n)%n;
const elem=x=>Math.floor(G.indexOf(x)/2), branch=z=>[...H[Z.indexOf(z)]];
const valid=x=>typeof x==='string'&&x.length===2&&G.includes(x[0])&&Z.includes(x[1])&&G.indexOf(x[0])%2===Z.indexOf(x[1])%2;
const cycle=i=>G[mod(i,10)]+Z[mod(i,12)];
const join=a=>a.join('、')||'未见';
const pairTypes=['同五行相助，也有分配问题','前者生后者，要确认付出有没有回应','前者克后者，常用来读约束与取舍','后者克前者，先辨外部要求有无边界','后者生前者，可观察支持来自何处'];
function touch(v,x){
 const i=Z.indexOf(v[1]),j=Z.indexOf(x[1]),d=Math.abs(i-j),s=(i+j)%12;
 const r=[];
 if(v===x)r.push('同柱复现');
 else if(v[0]===x[0])r.push('同干');
 if(Math.abs(G.indexOf(v[0])-G.indexOf(x[0]))===5)r.push('干合');
 if(i===j&&v!==x)r.push('同支');
 if(s===1)r.push('六合');
 if(d===6)r.push('六冲');
 if(s===7)r.push('六害');
 if(i===j&&'辰午酉亥'.includes(v[1]))r.push('自刑');
 if(i!==j&&['子卯','寅巳申','丑戌未'].some(z=>z.includes(v[1])&&z.includes(x[1])))r.push('刑支同见');
 return r;
}
function bazi({cols:c,da,year,cycles,calendarYear}){
 if(!Array.isArray(c)||c.length!==4||![...c,year,...(da?[da]:[])].every(valid))throw Error('chart');
 if(cycles!==undefined&&(!Array.isArray(cycles)||cycles.length!==9||cycles.some(x=>!valid(x))))throw Error('cycles');
 if(calendarYear!==undefined&&(!Number.isInteger(calendarYear)||calendarYear<1901||calendarYear>2220||year!==cycle(calendarYear-4)))throw Error('year');
 const d=c[2][0],e=elem(d),m=c[1][1],h=c.map(x=>branch(x[1])),mz=h[1][0];
 const g=k=>mod(elem(k)-e,5)*2+Number(G.indexOf(k)%2!==G.indexOf(d)%2),role=k=>gods[g(k)],group=k=>Math.floor(g(k)/2);
 const shown=[0,1,3].map(i=>({k:c[i][0],p:P[i]+'干'}));
 const buried=h.flatMap((a,i)=>a.map((k,j)=>({k,p:P[i]+'支'+c[i][1]+(j?'藏':'本气'),j})));
 const place=x=>x.p+x.k,visible=a=>shown.filter(x=>group(x.k)===a),hidden=a=>buried.filter(x=>group(x.k)===a);
 const loc=a=>{let s=visible(a),v=hidden(a);return (s.length?'明见'+join(s.map(place)):'年月时干未透')+'，'+(v.length?'支内见'+join(v.map(place)):'四支也未藏此类')};
 const state=a=>visible(a).length?2:hidden(a).length?1:0;
 const roots=hidden(0),source=hidden(4),monthOut=h[1].filter(k=>shown.some(x=>x.k===k)),season=group(mz),primary=monthOut[0]||mz;
 const yx=year[0],yxName=calendarYear?calendarYear+'年':'所选流年';
 const rows=[],put=(t,x,r='dt zp',s='原局')=>rows.push([t,x,r,s]);
 const match=pair=>c.flatMap((v,i)=>{let a=touch(v,pair);return a.length?[P[i]+'柱'+v+'（'+join(a)+'）']:[]});
 const pivot=roots.some(x=>!x.j)?'日主有本气根':roots.length?'日主仅在非本气处有根':'日主未见同气根';
 const seasonLine=['月支本气与日主同类，先看同气能否转为输出','日主生月令本气，季节侧重引泄，需要检查补给','日主克月令本气，资源议题占先，要看有没有足够支撑','月令本气制日主，先看印能否承接或食伤能否制约','月令本气生日主，先看获得的支持能否变成输出'][season];
 put('全局提要 · '+d+W[e]+'日主',`日柱${c[2]}，生在${c[1]}月。${seasonLine}。从四支看，${pivot}，${monthOut.length?'月令透出'+join(monthOut)+'，先从'+role(primary)+'看起':'月支藏干未透年月时，暂从本气'+role(mz)+'切入'}。\n${yxName}立春后为${year}，${da?'按年表在'+da+'运内，':''}流年透${role(yx)}，与月令切入点${group(primary)===group(yx)?'同类。要区别一件事反复出现与真正取得进展':'不同。可以把“'+topics[g(primary)][0]+'”和“'+topics[g(yx)][0]+'”分成两件事来看'}。`,'dt zp bz','提要');
 put('日干的象与实际根气',dayImages[G.indexOf(d)]+'。\n《滴天髓辑要·通天论》说“日干为天元，地支为地元”。再看支中所藏的人元，才能分清有根和有生源。\n'+(roots.length?'同气根在'+join(roots.map(place))+'。'+(roots.some(x=>x.k===d)?'至少一处藏干与日干同字。':'所藏同气与日干阴阳不同，仍可按同五行作根。'):'四支未藏'+W[e]+'，按同五行口径无直接根。')+'印为生身之源，'+loc(4)+'。'+(source.length&&!roots.length?'有生源而少根，像有人教方法，自己却还缺固定的实践位置。':'根指落脚处，印指补充来源，不能把二者合计当成旺衰分数。'),'dt dt2');
 put('月令、透干与格局候选',`${m}藏${h[1].map(k=>k+'（'+role(k)+'）').join('、')}。\n${h[1].map(k=>{let v=shown.filter(x=>x.k===k);return k+(v.length?'透于'+join(v.map(x=>x.p)):k===d?'与日干同字，单列为日主根':'伏于月支，未透年月时')}).join('。')}。\n${monthOut.length>1?'所藏多透，先按本表藏干次序列'+role(primary)+'为候选，再与'+monthOut.slice(1).map(role).join('、')+'对读。多透时尤须看各自的制化。':monthOut.length?'从透出的'+role(primary)+'入手，再查其他干支是否扶持或牵制。':'无月藏透干，不能仅看天干取格。先观察本气'+role(mz)+'的作用。'}${group(primary)===0?'比劫当先时另辨建禄、月刃的条件，本页不强立普通六格。':''}\n《子平真诠·论用神变化》说“月令所藏不一，而用神遂有变化”。这里的用神沿月令取格的语境，调候所需另论。`,'zp zui');
 const pos=['早期环境和外界给定的条件','反复出现的工作方式与分工','贴近日常的相处方式和承诺','较长期的计划、作品与带教'];
 c.forEach((v,i)=>{
  const k=i===2?h[i][0]:v[0],a=topics[g(k)],b=h[i][0];
  put(P[i]+'柱 · '+v+'与'+role(k),`${i===2?'日干'+d+'为参照，坐下'+v[1]+'以'+b+role(b)+'为本气':'天干'+k+'为'+role(k)+'，地支本气为'+b+role(b)}。全支藏${h[i].map(a=>a+'为'+role(a)).join('、')}。按干在前、支本气在后，${pairTypes[mod(elem(b)-elem(v[0]),5)]}。\n把这柱放在${pos[i]}里，重点是${a[0]}。${a[1]}。${a[2]}。可以先${a[3]}。`,'dt bz','四柱');
 });
 const support=state(0)+state(4),drain=[1,2,3].filter(a=>state(a)===2);
 put('得令、得地与得助如何合看',`${seasonLine}。得地看支根，${pivot}。天干帮扶另查比劫、印星，见${join([...visible(0),...visible(4)].map(place))}。外露的泄耗克一侧，${drain.length?'见'+drain.map(x=>['','食伤','财','官杀'][x]).join('、'):'年月时干没有食伤、财或官杀'}。\n${[0,4].includes(season)&&roots.length?'月令支持与根气同向，先查力量去向。'+(state(1)?'原局有食伤，可沿输出一线继续核实。':'食伤不显，留意积累多、转化少的情形。'):!roots.length&&![0,4].includes(season)?'时令与根气两项都不直接帮身，宜先查印比的来源。'+(support?'局中仍有援手，不能只凭无根定从。':'即使扶助线索少，从格也须另查全局是否专一。'):'时令和落脚条件须分开权衡。改变某项可用条件，结论就可能不同，暂以能否持续承载为主线。'}`,'dt2 zp','制化');
 const where=w=>join([...shown,{p:'日干',k:d},...buried].filter(x=>W[elem(x.k)]===w).map(place));
 const probes=['火土','火木','火水','火水','木水','水金','水金','水木','水火','火水','水木','火木'][Z.indexOf(m)];
 put('调候 · 寒暖与燥湿',byMonth[Z.indexOf(m)]+'。\n'+[...probes].map(w=>w+'在本局的落点为'+where(w)).join('。')+'。这里查的是时令提出的条件。透在天干、藏在本气、只在杂气中的作用不能等量看待。调候与取格所问不同，也没有据此得出缺什么就补什么的结论。','dt2','制化');
 const links=[[4,0,'印生比劫','得到知识或凭据之后，有没有人能独立接住责任'],[0,1,'比劫生食伤','人手和时间能否变成具体成果'],[1,2,'食伤生财','成果有没有被明确接收、定价和结算'],[2,3,'财生官杀','资源扩大后，谁来承担新的制度与期限'],[3,4,'官杀生印','压力有没有沉淀为流程、学习机会或可靠授权']];
 const exists=i=>i===0?2:state(i);
 const flow=links.map(([a,b,k,n])=>k+' · '+(!exists(a)||!exists(b)?'条件未齐':exists(a)===2&&exists(b)===2?'可从明干读':'涉及支藏')+'。'+n+'？');
 put('五行源流 · 哪一段能接上',flow.join('\n')+'\n此表逐段检查相生两端，日干也可承接印。实际是否顺畅还取决于远近和克合，不能凭两个十神就宣布成格。','dt2','制化');
 let pairs=[],signs=[];
 c.forEach((v,i)=>c.slice(i+1).forEach((x,j)=>{const rel=touch(v,x);if(rel.length){pairs.push(P[i]+P[j+i+1]+' · '+v+'与'+x+'见'+join(rel)+(j?'，隔柱看间接影响':'，相邻先读'));signs.push(...rel)}}));
 for(let [list,label] of [['申子辰水 亥卯未木 寅午戌火 巳酉丑金','三合'],['寅卯辰木 巳午未火 申酉戌金 亥子丑水','三会']]) for(let seq of list.split(' ')) if([...seq.slice(0,3)].every(z=>c.some(v=>v[1]===z)))pairs.push(seq.slice(0,3)+label+seq[3]+'，三字齐备，是否成化仍待察');
 put('合冲刑害与三合三会', (pairs.length?pairs.join('。\n')+'。':'六组柱对未见表列关系，三合、三会也未齐。')+'\n'+(signs.some(k=>k.includes('合'))&&signs.some(k=>k.includes('冲'))?'合与冲并见。可以有固定合作约定，同时又在时间安排上冲突，两种线索不能互相抵销。':'合考察牵连与约定，冲考察两端不同步，刑害用来回看摩擦。三刑中两字只标支对，合也不自动改变原五行。'),'bz','制化');
 const pivotPairs=[[6,2,'食神制杀','用稳定的技能处理突然加重的责任','技能需要时间，若已无余量便不能只靠个人熟练度'],[7,3,'伤官见官','个人判断和正式标准同时需要发声','区分改进规则与越过程序，先找共同的验收条件'],[2,8,'偏印与食神','深入研究和按期产出互争时间','偏印若能补足技术短板，也可能帮助产出，见两星不直接定夺食'],[5,9,'财与印','可交付的收益和学习投入需要分配','把短期结算与资质积累分成两张时间表'],[6,9,'杀印相生','由要求引出学习与制度支持','须真有教材、权限和能指导的人，才能把压力转成经验'],[7,9,'官印相生','职责依赖正式授权与专业储备','只有名义职位、没有配套信息时，承接容易中断']];
 let hits=pivotPairs.filter(([a,b])=>[a,b].every(n=>[...shown,...buried].some(x=>g(x.k)===n)));
 put('十神同见 · 读法与反证',hits.length?'以下按常用组合名称列出候选。见到两种十神只满足第一步，还要判断制化能否成立。\n'+hits.map(([a,b,title,x,y])=>{
   const located=i=>gods[i]+'见于'+join([...shown,...buried].filter(f=>g(f.k)===i).map(place));
   const reveal=[a,b].filter(i=>shown.some(v=>g(v.k)===i));
   const power=reveal.length===2?'两者皆透，先查距离、根气及有无其他干支介入。':reveal.length?'只有'+gods[reveal[0]]+'透干，另一方藏支，须看是否得令、有引动。':'两者都在支内，先作为潜在关系，不能照明透的强度读。';
   return title+' · '+located(a)+'，'+located(b)+'。'+power+x+'。'+y+'。';
 }).join('\n'):'按食神制杀、伤官见官、偏印与食神、正财与正印、七杀与正印、正官与正印六组查验，未见完整配对。回到'+role(primary)+'和'+role(h[2][0])+'各自的位置，先看'+topics[g(primary)][0]+'如何影响'+topics[g(h[2][0])][0]+'。','zp dt2','制化');
 const mainClass=group(primary);
 const method=[
  ['比劫','先辨扶身还是分财','若日主少根，先看是否有同伴支援。日主得令又有根，则须另查食伤能否接力、官杀有无约束。','比劫不直接套普通财官格，先查同气能否流通。'],
  ['食伤','先查日主能否承担泄气','食伤能承接日主的力量，再向财星流通。若日主少根，持续产出也可能先消耗自己。','若印透制食伤，先查是补给所需，还是中断原有输出。'],
  ['财星','先查任财的条件','财可受食伤之生，亦可转生官杀。日主有无足够的根和生源，决定能否承接这一连串要求。','若比劫同透，既可能帮身，也要分辨资源分配上的竞争。'],
  ['官杀','先看印化与食伤制的差别',g(primary)===7?'正官以秩序为先，财能生官，印能承官生身。伤官同见时要另查印、财能否调节。':'七杀重在制化。食神可制杀，印也可承杀而生身。前者节制压力，后者把要求转为支持。','两条路径同时出现时要看先后，不能把制与化相加当成双份优势。'],
  ['印星','先辨生身和过度保护','身少根时印是生源，但有印未必有落脚点。身印皆有力时再查食伤，观察所得是否真正转成表达和技能。','财星能克印。若印为主要生源，见财先查生源是否有根、有官杀通关。若印偏重，财又有调节的可能。']
 ][mainClass];
 const direction=[ [1,3],[2,4],[0,3],[4,1],[2,1] ][mainClass];
 const classNames=['比劫','食伤','财星','官杀','印星'];
 put('取格与扶抑 · '+method[0]+'为何要两面读',m+'月先取'+primary+role(primary)+'为观察点。'+method[1]+'。'+method[2]+'\n'+direction.map(v=>classNames[v]+loc(v)+'。').join('')+method[3]+'\n就这一盘，'+(!roots.length?(source.length?'印有位置，而四支无直接根。可以先保留印的生身作用，再看岁运是否补进根气。':'印与直接根都少，先判断全局是否专向一方，暂不强定喜忌。'):season===0||season===4?'月令与根气都有帮助，可优先检查泄、耗、制的路线是否连贯。':'虽未从月令直接得助，仍有支根。先看该根受何合冲，再议扶抑。')+'这里将格局、扶抑与调候分列，避免直接用单一五行给整盘定性。','zp dt2 zui','制化');
 const life=[
 ['事业与职责',3,1,'标准明确时看谁验收，开放任务则看谁定义问题。','一次返工究竟来自要求变化，还是交付前双方从未对齐标准'],
 ['财务与资源',2,1,'把已有结算、待确认意向和维持成本分开。','最近一次新增任务带来可持续回报，还是只增加了维护时间'],
 ['亲密关系与相处',group(h[2][0]),0,'以日支本气'+role(h[2][0])+'看共同生活，保留双方各自的意愿。','两人谈的是要不要做，还是谁来做、何时做'],
 ['同辈与合作',0,2,'共同做事先谈贡献如何被看见，再谈共享。','把合作人换掉，分配上的摩擦是否仍然存在'],
 ['学习与成长',4,1,'材料、师友、实践和反馈要依次接上。','合上资料后，能否独立完成一个相似但不同的任务'],
 ['家庭与长期安排',group(h[0][0]),group(h[3][0]),'年支'+c[0][1]+'与时支'+c[3][1]+'对读，比较早期惯例与现在愿意长期坚持的生活。','过去习惯照办的安排里，哪些仍能得到今天家人的同意']
 ];
 life.forEach(([title,a,b,n,q])=>{
  const v=visible(a)[0]||hidden(a)[0],a1=['比劫','食伤','财星','官杀','印星'][a];
  put(title,a1+'一线，'+loc(a)+'。'+(a===b?'两处观察同属一类，区别位置比重复计数重要。':'再看'+['比劫','食伤','财星','官杀','印星'][b]+'，'+loc(b)+'。')+'\n'+n+(v?'从'+place(v)+'的'+role(v.k)+'取象，'+topics[g(v.k)][1]+'。也要留意，'+topics[g(v.k)][2]+'。':'原局缺少这类直接标记，不能由此断定生活中也缺一项。')+'\n对照一件近事，'+q+'？','dt2 zp','生活');
 });
 const times=(v,label)=>{const x=match(v),r=topics[g(v[0])];return label+' · '+v+'（'+role(v[0])+'），支本气'+branch(v[1])[0]+role(branch(v[1])[0])+'。'+(x.length?'牵动'+join(x):'与原局未见本表直接关系')+'。'+r[3]+'。'};
 if(cycles)put('九步大运 · 按交运次序',cycles.map((v,i)=>times(v,'第'+(i+1)+'运'+(v===da?'〔选年〕':''))).join('\n'),'bz','岁运');
 const direct=da?touch(da,year):[];
 put(yxName+' · 岁运同看',(da?times(da,'大运'):'选年在所列九步大运外，仅作流年对照。')+'\n'+times(year,'流年')+'\n'+(da?'运与年之间'+(direct.length?'另见'+join(direct):'未见表列合冲刑害')+'。运干先、年干后，'+pairTypes[mod(elem(yx)-elem(da[0]),5)]+'。':'')+'流年以立春为界，起运表按年份选取。交运当年须对照具体交运日，分开前后两段。','bz dt2','岁运');
 const j='立春 惊蛰 清明 立夏 芒种 小暑 立秋 白露 寒露 立冬 大雪 小寒'.split(' ');
 put('十二节月 · 从立春到次年立春', '按五虎遁由'+yx+'年起寅月。下列以交节瞬间换月，末两月可跨公历年。\n'+j.map((k,i)=>{let a=G[(G.indexOf(yx)%5*2+2+i)%10],v=a+Z[(i+2)%12],x=match(v);return k+' · '+v+' '+role(a)+'。'+(x.length?join(x):'原局无表列直接呼应')+'。'+topics[g(a)][0]+'。'}).join('\n'),'bz cal','岁运');
 put('读完这一盘',`先从${c[1]}月的${role(primary)}找一个常见场景，再用日支${c[2][1]}中的${role(h[2][0])}核对自己在熟悉环境里的行为。两处${group(primary)===group(h[2][0])?'同类，适合观察同一习惯在不同地方的代价':'着眼点不同，先分辨职责要求和个人习惯'}。\n本年可试一件事，${topics[g(yx)][3]}。保留一次符合解释、一次不符合解释的经历。命书记录的是传统解释框架，现实选择以实际条件为准。`,'bzh zui','岁运');
 return rows;
}

return bazi;
})();
const ziwei=(()=>{
// 生年结果读取原盘。宫干和流年采用另列的通行十干表，次序为禄权科忌。
const stems='甲乙丙丁戊己庚辛壬癸', branches='子丑寅卯辰巳午未申酉戌亥';
const fly=['廉贞 破军 武曲 太阳','天机 天梁 紫微 太阴','天同 天机 文昌 廉贞','太阴 天同 天机 巨门','贪狼 太阴 右弼 天机','武曲 贪狼 天梁 文曲','太阳 武曲 太阴 天同','巨门 太阳 文曲 文昌','天梁 紫微 左辅 武曲','破军 巨门 太阴 贪狼'].map(l=>l.split(' '));
const stars={
 紫微:['统筹轻重','在众多意见里定方向','把决定都揽到自己身上','定下谁有最后决定权'],
 天机:['规划与变通','提前想出第二条路','方案一多反而推迟选择','确定什么时候停止比较'],
 太阳:['公开表达','把信息和经验向外分享','长期站在前面而无暇恢复','约定哪些事需要公开回应'],
 武曲:['核算与执行','把目标换成可以清点的成果','忽略了难以量化的贡献','列出投入与完成标准'],
 天同:['缓和与安顿','维持让人愿意留下的氛围','为避免不快搁置难题','给没有说开的事约个时间'],
 廉贞:['规则与分寸','识别角色边界和不便明说的要求','把原则争议变成私人好恶','先把不能越过的界线写清'],
 天府:['储备与调度','为后来的人留下可用余量','存下许多却迟迟不肯动用','说明何时可以动用储备'],
 太阴:['积累与照料','留意细微变化并默默准备','无声付出很难被人理解','把隐形的准备工作说出来'],
 贪狼:['探索与联络','把兴趣、关系和新机会连起来','每一项都舍不得放下','给试探设一个收尾条件'],
 巨门:['辨析与发问','找出话语里含混的部分','追问容易被听成否定','先复述对方原意再求证'],
 天相:['协调与校准','在不同立场间建立共同标准','代人收尾却没有相称权限','先弄清谁可以作出承诺'],
 天梁:['保护与原则','用经验替后来者把关','帮助变成替别人决定','区分对方需要建议还是协助'],
 七杀:['决断与取舍','在条件有限时迅速划出优先级','一次决定承担过多不可逆代价','把能试行和难以撤回的选择分开'],
 破军:['拆解与重建','识别旧办法何时失去作用','拆掉旧物后才想起过渡成本','预先保留一套可以恢复的方案']
};
const minor={左辅:'分工支持',右弼:'接应补位',文昌:'书面条理',文曲:'表达与修辞',天魁:'正式引荐',天钺:'非正式提携',禄存:'留存余量',天马:'移动与转换',擎羊:'直接碰撞',陀罗:'反复拖延',火星:'反应突然',铃星:'积压后发',地空:'预期落空',地劫:'临时耗损'};
const n='命宫 兄弟 夫妻 子女 财帛 疾厄 迁移 仆役 官禄 田宅 福德 父母'.split(' ');
const lens=[
 ['主张和选择','遇到意见相反的两个人时，先定自己的原则，再谈如何让外部环境配合','区分自己真正想做的事和别人希望你扮演的角色'],
 ['平辈与协作','同辈间交换帮助时，有人习惯看工时，有人更看重人情','给熟人合作也写一份分工，特别注明临时补位是谁的选择'],
 ['长期关系','共同生活的难点，常藏在工作时间如何进入两个人的日程','把一项共同承诺拆成双方各自能做到的一步，允许彼此修订'],
 ['创作与陪伴','作品、带教和陪伴都有从亲自示范到放手的过程','试一次只提供工具、不代做决定的支持，观察对方是否需要更多空间'],
 ['资源与收支','资源如何得到，和得到后怎样才觉得足够，是两件事','把稳定来源、一次性收入和已经答应的支出分栏，观察哪项最易被漏记'],
 ['作息与负荷','这一宫在这里仅用于观察一天的节奏。制度、家人期待和自己能接受的作息可能不一致','连续几天记录真正可以中断工作的时段。宫星不能作为疾病或健康判断'],
 ['外部环境','在新地方，平常不显眼的习惯更容易被看见','记录在陌生场合最先要问的一件事，和回到熟悉环境后的差别'],
 ['团队与往来','熟人提供的信任，和团队正式授予的权限未必相同','把人情帮助、工作职责与长期交换分开，问清谁能承诺后续'],
 ['职业与责任','职位名称相同，工作里真正占时间的活动可以完全不同','比较最近一周花时最多的事和岗位要求的成果，看责任是否配有权限'],
 ['住处与积累','一个稳定的空间也可能有持续的整理与维护成本','把共用区和个人空间标出来，逐项说清谁使用、谁维护'],
 ['独处与满足','外在拥有多少和内心如何放松常有距离','比较一次花钱换来的方便与一次完全空出的晚上，看什么让自己真正松弛'],
 ['长辈与传承','经验既可能是可借用的支持，也可能成为未经讨论的惯例','挑一条最熟悉的家规或师训，说清今天仍适用的条件']
];
const transforms=[
 ['禄','哪里较容易汇聚关注和资源','资源汇聚也会带来维护成本','哪一份支持可以持续'],
 ['权','谁推动事情、谁掌握决定权','负责和有权决定可能分在两个人手上','承担结果的人拥有多少权限'],
 ['科','经验如何被看见和认可','可见的评价有时遮住幕后工作','怎样留下能被理解的成果'],
 ['忌','什么地方容易反复牵挂','重复核对可能有必要，也可能耽误下一步','哪一项担心已有事实，哪一项还在猜测']
];
const names=a=>a.join('、')||'无十四主星',one=k=>stars[k]?.[0]||minor[k]||k;
const duo={
 '天同太阴':'舒适和细致相遇，常能察觉他人的难处，却未必愿意先说自己的需要。',
 '天机天梁':'先推演再把关，容易同时扮演出主意和否决方案的人。二者宜分两轮进行。',
 '紫微七杀':'定方向与当机立断同处，宜把选择权与事后复盘交给不同的人。',
 '紫微破军':'想掌握全局又想推倒重来。先标出必须保留的支点，再谈改造。',
 '紫微天府':'统筹与储备并见，较容易守住系统，也可能给新尝试留下太小的空间。',
 '武曲贪狼':'一边精算投入，一边想接触新机会。可把试用额度与常规资源分开。',
 '武曲七杀':'把执行和取舍压在一起，容易追求一锤定音。先辨哪些环节值得留出协商。',
 '太阳巨门':'越是公开表达，越要经得起追问。把可核实的材料放在观点之前。',
 '廉贞破军':'规则与重建同场。旧约退出时，谁负责交接尤其重要。',
 '廉贞天相':'原则和协调同时在场，宜先公开标准再处理例外。',
 '天机巨门':'善于沿疑问寻找方案。限定讨论轮次，可以免去反复推翻。',
 '天同天梁':'照顾感受与保护原则并行，需要知道什么时候停止代劳。',
 '太阳太阴':'外在表达和私下准备各有节奏，要为二者都保留时间。',
 '天机太阴':'计划常从细节生出。先验证最关键的假设，避免在枝节中停留。',
 '天同巨门':'希望保持和气又忍不住追问细节，先说清提问的目的会有帮助。',
 '武曲天府':'核算和储备形成呼应，决定动用条件比一味增加存量更重要。',
 '武曲天相':'执行要有标准，也要给协作者留下说明例外的机会。',
 '武曲破军':'一边要算清旧账，一边要改造做法。先确定哪些成果还能沿用。',
 '廉贞七杀':'立界与决断都快，须给被影响的人留下澄清机会。',
 '廉贞贪狼':'人情往来与规则交织，把私交和正式承诺分别说明。',
 '廉贞天府':'守边界也守存量，要让需要资源的人知道申请条件。',
 '紫微贪狼':'兴趣选择很多，需要有人说明全局当前最重要的事。',
 '紫微天相':'主导与协调共处。听取多方意见后要说清最终由谁决定。',
 '太阳天梁':'把关工作容易走到台前，先区分解释责任与代人承担。'
};
const evidence=(k)=>k.includes('化')?k.slice(0,2):k;
const safeName=x=>typeof x==='string'&&/^[\p{Script=Han}A-Za-z0-9·（）()、 /＋+：，.-]{1,80}$/u.test(x);
const validPal=x=>Array.isArray(x)&&x.length===4&&Array.isArray(x[1])&&x[1].length<=2&&x[1].every(k=>Object.hasOwn(stars,k))&&Array.isArray(x[2])&&x[2].length<=4&&x[2].every(k=>typeof k==='string'&&/^[\u4e00-\u9fff]{2}化[禄权科忌]$/.test(k))&&typeof x[3]==='boolean';
function ziwei({palaces:p,flow=[],patterns=[],extras,period,yearStem}){
 if(!Array.isArray(p)||p.length!==12||!p.every((x,i)=>validPal(x)&&x[0]===n[i])||!Array.isArray(flow)||![0,3].includes(flow.length)||!flow.every(v=>n.includes(v)))throw Error('chart');
 if(extras&&(!Array.isArray(extras)||extras.length!==12||extras.some(a=>!Array.isArray(a)||a.length!==4||typeof a[0]!=='string'||a[0].length!==2||!stems.includes(a[0][0])||!branches.includes(a[0][1])||!Array.isArray(a[1])||a[1].some(x=>typeof x!=='string'||!/^[庙旺得利平不陷]?$/.test(x))||!Array.isArray(a[2])||a[2].some(k=>!Object.hasOwn(minor,k))||!Array.isArray(a[3])||a[3].some(j=>!Number.isInteger(j)||j<0||j>140))))throw Error('stars');
 if(period&&(!Array.isArray(period)||period.length!==5||!period.slice(0,3).every(Number.isInteger)||!n.includes(period[3])||!['大限','童限'].includes(period[4])))throw Error('period');
 const lines=[],push=(title,value,ref='zw',group='十二宫')=>lines.push([title,value,ref,group]);
 const major=i=>p[i][1],mut=i=>p[i][2],extra=i=>extras?.[i]?.[2]||[],starAt=k=>p.findIndex((v,i)=>v[1].includes(k)||extra(i).includes(k)||mut(i).some(x=>evidence(x)===k));
 const opp=i=>(i+6)%12,read=i=>major(i).length?major(i):major(opp(i)),body=p.findIndex(q=>q[3]);
 const core=i=>read(i)[0],theme=i=>read(i).map(one).join('、')||'结合会照诸宫',summary=i=>n[i]+(major(i).length?'坐':'借'+n[opp(i)])+names(read(i));
 const tri=i=>[(i+4)%12,(i+8)%12],brief=i=>summary(i)+'，主读'+theme(i);
 const probe=i=>stars[core(i)]?.[3]||lens[i][2];
 const flyAt=stem=>(fly[stems.indexOf(stem)]||[]).map((k,j)=>({k,x:transforms[j][0],at:starAt(k),z:j})).filter(x=>x.at>=0);
 const route=stem=>flyAt(stem).map(v=>v.k+'化'+v.x+'入'+n[v.at]).join('，');
 const home=i=>extras?flyAt(extras[i][0][0]):[];
 const birth=p.flatMap((q,i)=>q[2].map(k=>({i,k})));
 const inPlace=birth.map(x=>x.k+'在'+n[x.i]).join('，');
 const [main,second]=read(0);
 const combo=duo[main+second]||duo[second+main];
 const traced=home(0).filter(v=>v.at===body||v.at===0);
 const echo=traced.length?'命宫飞化中，'+traced.map(t=>t.k+'化'+t.x+(t.at===0?'回到命宫':'入身宫所在的'+n[t.at])).join('，')+'。这一层把选择与具体行动连在一起，可以检查最近的一次决定，是谁提出、谁执行、又是谁承担代价。':'';
 push('命身合看 · '+names(read(0))+(major(0).length?'坐命':'为借星'),brief(0)+'。'+(body===0?'身命同宫，先比较自我认识和实际选择是否一致。':body>0?'身宫落在'+n[body]+'，把行动落点放到'+lens[body][0]+'。'+brief(body)+'。':'本盘未附身宫标记。')+'\n'+(core(0)?'命宫一线倾向'+stars[core(0)][1]+'。':'')+(combo||'')+(body>=0?'落到日常，可以先'+probe(body)+'。':'')+(echo?'\n'+echo:'')+'\n'+(inPlace?'四化分布为'+inPlace+'。':'原盘未附四化。')+'先读本宫和对宫，再分别查看两处三合。空宫借星只作参照。','zw yun','提要');
 const pat=Array.isArray(patterns)?patterns.filter(safeName).slice(0,12):[];
 const patterns4=[0,4,8,6].map(brief);
 const overlap=birth.map(v=>v.i).filter((k,i,a)=>a.indexOf(k)!==i);
 push('命、财、官、迁之间的联系',patterns4.join('。\n')+'。\n《紫微斗数全书》卷三说“三看迁移财帛官禄三方星辰刑冲克破”。把'+theme(0)+'放到职业场景，会遇到'+theme(8)+'的要求。可用资源由'+theme(4)+'这一面切入，到外部环境再检验'+theme(6)+'。'+(pat.length?'\n原盘标出'+pat.join('、')+'。格局是对组合的简称，成格条件与破格提示见盘面。若多项共用一星，只取一次依据。':'本次不以额外格名作判断。'),'zw ren','提要');
 push('生年四化 · 固定的四个落点', (yearStem&&stems.includes(yearStem)&&yearStem.length===1?'生年干为'+yearStem+'。':'')+'生年四化以本命盘为准，换流月不会把它们移走。\n'+transforms.map(([x,y,z,q])=>{let c=birth.find(v=>v.k.endsWith(x));return c?c.k+'在'+n[c.i]+'。把'+one(evidence(c.k))+'放到'+lens[c.i][0]+'中，看'+y+'。'+z+'。可追问，'+q+'？':'原盘未标化'+x+'。'}).join('\n')+'\n'+(overlap.length?[...new Set(overlap)].map(i=>n[i]+'同见'+mut(i).join('与')).join('，')+'。同一领域有不同着眼点，不能正负相抵。':'不同宫位分别承接四个角度，不能合计为吉凶分。'),'yun zw xu','四化');
 if(extras){
 const self=p.flatMap((v,i)=>home(i).filter(x=>x.at===i).map(x=>n[i]+extras[i][0][0]+'干引'+x.k+'自化'+x.x));
 push('宫干飞化 · 起点和终点', '以命宫'+extras[0][0]+'的'+extras[0][0][0]+'干作起点，'+route(extras[0][0][0])+'。从起点看你在哪个议题上发问，从落宫看哪类条件可能参与。\n'+(self.length?'十二宫自化见'+self.join('、')+'。引发点与落点同在一宫，可先核对该领域自身的安排。':'十二宫按本表未遇同宫自化。')+'\n这里采用十干表推飞入、本宫自化。钦天四化另有不同传承，本页没有推演来因宫、向心离心全套法则。蔡明宏书目可用于查找相关术语，具体个盘解释由本站编写。','yun zwforum cai','四化');
 }

 p.forEach(([name,a,m,b],i)=>{
   const j=opp(i),[f,g]=tri(i),[s,u]=read(i),[heading,note,task]=lens[i];
   const pos=extras?.[i]?.[0]||'',styled=k=>major(k).map((v,l)=>v+(extras?.[k]?.[1][l]?'（'+extras[k][1][l]+'）':'')).join('、');
   const flavor=duo[s+u]||duo[u+s]||(s?'可发挥的一面是'+stars[s][1]+'，要留意的另一面是'+stars[s][2]+'。':'需看会照。');
   const lights=extras?.[a.length?i:j]?.[1]||[];
   const balance=lights.some(q=>['陷','不'].includes(q))?'星曜亮度含“不”或“陷”，先看条件受限时会怎样。':lights.some(q=>['庙','旺'].includes(q))?'庙旺提示传统上较易显露的面向。':'';
   const focus=home(i),target=focus.find(t=>t.x==='忌');
   const returnFlow=focus.filter(t=>t.at!==i&&home(t.at).some(h=>h.at===i)).map(t=>{
     const back=home(t.at).filter(u=>u.at===i).map(v=>v.k+'化'+v.x).join('、');
     return t.k+'化'+t.x+'至'+n[t.at]+'，该宫又以'+back+'回到此宫';
   });
   const aid=extra(i).map(k=>k+'看'+minor[k]).join('，');
   let paragraph=[
    (pos?'宫位'+pos+'。':'')+(b?'身宫在此，留意实际行为。':'')+(a.length?'本宫坐'+styled(i)+'。':'本宫没有十四主星，以对宫'+n[j]+'的'+(styled(j)||'会照')+'为参照，借星不搬移四化。')+balance+flavor,
    '三合一侧是'+n[f]+'的'+theme(f)+'，另一侧是'+n[g]+'的'+theme(g)+'。'+(a.length?'对宫'+n[j]+(major(j).length?'坐'+names(major(j)):'为空，回参此宫')+'，对应'+lens[j][0]+'。':'')+note+'。',
    (aid?'辅煞同看，'+aid+'。':'')+(m.length?'生年'+m.join('、')+(m.length>1?'同落本宫。':'落本宫。'):mut(j).length?'对宫见'+mut(j).join('、')+'，影响从对面议题观察。':''),
    focus.length?'本宫'+pos[0]+'干引'+focus.map(t=>t.k+'化'+t.x+(t.at===i?'（自化）':'入'+n[t.at])).join('、')+'。'+(target?'其中忌的落点提示回查'+lens[target.at][0]+'中的反复投入。':''):'',
    returnFlow.length?'两宫互见飞化，'+returnFlow[0]+'。可把这里的安排与'+lens[focus.find(t=>t.at!==i&&home(t.at).some(h=>h.at===i)).at][0]+'放在同一件事里核对。相互联系不等于因果。':'',
    '落到'+heading+'，'+task+'。'+(s?'可从“'+stars[s][3]+'”开始。':'')
   ];
   push(name+' · '+heading,paragraph.filter(Boolean).join('\n'),'zw yun');
 });
 const axes=[
 ['择业 · 职责能否长期承担',8,4,'把岗位任务分为真正需要的技能、反复协商的关系和额外消耗的时间。','用一周实际工时检验岗位说明，尤其看那些没有署名的协调工作。'],
 ['资源 · 收入与满足感',4,10,'《紫微斗数全书》卷三有“以福德宫对财帛宫也”。两个宫位相对，适合对照可动用的资源与内心对安全感的期待。','比较一笔主动选择的开支和一笔惯性开支，记下哪项确实改善了日常。'],
 ['关系 · 共同生活与工作',2,8,'共同时间被工作挤占时，先查日程，再讨论对方的态度。','把“多陪我”换成能兑现的时间段，给突发工作约定替代安排。'],
 ['家庭 · 安定与成长',9,3,'住处能否容纳新作品、新成员或新的独处需求，是这一组的交点。','先做一处可撤回的空间调整，听听共同使用者怎样评价。'],
 ['社交 · 熟人和团队',1,7,'人情网络与制度分工重叠时，判断哪个关系在先。','请合作者复述一次自己理解的任务，核对遗漏与重复。'],
 ['作息 · 期待与恢复',5,11,'家中惯例、单位作息和自己的需要可能不同。','只记录影响休息的任务与时段，不用盘面推断病因。']
 ];
 for(const [t,i,j,x,y] of axes){
  const influences=birth.filter(q=>[i,j].includes(q.i)).map(q=>q.k+'在'+n[q.i]);
  const incoming=home(i).filter(v=>v.at===j);
  push(t,brief(i)+'。'+brief(j)+'。'+(influences.length?influences.join('，')+'。':'')+(incoming.length?'前一宫飞'+incoming.map(v=>v.x).join('、')+'至后一宫，两者也有宫干联系。':'')+'\n'+x+'从'+n[i]+'可先'+probe(i)+'，再由'+n[j]+'核对是否需要'+probe(j)+'。'+y,'zw xu','专题')
 }
 if(flow.length===3){
   const [a,b,c]=flow.map(x=>n.indexOf(x)),age=extras?.[a]?.[3],label=period?.[4]||'大限';
   push('长短期 · '+flow.join(' / '),(period?period[0]+'年，虚岁'+period[2]+'，农历'+period[1]+'月。小限叠'+period[3]+'。':'')+'\n'+label+(age?.length&&label==='大限'?'（虚岁'+age.join('–')+'）':'')+'叠'+brief(a)+'。这一阶段先放在'+lens[a][0]+'里看。\n流年叠'+brief(b)+'，可按一年的跨度'+probe(b)+'。\n流月叠'+brief(c)+'。当月若要试一件事，可以'+lens[c][2]+'。\n'+(new Set(flow).size<3?'同宫重叠意味着问题可跨时间层观察，不能把同一宫算成双倍效力。':'三层落宫不同。长期安排是背景，当年的任务和当月可试的行动各自记录。'),'ren zw','行限');
   if(period&&extras){
    const stem=stems[((period[0]-4)%10+10)%10];
    const dual=flyAt(stem).flatMap(a=>mut(a.at).filter(k=>evidence(k)===a.k).map(h=>n[a.at]+a.k+'生年化'+h.at(-1)+'、流年化'+a.x));
    push('流年四化与本命交会',period[0]+'年取'+stem+'干，'+route(stem)+'。按本命宫名标出流年引动，仍以本命星位为底图。\n'+(dual.length?'同星两层相遇，'+dual.join('，')+'。同化重在持续，不同化可对照原有习惯与当年角色。':'两层无同星化曜，先分辨本来就在意的事与当年才出现的议题。')+'\n'+(label==='大限'?'大限所在宫为'+extras[a][0]+'，以该宫干作飞化比较，'+route(extras[a][0][0])+'。':'童限没有按整步大限叠加宫干。'),'yun zwforum','行限');
    // 原盘按地支顺推月份，本命十二宫数组按地支逆序。以选中的月宫为锚点反推正月。
    const months=Array.from({length:12},(_,j)=>{
      const month=j+1,k=(c+period[1]-month+12)%12;
      const markers=[k===a?label:'',k===b?'流年命宫':'',n[k]===period[3]?'小限':''].filter(Boolean);
      const h=flyAt(stem).filter(v=>v.at===k).map(v=>v.k+'化'+v.x);
      return month+'月'+(month===period[1]?'〔所选〕':'')+' · '+n[k]+'，'+(markers.length?'与'+markers.join('、')+'同宫，':'')+(h.length?'见流年'+h.join('、')+'，':'')+'看'+lens[k][0]+'。'+lens[k][2]+'。';
    });
    push(period[0]+'年 · 十二个农历月逐月对照','按上方斗君法顺推，正月起于本命'+n[(c+period[1]-1+12)%12]+'。闰月沿用同月序。每月列流月命宫与本命十二宫的对应，化曜只标流年层，避免把流年四化误称月干四化。\n'+months.join('\n'),'ren zw yun','行限');
   }
 }else push('行限适用范围','本次选年没有可用的行限组合，保留本命分析。可改选虚岁 1 至 120 岁内的年份，查看流年与流月。','ren','行限');
 return lines;
}

return ziwei;
})();
const palm=(()=>{
// 只接收手动分区标签，不作生物识别、诊断或个人特质推断。
const lines=[
 ['生命线','从食指与拇指之间向掌根追踪，贴着拇指球外缘画一条弧。','先看起点，再看弧线包住的拇指球，最后看靠近腕纹的末端。','日常活动与留给自己的余地',[
 ['弧度较大','中段向掌心展开，与拇指根围出的区域较宽。','张开拇指会拉宽弧线。比较两张照片时，保持虎口角度一致。','弧外是否另有一条短而平行的线？有的话单独描出。'],
 ['贴近拇指','中段较顺着拇指球外缘走，弧内留白较窄。','拇指内收、手掌向镜头一侧卷起都会收窄这个区域。','把弧线最靠近拇指的位置标在掌长的上、中、下哪一段。'],
 ['分段可见','能跟踪到两段或更多线段，暂时看不出是否连续。','反光常让整片细纹同时消失。先看间隙内其他细线是否也中断。','观察两段是否错开后并行，或方向吻合而中间太浅。不要自行补线。']
 ]],
 ['智慧线','从掌心靠虎口的一侧横向追到小指侧，位置通常在两条横向主线中较低的一条。','起点与弧线的距离、中段坡度、末端朝向分开记录。','做决定前如何组织材料',[
 ['大致平直','主段和四指根部连线方向接近，末端的一点弯曲另计。','把手腕摆正，用掌根横纹复核，不以照片边框作水平线。','起点与生命线同起、相贴还是留缝？平直本身回答不了这个问题。'],
 ['向下弯曲','走向小指一侧时逐渐接近掌根，旧图常用月丘指示终点区域。','手掌从食指侧向小指侧倾斜，也会让整条纹路看似向下。','是整段缓降，还是末端短支突然折向掌根？两种情况应分开。'],
 ['起点分开','虎口附近的横线与弧线各有清晰可辨的起点。','两线之间可能有极浅的连接丝。换一个光照角度，看连接是否一直存在。','此项只描述起点，主段的平直或下弯仍需另看。']
 ]],
 ['感情线','从小指根下方横向往食指方向追，先把指根关节处的折痕排除。','以小指下方为起端，食指侧为末端。其他掌相图有反向编号，先对齐方向。','表达感受和理解回应',[
 ['末端上扬','食指侧的末段向指根抬起，横向主干与翘起部分须分开看。','上扬的可能只是一根小支，先找最清楚、延续最远的一条。','末端对应食指、中指或两指间？可从指缝向下作一条参考线。'],
 ['近似平直','大部分线段沿指根下方横行，末端没有明显折返。','相邻的指根皱褶看起来也会平直，需要从小指侧连续追踪。','把末端落点和中段间距各记一次，不用一个“平”字概括。'],
 ['末端分叉','食指侧可见两条方向不同的延伸。','细线穿过主线会造成假分叉。真正分支应能追到共同的分离点。','记录支线长短与朝向，区分相交的十字和同源的两支。']
 ]]
];
const mounds=[
 ['木星丘','食指根下','感情线的食指侧末端','向上延伸的支线'],
 ['土星丘','中指根下','指根下横纹的中段','垂直经过掌心的纹路'],
 ['太阳丘','无名指根下','从掌心向无名指延伸的细线','指根关节的褶皱'],
 ['水星丘','小指根下','感情线靠掌缘的一端','掌缘的短横线'],
 ['金星丘','拇指球','生命线所包围的区域','拇指屈伸形成的浅褶'],
 ['月丘','小指侧近腕的掌缘','智慧线下弯方向','靠腕处斜向细纹'],
 ['第一火星丘','虎口下、金星丘上方','生命线和智慧线起点','拇指外展造成的凹陷'],
 ['第二火星丘','小指一侧、水星丘与月丘之间','两条横向主线靠掌缘的区间','掌侧投影'],
 ['火星平原','掌心中央','横线、竖线的交会','纹线交叉处的深色阴影']
];
const tests=[
 ['起点关系','两线起初贴合，后分开','两线起初留有间隔','先交会后各自延伸'],
 ['两横线的间隔','向食指侧渐宽','中段大致平行','中段明显靠近'],
 ['掌心竖纹','由掌根向中指侧延伸','从掌心中段才看得清','只见分散的短段']
];
function palm({vals,details=[0,0,0],side=0}){
 const ok=a=>Array.isArray(a)&&a.length===3&&a.every(v=>Number.isInteger(v)&&v>=0&&v<=3);
 if(!ok(vals)||!ok(details)||![0,1].includes(side))throw Error('palm');
 const out=[],add=(t,s,ref='shape ch',group='逐线')=>out.push([t,s,ref,group]);
 const how=['保持虎口放松，沿弧内的拇指球辨认边界','在掌心中段先找最连续的横纹，从中间向两端回溯','从小指侧第一条明显掌纹向食指侧追，避开指根褶皱'];
 let num=vals.filter(i=>i<3).length;
 add((side?'左手':'右手')+' · 本次能确认的形态', (num?vals.map((v,i)=>lines[i][0]+'为'+(lines[i][4][v]?.[0]||'待辨')).join('，')+'。':'三条主线目前都未辨清。这份报告仅列定位与复核方法，不能形成个人纹线组合。')+'\n另有'+details.filter(Boolean).length+'项补充观察。以拇指侧为内，小指侧为外，手腕方向为下。左右手读法随实际方向镜像，不作先天、后天的固定分配。\n这里只依据你的手动选择。线名沿用旧图，照片上的边缘强度没有被换算成性格、健康或关系结论。','shape ch','提要');
 vals.forEach((v,i)=>{
  const [name,start,route,theme,opts]=lines[i],x=opts[v];
  add(name+' · '+(x?.[0]||'待辨'),start+route+'\n'+(x?x[1]+x[2]+'\n复核时，'+x[3]:'本次略过这条线的形态解释。'+how[i]+'。若不同照片不一致，仍留作待辨。')+'\n在旧图的象征阅读里，可以借这条线谈“'+theme+'”。这种联想不能用来测量个人能力或经历。');
 });
 const checkMap=[
  ['画出弧线最远离拇指的一点，比较放松前后的位置。','手掌平放后再看包围范围，有没有因虎口内收而变窄。','用两个端点夹住不清楚的地方，先查暗处细线能否连上。'],
  ['定出中段的水平参照，再量尾端偏开的程度。','标出第一次明显转向的位置。靠近掌根时再找月丘边缘。','在虎口一侧找两个起点，避开上方食指根的细短纹。'],
  ['顺着上横纹追到末端，标出终点在指缝的哪一侧。','沿上横纹分成三段，分别比较它与指根的距离。','把两条支线各倒追一遍，确认是否汇在同一点。']
 ];
 const picks=vals.map((v,i)=>v<3?lines[i][0]+' · '+checkMap[i][v]:'').filter(Boolean);
 const mix=vals[0]===2||vals[2]===2?'本次涉及分段或分叉。先排除手掌投影，再辨别支线有没有与另一条横纹相交。':vals[1]===2?'这里有起点分开的记录。用同一张图分别标出两条线的起点，比拿两张姿势不同的照片更容易分辨。':vals[1]===1?'智慧线向下延伸时，容易把它与掌根细纹看成同一条。先从横向中段往两边追，再读上下间距。':'先检查三条主线是否被交叉的细纹带偏，再逐一标出起点、方向和终点。';
 add('三线合读 · 这次先复核哪里',num>=2?mix+'\n'+picks.join('\n')+'\n'+(details[1]===3?'你还记录了中段明显靠近。给两条线各定一个清晰锚点，遇到交界处沿原方向继续，避免走到另一条线上。':'把三线放在一张草图上，交会处用实点，方向相近但不相接的地方留出空白。'):('目前能辨认'+num+'条主线，暂不推断它们的相对位置。'+picks.join('')+'\n下次先辨上、下两条横纹，再辨虎口弧线。看不清的地方仍可以留空。'),'ch shape','逐线');
 const combos=[
  ['虎口 · 两线如何起步',0,1,'查两线的起点，而后看它们各自的去向。',['把最后一个重叠点和第一个完全分开的点标出来，二者之间可记为过渡段。','记录空隙是否在掌心放松时仍可见。起点分离无法说明一个人独不独立。','看交叉后能否辨认各自的连续走向，短横切线容易被当成共用一段。']],
  ['掌心 · 上下横线间距',1,2,'以中指轴为中线，各取向左右延伸的一小段。',['若上横纹末端扬起或下横纹局部下降，都可造成间距增加。固定一条再看另一条。','分别量中指与无名指下方的间隔，近似相等才可把这一小段记为平行。','从两端向中间追。交叉、贴近与合成一条的记录方式各不相同。']],
  ['纵横 · 穿过还是停住',0,2,'旧图的命运线常指朝中指延伸的竖纹。这里仅借用方向名。',['在两处横纹交会点上、下各找一小段，观察是否沿同一直线继续。','把最下一个可辨点记为起点，不能据此倒推出某个年龄。','先标记每一段的端点，再判断中间有无方向连续的浅纹。']]
 ];
 combos.forEach(([t,i,j,z,methods],k)=>{
  const q=details[k],seen=[i,j].filter(v=>vals[v]<3).map(v=>lines[v][0]+lines[v][4][vals[v]][0]);
  add(t,(seen.length?'本次记录了'+seen.join('与')+'。':'相邻主线尚待辨认。')+z+'\n'+(q?'补充所选为“'+tests[k][q]+'”。'+methods[q-1]:'尚未记录'+tests[k][0]+'，可回到“修改资料”补选。可区分'+tests[k].slice(1).join('、')+'。')+(k===0&&vals[1]===2&&q&&q!==2?'\n两项关于起点的记录不一致。核对是否选中了另一条弧线，暂不合并解读。':''),'ch','交会');
 });
 for(let i=0;i<3;i++)add(['指根 · 从食指到无名指','掌缘 · 内外侧分区','掌心 · 三个火星区'][i],mounds.slice(i*3,i*3+3).map(([a,b,c,d])=>a+'在'+b+'。用'+c+'定位，注意排除'+d+'。').join('\n')+(i===2?'\n旧图有的把中央称为平原。本站把中央和两侧合列为九个观察区，不以纹理深浅推断掌丘高低。':''),'ch','九区');
 add('两次观察如何相互校对','在相同距离下拍两次，第二次只改变光线方向。每条主线各选一个起点、一个转折和一个末端。两次均能看清的用实线记录，只有一次出现的用虚线。\n优先复看'+(num===3?lines[vals.indexOf(2)>=0?vals.indexOf(2):1][0]+'。'+how[vals.indexOf(2)>=0?vals.indexOf(2):1]:vals.map((v,i)=>v===3?lines[i][0]:'').filter(Boolean).join('、')+'。保留空白也比按图册补齐可靠')+'。\n《古今图书集成》相手条目和 Cheiro 的图册按各自传统命名。同一区域可以有不同名称，先对位置，再比说法。','shape ch','复核');
 return out;
}

return palm;
})();




async function digest(x){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(x)))).map(x=>x.toString(16).padStart(2,'0')).join('')}
async function verifyReport({id,code,payload},env,issued){
 const funcs={ziwei,bazi,palm};if(typeof id!=='string'||!Object.hasOwn(funcs,id)||typeof code!=='string'||code.length>90||!code.trim())return [400,{error:'请核对板块和授权码。'}];
 const list=Object.entries(env).filter(([k,v])=>k.startsWith('HT_'+id.toUpperCase()+'_')&&typeof v==='string').flatMap(([,v])=>v.split(','));
 const sha=await digest(code.replace(/\s+/g,'').toUpperCase());
 if(!list.includes(sha)&&!issued?.(id,sha))return [403,{error:'授权码无效或不属于此板块。'}];
 try{return [200,{edition:2,sections:funcs[id](payload)}]}catch{return [400,{error:'盘面信息不完整，请重新排盘。'}]}
}


// 海棠相术馆 Workers 后端：授权验证 + 手工核款订单（D1）
// 前端 haitangai.localhost.cc 跨域调用，CORS 只放行该域名。


const ORIGIN = 'https://haitangai.localhost.cc';
const TOOLS = { ziwei: '紫微斗数', bazi: '子平八字', palm: '手相图解' };
const counters = new Map();
function exceeded(key, max) {
  const t = Date.now(), v = counters.get(key);
  if (!v || v.until < t) { if (counters.size > 5000) counters.delete(counters.keys().next().value); counters.set(key, { until: t + 60000, hits: 1 }); return false; }
  return ++v.hits > max;
}
const hex = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
function json(status, v, origin) {
  const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  if (origin === ORIGIN) { h['Access-Control-Allow-Origin'] = ORIGIN; h['Vary'] = 'Origin'; }
  return new Response(JSON.stringify(v), { status, headers: h });
}
const bad = (s, e, o) => json(s, { error: e }, o);
function err(msg, status = 400) { return Object.assign(new Error(msg), { status }); }
async function sameHash(a, b) { // a 明文, b 已存 sha256
  if (typeof a !== 'string') return false;
  return (await digest(a)) === b;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), p = url.pathname, origin = req.headers.get('origin') || '';
    if (req.method === 'OPTIONS') {
      if (origin !== ORIGIN) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' } });
    }
    if (p === '/healthz') return json(200, { ok: true }, origin);
    if (!p.startsWith('/api/')) return bad(404, '没有找到这个页面。', origin);
    if (req.method !== 'POST') return bad(405, '请使用 POST', origin);
    if (origin && origin !== ORIGIN) return bad(403, '不允许跨域请求', origin);
    if (!/^application\/json\b/i.test(req.headers.get('content-type') || '')) return bad(415, '需要 JSON 数据', origin);
    const ip = req.headers.get('cf-connecting-ip') || 'unknown';
    if (exceeded(ip + p, p === '/api/order' ? 10 : p === '/api/admin' ? 30 : p === '/api/report' ? 60 : 90)) return bad(429, '请求过于频繁，请稍后再试。', origin);
    let b;
    try {
      const raw = await req.text();
      if (raw.length > 8192) throw Error();
      b = JSON.parse(raw);
      if (!b || typeof b !== 'object' || Array.isArray(b)) throw Error();
    } catch { return bad(400, '请求格式或大小不正确。', origin); }

    const db = env.DB;
    const issued = async (id, sha) => {
      if (!db) return false;
      const r = await db.prepare('SELECT 1 AS x FROM orders WHERE product=? AND digest=? AND revoked=0 AND paid=1').bind(id, sha).first();
      return !!r;
    };

    try {
      if (p === '/api/report') {
        const k = ip + '/failed', entry = counters.get(k);
        if (entry?.until > Date.now() && entry.hits >= 12) return bad(429, '尝试次数过多，请一分钟后再试。', origin);
        // 预置授权码哈希存 secret HT_KEYS_JSON（ziwei/bazi/palm 数组），不进代码仓库
        let keys = {};
        try { keys = JSON.parse(env.HT_KEYS_JSON || '{}'); } catch {}
        const envKeys = {};
        for (const [id, hashes] of Object.entries(keys)) if (Array.isArray(hashes)) envKeys['HT_' + id.toUpperCase() + '_LOCAL'] = hashes.join(',');
        // verifyReport 的 issued 是同步回调，先查 D1 再传结果
        let issuedHit = false;
        if (typeof b.code === 'string' && b.code.trim() && Object.hasOwn(TOOLS, b.id)) {
          issuedHit = await issued(b.id, await digest(b.code.replace(/\s+/g,'').toUpperCase()));
        }
        const [status, body] = await verifyReport(b, envKeys, () => issuedHit);
        if (status === 403) exceeded(k, 12);
        return json(status, body, origin);
      }
      if (p === '/api/shop') return json(200, { enabled: !!db }, origin);
      if (!db) return bad(503, '当前未开放下单。', origin);

      const route = p.slice(5);
      if (route === 'order') {
        if (typeof b.id !== 'string' || !Object.hasOwn(TOOLS, b.id)) throw err('没有此商品');
        const num = 'HT' + hex(8), token = hex(24);
        await db.prepare('INSERT INTO orders(num,token,product,kind,created) VALUES(?,?,?,?,?)')
          .bind(num, await digest(token), b.id, 'manual', Date.now()).run();
        return json(200, { order: num, token, mode: 'manual', qr: '/assets/pay.png', mail: false, sms: false }, origin);
      }
      if (route === 'admin') {
        if (!env.OWNER_SECRET || !(await sameHash(b.secret, await digest(env.OWNER_SECRET)))) throw err('管理密钥无效', 403);
        if (b.action !== 'list') {
          const r = await db.prepare('SELECT * FROM orders WHERE num=?').bind(String(b.order)).first();
          if (!r) throw err('订单无效');
          if (b.action === 'approve') {
            if (r.revoked || !r.contact || !r.receipt) throw err('无法核销该订单');
            try {
              const res = await db.prepare('UPDATE orders SET paid=1 WHERE num=? AND paid=0').bind(r.num).run();
              if (!res.meta.changes) throw err('交易单号已核销，不能重复发码', 409);
            } catch (e) { if (e.status) throw e; throw err('交易单号已核销，不能重复发码', 409); }
            const code = 'HT-' + ({ ziwei: 'ZW', palm: 'SX', bazi: 'BZ' })[r.product] + '-' + hex(10);
            await db.prepare("UPDATE orders SET code=?, digest=?, delivery='manual' WHERE num=? AND paid=1 AND revoked=0 AND code IS NULL")
              .bind(code, await digest(code), r.num).run();
          } else if (b.action === 'revoke') {
            await db.prepare('UPDATE orders SET revoked=1 WHERE num=? AND paid=1').bind(r.num).run();
          } else if (b.action === 'forget') {
            await db.prepare('UPDATE orders SET contact=NULL WHERE num=? AND paid=1 AND code IS NOT NULL').bind(r.num).run();
          } else if (b.action === 'retry') {
            // 无自动推送渠道，码在订单页可取，无需重试
          } else throw err('请求无效');
        }
        const { results } = await db.prepare('SELECT * FROM orders WHERE registered>0 OR paid=1 ORDER BY paid,created DESC LIMIT 300').all();
        const orders = results.map(r => ({
          order: r.num,
          date: new Date(r.created + 28800000).toISOString().slice(0, 16).replace('T', ' '),
          title: TOOLS[r.product], contact: r.contact, receipt: r.receipt,
          code: r.revoked ? null : r.code,
          status: r.revoked ? '已撤销' : !r.paid ? '待登记' : !r.registered ? '已付款，等待收件信息' : '已自动发码',
          action: r.revoked ? null : !r.paid ? 'approve' : null,
        }));
        return json(200, { orders }, origin);
      }
      if (!['status', 'register'].includes(route)) throw err('服务不存在', 404);
      const num = String(b.order);
      const r = await db.prepare('SELECT * FROM orders WHERE num=?').bind(num).first();
      if (!r || !(await sameHash(String(b.token), r.token))) throw err('订单失效，请重新打开。', 404);
      if (r.revoked) throw err('授权已撤销，请联系馆主。', 403);
      if (!r.paid && !r.registered && Date.now() - r.created >= 86400000) throw err('订单已失效，如已付款请联系馆主。', 410);
      if (route === 'register') {
        const contact = String(b.contact || '').trim().replace(/\s+/g,'');
        if (contact.length > 160 || !(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,63}$/i.test(contact) || /^1[3-9]\d{9}$/.test(contact))) throw err('请输入有效邮箱或中国大陆手机号');
        const receipt = String(b.receipt || '').replace(/[\s-]/g,'');
        if (!/^\d{16,40}$/.test(receipt)) throw err('交易单号格式不对：请填写微信支付账单里16位以上纯数字交易单号，不要填订单号或金额。');
        if (r.code && r.receipt && r.receipt !== receipt) throw err('本订单已发码，交易单号与首次登记不一致；请用首次交易单号取码，勿重复付款。', 409);
        if (r.registered && r.contact !== contact) throw err('订单已登记，修改请联系馆主。', 409);
        if (!r.code) {
          const dup = await db.prepare('SELECT num FROM orders WHERE receipt=? AND paid=1 AND num<>?').bind(receipt, num).first();
          if (dup) throw err('该交易单号已使用，不能重复领取授权码。', 409);
          const code = 'HT-' + ({ ziwei: 'ZW', palm: 'SX', bazi: 'BZ' })[r.product] + '-' + hex(10);
          try {
            await db.prepare("UPDATE orders SET contact=?,receipt=?,registered=?,paid=1,code=?,digest=?,delivery='auto' WHERE num=? AND code IS NULL")
              .bind(contact, receipt, r.registered || Date.now(), code, await digest(code), num).run();
          } catch (e) { throw err('该交易单号已使用，不能重复领取授权码。', 409); }
        }
      }
      const a = await db.prepare('SELECT * FROM orders WHERE num=?').bind(num).first();
      return json(200, { paid: !!a.paid, registered: !!a.registered, code: a.revoked ? null : a.code, delivery: a.delivery, push: false }, origin);
    } catch (e) {
      return bad(e.status || 503, e.status ? e.message : '处理暂未完成，请保留订单号并稍后再试。', origin);
    }
  },
  // 每日清理：30天前联系方式清除、未付订单删除（免费 cron）
  async scheduled(event, env) {
    if (!env.DB) return;
    const cutoff = Date.now() - 30 * 86400000;
    await env.DB.batch([
      env.DB.prepare('UPDATE orders SET contact=NULL WHERE contact IS NOT NULL AND registered<? AND registered>0').bind(cutoff),
      env.DB.prepare('DELETE FROM orders WHERE paid=0 AND created<?').bind(cutoff),
    ]);
  },
};
