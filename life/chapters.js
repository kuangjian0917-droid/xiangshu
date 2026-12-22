import {situation} from './situation.js'
import {context} from './model.js'
import {s1,Vi} from '../engine.js'
export const tabs=[
 ['overview','综合总评','人生底色'],['family','家庭亲缘','家庭与居所'],['love','感情婚恋','亲密关系'],
 ['work','事业学业','职业与成长'],['money','财富收支','财运与积累'],['social','人际身心','外界与内心'],
 ['time','岁运走势','当下与未来'],['plan','行动建议','接下来的九十天'],['chart','命盘依据','命盘与取法']
]
const orientations={
 比肩:0,劫财:0,食神:1,伤官:1,正财:2,偏财:2,七杀:3,正官:3,正印:4,偏印:4
}
const overlap=[
 ['你和周围人都习惯自己拿主意。共同商量一次标准，再各做一部分，比每一步都互相过问更容易合作。','能独立完成，还要让别人知道怎样使用。把个人经验写成一次短演示，才有机会换来更多支持。','你可能宁可亲自负责，也不太放心把价值交给别人评估。提前谈好验收，能少做一轮无偿的补救。','你想掌握方法，环境却先考核结果。争取目标不变、路径自选的空间，才能把执行力转成信任。','独立判断与接受建议并不矛盾。先做自己的版本，再找人只看最薄弱的一处。'],
 ['你在意事情做得好不好，合作方可能更在意谁说了算。交付前用一个小样确定双方有权修改的边界。','有想法也愿意打磨，容易把完成线越推越远。给作品定一位真实的接收者和日期。','把手艺换成回报，需要看见从第一稿到最后一次维护的全部劳动。有人愿意再次使用，比一次称赞更有分量。','你倾向于把事情做得更好，外部却强调按标准完成。先交一个符合要求的版本，再提出可对照的改法。','积累的知识需要出口。给第一次接触这件事的人写一页说明，看看哪里仍然需要你在场解释。'],
 ['你在意回报是否落实，同伴却可能把互助当成默认义务。合作前先讲清哪一部分收取报酬，哪一部分属于帮忙。','能看见需求，也要给产出留够时间。把口头机会排成一列，先做一件对方确实愿意试用的成果。','对得失很敏感时，短期可见的回报容易压过长期能力。给尚未带来收入、但可以反复使用的本事留时间。','资源与责任常一起到来。争取待遇时一并确认你能调动什么，避免最后只能靠自己加班兑现承诺。','既看重眼前回报，也需要补长期本领。用一个真实项目选择学习内容，能减少为了安心而囤积课程。'],
 ['习惯对结果负责，遇到能力强的同伴时更要让出完整的一段决定权。问清对方需要你把关什么，别从头跟到尾。','你容易先想到失误的代价，现实又需要试新办法。把尝试限制在可恢复的范围内，允许一次有记录的试错。','对结果的要求和兑现的压力叠在一起。高标准要有对应的工时和资源，别让无偿补位掩盖真正的缺口。','越是有明确标准的环境，越容易把一次失手看成对个人的否定。将需要纠正的步骤单独列出，别把整个人也判掉。','你能察觉风险，也可能不断补充知识来求稳。先列出必须核实的条件，条件满足后允许自己行动。'],
 ['你习惯理解清楚再行动，身边人却可能希望你先表态。把已有判断和仍待核实的部分分开说，合作才能往前走。','理解一件事和讲清一件事需要两套练习。试着少解释原理，多做一次别人能照着走的示范。','你愿意投入时间学习，环境在问它有什么回报。以能解决哪一件具体麻烦为终点，倒推要补的知识。','重视依据，又容易把外部评判放在心上。请教前先写一版自己的结论，才能分辨自己是缺信息还是缺许可。','思考和准备都很充分时，最稀缺的可能是一次真实反馈。把仍有瑕疵的版本交给一个会认真挑错的人。']
]
export const together=(a,b)=>overlap[orientations[a.name]][orientations[b.name]]
const temp=['更适合自己主导、各有分工的关系','通过共同兴趣和日常相处慢慢建立信任','需要看到承诺兑现，再决定投入多少','格外看重态度明确、遇事肯承担的人','需要保留思考时间，也期待对方愿意倾听']
const funding=[
 ['共同投入','看似方便的是熟人分工，最难说清的是退出时谁带走什么。把共享资源和个人收入分开，先试完一轮再扩大。'],
 ['手艺与复购','看一次成果能否重复使用。若每个新需求都得从头做起，收入增长的同时可能挤掉自己的休息。'],
 ['兑现效率','你可能较早看出一项机会的价值。真正要检验的是对方有没有确认需求、愿不愿验收、何时能兑现。'],
 ['责任与待遇','承担的责任有时比报酬先增加。复盘最近一次职责调整，记录增加了哪些权限、支持、时间成本和实际回报。'],
 ['专业积累','把学过的本领与别人愿意付费解决的问题放在一起。若二者暂时接不上，尝试先提供一次可以明确验收的小服务。']
]
const taskPicker={
 family:['把最近一次家事分歧写成一件具体任务','让另一位家人完整接手一轮，事前说好完成标准','两人分别说出新增和减少的负担，决定是否调整轮值','提醒的次数是否减少，主要照护者能否安心离开半天'],
 love:['记下一次让你感到被尊重和一次不被理解的细节','有伴时试谈一项可兑现的需求，单身时观察两次普通往来的可靠性','检视表达边界之后对方的反应，评估相处是否更自在','失约后是否有说明、修复和之后的改变'],
 work:['列出想离开和想留下的原因各两条','拿一个代表成果，请实际使用者挑出最需要改的地方','用一份改进前后的案例和真实机会对照，再决定继续深耕或转向','结果能否被别人说清，责任与资源是否更匹配'],
 money:['按到账时间复原一个月的收支','记录一次完整的收入过程，连同时间、沟通和返工','重看三个月里最大的偏差，找到能通过约定或排期减少的一项','未兑现承诺是否更少，固定负担是否都有人负责'],
 social:['标记一个让你恢复精力的时段','把一次无效的临时沟通换成固定时间的集中答复','回看哪些人带来双向支持，给重要来往留位置','被动打断的次数、能独处或安心相处的时长'],
 time:['列出本月最想改变的一件事和不能牺牲的一项日常','用两周做一次代价小、随时能停的尝试','对照原先的预期和实际结果，决定继续、调整或停止','有没有新的事实改变了你最初的看法']
}
export function planFor(m){
 const {choices:c}=m.profile
 const key=m.ageHint?'study':m.section==='overview'?(c.family===4?'family':c.job===3?'work':c.money>=2?'money':c.energy?'social':'time'):m.section
 let plan=key==='study'||(key==='work'&&c.job===1)?['选一道最近卡住的题，写出自己从哪一步开始没把握','隔一周重做同类题，再用自己的话解释方法','回看在没人提醒时也愿意练习的项目，选一项继续深入','能否独立复现，遇到新题时会不会换一种方法']:taskPicker[key]
 if(key==='work'&&c.job===4)plan=['复原一单生意从接洽到收款的全部时间','尝试一次明确限定修改次数和验收期限的报价','比较前后两轮客户反馈与实际耗时，决定保留哪一项服务','回头客、交付天数和额外返工的变化']
 if(key==='work'&&c.job===6)plan=['记下一周里最愿意重复的三段活动','尝试一项允许灵活退出的短期带教或社群活动','看这项投入和家人、休息、兴趣能否共存，再谈固定安排','主动期待的次数是否多过勉强赴约的次数']
 return plan
}
export function chapters(m){
 const {self,me,palace:p,trait,career,origin,heart,later,body,pillars,cols,profile,year,active,ageHint}=m
 const {choices:c,labels,notes:n}=profile
 const [ming,sibling,love,child,fortune,load,travel,people,careerP,home,quiet,parents]=p
 const personal=(key,topic)=>labels[key]?'你填写的近况 · '+labels[key]:topic
 const why=i=>pillars[i].role+cols[i]+'，'+cols[i][1]+'中本气'+pillars[i].hidden[0]+'为'+pillars[i].root.name
 const pair=(a,b)=>Vi(cols[a],cols[b]).join('、')
 const evidence=(...x)=>x.filter(Boolean).join('　·　')
 const star=e=>e.also?'一面重视'+e.main.value+'，另一面又看重'+e.also.value+'。'+e.main.gift+'。另一面也要留意，'+e.also.cost+'。':e.main.gift+'。当这种长处用得过多，'+e.main.cost+'。'
 const [k,v]=context(m),d=active?.god,mar=temp[orientations[heart.name]]
 const [source,budget]=funding[orientations[career.name]]
 const relationship=pair(1,2),rel=relationship.includes('冲')||relationship.includes('害')?'月日之间见'+relationship+'，可观察工作压力是否在回到家后继续影响语气。试着在晚饭前留一段过渡时间，再谈需要决定的家事。':relationship?'月日之间见'+relationship+'。工作和私人生活容易共用同一套处事办法。你在工作中擅长的那一招，对方希望你也用在关系里吗？':'月日两柱在本站简表中没有直接的合冲害或同支。若工作与相处互相挤占时间，先从最近一次被取消的约定查起。'
 const a={}
 const add=(tab,title,proof,...paragraphs)=>{(a[tab]??=[]).push({title,proof,paragraphs:paragraphs.filter(Boolean)})}
 add('overview',self.title,me+s1(me)+'日主，取象于'+self.image+'　·　'+ming.evidence,self.gift+'。'+star(ming),'有一种情况值得留心。'+self.cost+'。'+self.restore+'。')
 add('overview','别人看到的你，和做决定时的你',evidence('月干'+cols[1][0]+'为'+trait.name,why(1)),'月干借来看外在做法，月支本气借来看惯常着力点。前者落在“'+trait.role+'”，后者落在“'+career.role+'”。'+(trait.name===career.name?'两处取象相同，做事方式和内在要求容易相互加强。':'两处取象各有侧重，遇到时间压力时更值得对照。'),together(career,trait))
 add('overview',k,evidence('身宫在'+body.title,labels.focus,labels.job,labels.family,labels.money),v)
 add('overview','眼下的功课是'+year.god.theme,evidence(m.periodLabel,year.gz+'流年 · '+year.god.name),'按立春划分的当下流年，可以试着'+year.god.opportunity+'。'+(d?'这一步大运的侧重是'+d.theme+'。'+together(d,year.god):'此时只取流年与原局作参照。'),'先问自己一个可以用事实回答的问题。'+year.god.question+'？')
 const [current,reading,verify]=situation(m)
 add('overview',current,evidence('当下',m.age+'周岁',labels.job,labels.money,labels.energy||m.months[0].gz+'月'),reading,verify)
 add('family','原生家庭留下了怎样的做事习惯',evidence(why(0),parents.evidence),'年支本气对应'+origin.name+'，把“'+origin.role+'”当作观察早年环境的一条线索。若家中曾把这件事当作懂事的标准，你可能把它也带进了现在的生活。'+origin.home+'。','父母宫提示留意'+parents.quality+'。'+parents.main.home+'。若成长经历并不相符，以真实记忆为准。')
 add('family',personal('family','父母、长辈与照护'),evidence(parents.ref,'田宅见'+home.quality),n.family,'可以试着这样说，“我愿意负责这一部分，剩下的时间谁方便接手？我们先试两周，再看要不要换。”')
 add('family','手足与亲友，谁在维持这段关系',sibling.evidence,star(sibling),'把它放到同辈往来中看，'+sibling.main.home+'。若没有手足，也可对照表亲、好友或与你长期分担家务的人。')
 add('family',personal('kid','子女、晚辈与传承'),evidence(why(3),child.evidence),'时支取象偏向'+later.role+'。对待子女、晚辈或作品时，你可能更欣赏这样的表现，'+later.strength+'。但要留意，'+later.shadow+'。',n.kid,child.main.home+'。')
 add('family','住房、迁居与晚些年的生活',evidence(home.evidence,travel.ref),'在家看重'+home.quality+'，走进陌生环境则要面对'+travel.quality+'这道题。'+home.main.home+'。','考虑搬迁时，分别试走一次早高峰和夜间回家路线。再问十年后的自己，谁能在需要时到达这里，自己能否方便地保留朋友、兴趣和独立出行的日常？')
 add('love','你容易被什么打动',evidence(why(2),love.evidence),'日支本气为'+heart.name+'，在相处上可能'+mar+'。'+self.partner+'。','夫妻宫的观察重点是'+love.main.bond+'。'+(love.also?'同宫还提示看一看，'+love.also.bond+'。':'')+'这比根据一个星名替对方画出职业、长相或家境更容易核实。')
 add('love',personal('bond','关系进到哪一步了'),love.ref,n.bond,'当感到不安时，'+heart.love+'。')
 add('love','争执之后，如何把话说回去',evidence('日柱'+cols[2],ming.ref),'若相处中出现“'+ming.main.cost+'”的情形，可以试着说，“上次发生那件事后，我有点失落。我希望下次能提前知道变化。你遇到了什么困难？”','谈完之后看两个信号，彼此能否复述对方的意思，以及下一次相似情形有没有变化。')
 add('love','成家前后都值得谈的三件事',evidence(home.ref,love.ref),'钱怎么用，双方父母需要照护时谁到场，事业变化时谁有可能搬家。这三件事可以分别写下自己能接受的范围，再交换意见。',rel)
 add('work','适合把能力用在哪里',evidence(why(1),careerP.evidence),'从月令看，优势可能在于'+career.strength+'。'+career.job+'。','官禄宫取'+careerP.quality+'之意。可优先体验'+careerP.main.field+'。'+(careerP.also?'另一组可比较的方向是'+careerP.also.field+'。':'')+'可以先找相应岗位的一周工作清单，看自己是否喜欢重复做那些事。')
 add('work',personal('job','当前位置与下一步'),evidence('月干'+trait.name,'身宫在'+body.title),n.job,'这项选择的隐患是'+trait.shadow+'。可先试一件事，'+trait.step+'。')
 add('work','晋升、换岗还是继续深耕',evidence(careerP.ref,travel.ref),'原岗位的机会，重点看'+careerP.main.value+'能否转成新的权限或资源。换环境则要核对一个风险，'+travel.main.cost+'。','继续留下的理由可以是一项新能力、一位愿意给反馈的负责人或一条说得清的成长路径。若这些都无法落实，先用面谈和小项目验证外部选择，保留可以回头的余地。')
 add('work','做副业与独立经营的条件',evidence(fortune.ref,people.ref),'财帛宫重'+fortune.quality+'，合作宫重'+people.quality+'。自己做项目时可以利用这一点，'+fortune.main.gift+'。但团队里要留意，'+people.main.cost+'。','找一个愿意认真反馈的使用者，做一次从提出需求到确认结果的完整试单。若总在最后一步失去回应，先检查谁有权验收和变更，再考虑扩张。')
 add('work','学业、考试与后续进修',evidence(why(3),'月干'+trait.name),'按'+trait.name+'的思路，可以'+trait.learn+'。'+(later.name!==trait.name?'进入复习阶段，再换一种练法，'+later.learn+'。':''),'把下一次练习和上一次放在同样时限下比较。能给别人讲清为何做错，比熟悉答案更能检验是否真正掌握。')
 const assets=pillars.flatMap((r,i)=>[...(i!==2&&r.seen.name.endsWith('财')&&r.seen.name!=='劫财'?[r.role+'天干'+r.seen.name]:[]),...r.hidden.map(h=>n1Name(me,h)).filter(h=>['正财','偏财'].includes(h)).map(h=>r.role+'藏'+h)])
 add('money','正财与偏财，各看什么',assets.join('、')||'明干与藏干中未见正财、偏财','正财用来看稳定交换，偏财用来看项目与机会。'+(assets.length?'本盘可以从'+assets[0]+'这条线去观察。':'盘上缺少这两个标记，也不能推出缺少收入。')+'无论哪种象意，都无法据此判断金额或投资涨跌。','财帛宫侧重'+fortune.quality+'。'+star(fortune))
 add('money','收入线索 · '+source,evidence(why(1),fortune.evidence),budget,career.wealth+'。')
 add('money',personal('money','支出与积累'),evidence('时干'+pillars[3].seen.name,home.ref),n.money,'从长期习惯看，'+pillars[3].seen.wealth+'。')
 add('money','家庭用钱与合作边界',evidence(sibling.ref,home.ref),'关系越近，越容易把人情、借用和共同开支混在一起。'+sibling.main.bond+'，是这类安排能否持续的观察点。','下一次共同花钱前，各自写下它属于谁、以后由谁维护、若计划中止怎么处理。对照有分歧的那一行，再决定要不要开始。')
 add('social','贵人、朋友与合作',evidence(people.evidence,careerP.ref),'值得珍惜的支持，可能体现为'+people.main.gift+'。遇到这样的人，可以带着具体问题和已经试过的方法请教。','判断能否走得久，看事情不顺时对方如何说。能指出问题、守住约定，也接受你拒绝的人，比只在开场热心的人更适合长期合作。')
 add('social','迁移与外地发展',travel.evidence,star(travel),'换一个城市之前，分别向在当地生活一年和生活五年的人问同一件事，最初吸引他们的条件后来还剩多少？把他们的答案和你最看重的'+body.topic+'放在一起比较。')
 add('social',personal('energy','当前精力与生活节奏'),evidence(quiet.evidence,load.ref),n.energy,'福德宫借来看什么让你放松，'+quiet.main.value+'是一个线索。疾厄宫这里只用于提醒检查生活负荷。记录哪些情境最容易出现“'+load.main.cost+'”，不据星曜推断疾病。')
 add('social','兴趣、价值和晚年安排',evidence(quiet.ref,child.ref),'问自己，如果把收入和头衔拿开，还有什么愿意长期练习？以'+quiet.quality+'为线索，可以试一次'+quiet.main.field+'有关的兴趣活动。','给未来的自己保留三种日常，一项能独自享受的爱好，一组能平等往来的伙伴，一件可以把经验传下去的事情。'+later.step+'。')
 if(ageHint){
   a.love=[{title:'成长中的信任和边界',proof:'未满十八周岁',paragraphs:['先从朋友、同学与家人之间的相处看。可以练习说出喜欢与不喜欢，并在遇到不舒服的要求时找信任的成年人帮忙。此处不为未成年人推演婚育。']}]
   a.work=[a.work.at(-1),{title:'探索兴趣，不提前定型',proof:careerP.ref,paragraphs:['可在照护者支持下体验与'+careerP.main.field+'相关的安全活动。观察本人是否愿意继续练习，将选择留给成长中的自己。']}]
   a.money=[{title:'认识资源和选择',proof:fortune.ref,paragraphs:['用一份小小的愿望清单练习排序，分清生活需要、当下想要和可以等的事情。由家长陪伴讨论，不预判成年后的财富。']}]
   a.family=a.family.slice(0,3)
 }
 return a
}
import {n1} from '../engine.js'
const n1Name=(day,stem)=>n1.SHI_SHEN[day+stem]

