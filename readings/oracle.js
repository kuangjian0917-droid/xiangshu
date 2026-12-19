import {mod,seq,Z,G,w,tgs,els,rank,part,rel,effect,pairs,group,make} from './core.js';
import {changes} from './changes.js';

const trigrams=[
 ['天','自强、发起','决定由谁承担','把主动变成包办'],
 ['泽','悦纳、交流','意见有没有出口','把客气当作同意'],
 ['火','辨明、依附','判断凭什么材料成立','只看显眼的部分'],
 ['雷','发动、震动','哪一步最先发生','把动静当成果'],
 ['风','进入、渐进','消息通过什么途径传递','反复试探却不表态'],
 ['水','反复、行险','哪一步最不确定','因为担心而错过核实机会'],
 ['山','停止、边界','做到什么程度便可停下','过早把暂缓说成放弃'],
 ['地','承载、配合','实际承接条件够不够','习惯性地接下所有要求']
];
const short=(hex,c)=>{let a=c.f1(hex);return c.a8[a.u][a.l]};
const lineName=(hex,i)=>{let a=(hex>>i)&1?'九':'六';return i===0||i===5?rank[i]+a:a+rank[i]};
const meaning=(x,i,c)=>changes[short(x,c)][i];
const link=(hex,c)=>'hex_'+short(hex,c);
const flip=(x,i)=>!!((x>>i)&1);
const stage=['刚要开始，观察为何要动以及根基是否稳定','位在下卦中间，先看内部如何承担和回应','下卦走到尽头，重在内部准备如何转成交接','刚入上卦，先查外部环境愿不愿承接','位在上卦中间，看如何决定与调度','此卦走到极处，最值得查的是何时收束'];
function detail(x,i,c){
 const j=(i+3)%6,odd=flip(x,i),other=odd!==flip(x,j);
 return lineName(x,i)+'取意于“'+meaning(x,i,c)+'”。'+stage[i]+'。'+(odd?'阳':'阴')+'爻居'+(i%2?'偶':'奇')+'位，按奇阳偶阴为'+(odd===(i%2===0)?'当位':'不当位')+'，与'+lineName(x,j)+(other?'阴阳相应':'同类无正应')+'。位与应只描述结构，不能代替爻辞。';
}
const phase=(a,b)=>['体用比和，彼此所需相近，越相似越要分清分工','体生用，过程要靠我方持续投入，先把消耗列出来','体克用，能施加影响，但要看有没有足够余力维持','用克体，外部条件限制行动，先辨哪些条件可协商','用生体，支持可能来自外部，须辨明它能否实际得到'][rel(a,b)];
const images=['从内里起步','从外在回应切入'];
function meihua(t,r,c,aim){
 const {x,v,h,i,a,b}=r.study,{list,add}=make(),word=t.id==='word',misc=t.id==='misc';
 const summary=y=>c.f1(y).name,orig=c.f1(x),mut=c.f1(h),change=c.f1(v),body=i<3?orig.u:orig.l,use=i<3?orig.l:orig.u,next=i<3?change.l:change.u;
 const desc=j=>tgs[j]+els[j],ea=els[body],eb=els[use],ec=els[next],a0=rel(ea,eb),a1=rel(ea,ec);
 if(word){
  const order=['先左后右','先上后下','先外后内','按书写次序'].indexOf(t.structure),parts=['左右两边','上下两段','外框与框内','先写和后写的两部分'][order]||'两部分';
  const notes=['同一高度的左右两边可以看作并置条件。先读左边，自问它能否单独成字，再看右边如何改义。','先问上部起什么作用，再看下部承接什么。不要把分行的视觉效果当成先后发生的事实。','外框可比作范围，内部可比作内容。缺口、封口所在与笔顺未必一致。','以你实际落笔次序编号。同一构件若被分到两段，须保留原来的切分处。'];
  const cases={明:'以日、月各四画为例，两数相同。会意可取两种光源相映，不能把这层联想当成历法结论。',林:'两个木旁并列，可读作重复或并立。两木对称时交换也不改变卦数。',好:'按左女右子取形，可观察两部分如何合成一个熟悉的字义，不能由字形推断生育。',安:'上部取屋盖，下部取女，可把有遮蔽的空间作为联想。古代字形与现代家庭分工没有必然关系。',困:'外框与木产生包围关系。书写时最后封口，所以按落笔顺序与按内外拆分可能不同。',问:'门和口可分别读作界面与发声。若换成繁体問，门的画数会变。',信:'人旁与言组合，可以对读说话者和说出的承诺。',和:'禾与口可联想到分配与需要。这里点出形体的联合，不作字源定论。'};
  add('字形 · '+t.word.trim()+'的两种读法','按你选择的'+parts+'来读，前段'+a+'画，后段'+b+'画。'+(notes[order]||notes[3])+'\n'+(cases[t.word.trim()]||'先遮住后段，记下前段能认出的形或独立字义。补回后段，比较新增、转折和限制。系统只有总字和两段画数，不替你臆造偏旁。')+'\n《字触》可查会意离合，《测字全书》提供相字书目线索。下面按梅花数字法演算，字义和卦数需分读。','zc cz mh','拆字');
  const x2=c.Xt((b-1)%8,(a-1)%8);
  add('换序检验 · '+(x2===x?'上下卦相同':'上下卦交换'),'前后共'+(a+b)+'画，'+(a===b?'两段同数。':a>b?'前段多'+(a-b)+'画。':'后段多'+(b-a)+'画。')+'只换先后时，两数之和不变，动爻仍是第'+(i+1)+'爻。上、下卦换位后得'+summary(x2)+'，'+(x2===x?'两数除八同余，卦名也不变。':'变为'+summary(x2^(1<<i))+'。')+'\n如果只改一边的一画，卦数和动爻都可能移动。复盘时先固定简繁写法、断点与时辰，不凭字的编码自动计数。','mh zc','拆字');
 }
 add(aim[0]+' · '+summary(x)+'到'+summary(v),'上'+tgs[orig.u]+'取'+trigrams[orig.u][1]+'，下'+tgs[orig.l]+'取'+trigrams[orig.l][1]+'。'+images[i<3?0:1]+'，'+lineName(x,i)+'改变的是'+(i<3?'下':'上')+'卦，静的一侧'+desc(body)+'保留。\n把“'+aim[1]+'”放进这组变化，本来要问'+trigrams[use][2]+'，变化后另查'+trigrams[next][2]+'。'+aim[2]+'。',link(x,c)+' '+link(v,c)+' sg','本卦');
 add('动爻 · '+lineName(x,i),detail(x,i,c)+'\n变化后同一位置为'+lineName(v,i)+'，短释是“'+meaning(v,i,c)+'”。这里用变后同位作比较，主读仍在本卦动爻。',link(x,c)+' '+link(v,c),'本卦');
 add('体用 · '+desc(body)+'与'+desc(use),'《梅花易数》卷二说“占求谋，以体为主，用为所谋之事”。本卦以静卦为体，动处为用。'+effect(ea,eb)+'，'+phase(ea,eb)+'。\n体方的长处是'+trigrams[body][1]+'，过度时容易'+trigrams[body][3]+'。用方带来的问题是'+trigrams[use][2]+'。'+(misc?'三数各自取余是本站练习法，本节借用梅花体用作为比较。':'这里固定原体，便于连续比较，换一种分体用方法须重新标明。'),'mh2 sg','体用');
 add('互卦 · '+mut.name,'二三四爻组成下互'+desc(mut.l)+'，三四五爻组成上互'+desc(mut.u)+'。\n下互侧重'+trigrams[mut.l][1]+'，与体比较为'+effect(els[mut.l],ea)+'。上互侧重'+trigrams[mut.u][1]+'，与体比较为'+effect(els[mut.u],ea)+'。'+(mut.l===mut.u?'两互同卦，过程里的同一主题看一次即可。':'两个过程问题可以分开问，'+trigrams[mut.l][2]+'，'+trigrams[mut.u][2]+'？')+'\n这是从原卦中段抽出的重叠线索，并非独立再占。','mh mh2 '+link(h,c),'体用');
 add('变卦 · 条件怎样改变',desc(use)+'变为'+desc(next)+'，与体的关系由'+effect(ea,eb)+'转为'+effect(ea,ec)+'。'+phase(ea,ec)+'。\n'+(a0===a1?'生克关系未变，真正改变的是做法，从'+trigrams[use][1]+'移向'+trigrams[next][1]+'。':a1===3?'变化后约束落到体方，先找一个能缓解的新条件。':a1===4?'若把它读作外援，就应找到能兑现的人、时间或凭据。':'变化后双方分工需要重看，尤其留心'+trigrams[next][3]+'。')+aim[3]+'。','mh2 '+link(v,c),'体用');
 add('经文、取数和案例怎样对照','本卦六爻从下到上，'+seq(6,j=>lineName(x,j)+(i===j?'〔动〕':'')+' · '+meaning(x,j,c)).join('，')+'。\n观梅占的经典例子以辰年、十二月十七、申时得泽火革，初九变泽山咸。陈春林署名文章用这个例子对读互卦与变化。你这一卦的动处是'+lineName(x,i)+'，应以本次的体用重算，不沿用故事里的结果。\n论坛中也有公历与农历起数之辨。本站时间法用农历，报数和三数另列起例。',link(x,c)+' cc mhf','对读');
 return list;
}
const person={兄弟:'同辈、竞争与共同消耗',子孙:'成果、表达与缓解',妻财:'可调动的资源与款项',官鬼:'职位、约束与待解决的问题',父母:'文本、凭据与支持系统'};
function six(t,r,c,aim){
 const {list,add}=make(),cal=c.A1(t),m=cal.cols[1][1],d=cal.db[1],vac=c.de(cal.db);
 const {x,v,s,moves}=r.study,world=s.world,other=(world+3)%6;
 const code=(y,i)=>{let [kin,sig]=c.Zt(y,i,s.house).split(' ');return {kin,sig,z:sig[1],w:sig[2],i}};
 const all=seq(6,i=>code(x,i)),line=a=>rank[a.i]+'爻'+a.kin+a.sig,active=a=>moves.includes(a.i);
 const hit=(a,z,when)=>{const p=pairs(z,a.z);return when+z+(p==='相冲'?(when==='月'?'冲爻（月破）':'冲爻'):p==='六合'?'合爻':p==='同支'?'临爻':'与爻'+effect(part(z),a.w))};
 const date=a=>hit(a,m,'月')+'，'+hit(a,d,'日')+(vac.includes(a.z)?'，落本旬空':'，不落旬空');
 const vals=all.filter(a=>aim[4]==='世'?a.i===world:aim[4]==='应'?a.i===other:a.kin===aim[4]);
 const hidden=seq(6,i=>code(c.Xt(s.house,s.house),i)).filter(a=>a.kin===aim[4]);
 const candidates=vals.length?vals:hidden;
 add(aim[0]+' · '+(vals.length?'取'+aim[4]+'为用':'用神不现，查伏神'),(aim[4]==='世'?'综合先从世爻看自己所处的位置。':aim[4]==='应'?'以应爻标示相对的一方，与世爻并读。':'本次问'+aim[1]+'，按'+aim[4]+'取用，取其'+person[aim[4]]+'一义。')+'\n'+(vals.length?'本卦见'+group(vals.map(line))+'。'+(vals.length>1?'用神多现，比较世应远近、动静和月日支持，不能随意挑最有利的一爻。':'本次用位明确，先查月日，再看动变。'):'以'+tgs[s.house]+'宫首卦'+c.f1(c.Xt(s.house,s.house)).name+'寻同类，'+group(hidden.map(a=>line(a)+'伏在'+line(all[a.i])+'之下'))+'。伏藏只提供候选，仍须检查飞伏与日月。')+'\n《增删卜易》以“生用神之神”定元神。用神一换，生它和克它的爻也要跟着重查。'+aim[2]+'。','lg qnly','提要');
 const a=all[world],b=all[other],rr=rel(a.w,b.w);
 add('世应 · '+rank[world]+'与'+rank[other],line(a)+'持世，'+date(a)+'。\n'+line(b)+'为应，'+date(b)+'。\n'+effect(a.w,b.w)+'，'+['世应比和，有可共用的条件，仍要分清双方各求什么','世生应，先看我方的投入是否有去处','世克应，自己有施力的意愿，仍需对方有承接条件','应克世，外部要求施到自己这一端，先核对限制能否调整','应生世，关注对方承诺的支持有没有到位'][rr]+'。'+(pairs(a.z,b.z)?'两支另有'+pairs(a.z,b.z)+'，与五行层并读。':'')+'世应指相对位置，不能由爻名猜测当事人的动机。','lg ly','用神');
 candidates.forEach(k=>{
  const flying=all[k.i],res=all.filter(v=>rel(v.w,k.w)===1),bad=all.filter(v=>rel(v.w,k.w)===2);
  const desc=v=>line(v)+(active(v)?'发动':'静');
  const both=all.filter(v=>rel(v.w,w[mod(w.indexOf(k.w)-1,5)])===2&&rel(v.w,w[mod(w.indexOf(k.w)-2,5)])===1);
  add((vals.length?'用位':'伏位')+' · '+line(k),date(k)+'。'+(vals.length?(active(k)?'用爻发动，须接着看本位变爻。':'用爻安静，重在月日和旁爻能否影响它。'):'本位飞神是'+line(flying)+'，飞伏关系为'+effect(flying.w,k.w)+'。'+['飞伏同气，查是否同受月日影响','飞生伏，可寻表层对潜在条件的支持','飞克伏，再查飞神逢冲、空等情况','伏克飞，暗线与明线有制约','伏生飞，潜在条件向表层输出'][rel(flying.w,k.w)]+'。')+'\n生用为元神，见'+group(res.map(desc))+'。克用为忌神，见'+group(bad.map(desc))+'。克元又生忌为仇神，见'+group(both.map(desc))+'。\n'+(res.some(active)&&bad.some(active)?'生与克两方均动，须逐一查变后是否仍能施力。':res.some(active)?'有发动的元神，先查这份支持是否受回头克或空破。':bad.some(active)?'有发动的忌神，先看同位变化能否制住它。':'元、忌未见明动。先从日月所在判断，不按静爻数量投票。'),'lg lm lk','用神');
 });
 for(const a of all){
   const ch=code(v,a.i),move=active(a),rr=rel(ch.w,a.w),rday=pairs(d,a.z);
   const response=move?'变出'+ch.kin+ch.sig+'，'+['同气，另看变支合冲','回头生，本位得到变爻生扶','回头克，本位受到变爻约束','本爻克变爻，须承担控制之耗','本爻生变爻，力量向变化后的事项转出'][rr]+'。'+date(ch)+'。'+(pairs(a.z,ch.z)?'变前后两支'+pairs(a.z,ch.z)+'。':''):rday==='相冲'?'静爻受日冲。月令有扶或受破会影响暗动、日破的区分，不能一见日冲就改作动爻。':'安静，明动的判断仍以掷得六或九为准。';
   add(rank[a.i]+'爻'+(world===a.i?'持世':other===a.i?'临应':'')+' · '+a.kin+a.sig+(move?' 动':' 静'),date(a)+'。'+response+'\n'+(vals.includes(a)?(vals.length>1?'这是并列用神之一，须结合月日、动静与其余用位一起看。':'这是此次取用的位置。'):candidates.map(o=>'以'+line(o)+'为参照，'+['与用同气','可生用','可克用','受用所制','承接用神之生'][rel(a.w,o.w)]+'。').join(''))+a.kin+'可看'+person[a.kin]+'。'+(move?'\n经文另读，'+detail(x,a.i,c):''),'ly lm lk'+(move?' '+link(x,c):''),'六爻');
 }
 add('动变与整卦的边界', (moves.length?'按动爻由下而上看，'+moves.map(i=>lineName(x,i)+'由'+all[i].kin+'变'+code(v,i).kin).join('，')+'。'+(moves.length>1?'多动时逐位看本变关系，不把每个变爻都拿去克制所有别爻。':'一处明动，先看它是否就是所问用神，再看与世应的关系。'):'六爻皆静，没有另一个变化结局。日冲静爻与铜钱明动要分开。')+'\n'+(vac?'本旬空'+vac+'。空只按本日旬首定位，填实、冲实尚需另一时点，不能由此许诺日期。':'')+aim[3]+'。','lg lk qwly','对照');
 add('卦辞系统与纳甲系统','卦名为'+c.f1(x).name+'，六亲以'+tgs[s.house]+'宫'+els[s.house]+'为基准。纳甲法看支、亲、世应和月日，另读《周易》时可循下面六条由下及上。\n'+seq(6,i=>lineName(x,i)+(moves.includes(i)?'〔动〕':'')+' · '+meaning(x,i,c)).join('\n')+'\n爻意为本站短释。两种方法即使给出相近提示，也不能当成两次独立验证。','nj '+link(x,c)+' '+link(v,c),'对照');
 return list;
}
export const oracle={word:meihua,misc:meihua,meihua,liuyao:six};
