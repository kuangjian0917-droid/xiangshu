import {w1,P1,L1,Xn,Fe,Ee,St,b0} from './engine.js'
const best=['bazi','ziwei','match','qimen','liuyao','meihua','palm','tarot']
export function hero(){
 const now=L1(),d=P1(now.slice(0,10),now.slice(11)),l=d.getLunar()
 const items=(arr)=>arr.slice(0,3).join('　')||'无'
 return `<section class="landscape">
 <div class="wrap scenery">
 <div class="intro"><div class="datecap"><i></i>${l.getYearInGanZhi()}年 · 农历${l.getMonthInChinese()}月${l.getDayInChinese()}<i></i></div>
 <h1>观象知时<span class="seal">海<br>棠</span></h1>
 <p><span>八字紫微合参</span><i>，</i><span>细读家运、事业与流年</span></p>
 <div class="launch"><a class="btn solid" href="#life">${w1('compass',21)}开启人生全解</a><a class="btn glass" href="#sample">${w1('book',19)}看图解样卷</a></div></div>
 </div></section>
 <div class="wrap almanac"><a href="#zeji" class="todayLine">
 <div class="solarDate"><div class="dayNum">${d.getDay()}</div><div>${d.getYear()} 年 ${d.getMonth()} 月<small>星期${l.getWeekInChinese()}${l.getJieQi()?' · '+b0(l.getJieQi()):''}</small></div></div>
 <div class="solarMeta">${l.getMonthInGanZhiExact()}月 · ${l.getDayInGanZhi()}日<small>${l.getZhiXing()}日　生肖${l.getYearShengXiao()}</small></div>
 <div class="favor"><span>宜</span>${items(l.getDayYi())}</div><div class="avoid"><span>忌</span>${items(l.getDayJi())}</div>
 <b>${w1('date',18)}今日黄历</b></a></div>`
}
export function directory(home,title,search,refs){
 return `${home?hero():''}<div class="wrap directory ${home?'':'alone'}">
 <div class="row shelf">${title(home?'术数精选':'术数工具')}<div class="lookup">${search('搜索工具')}${home?'<a href="#tools">全部工具 <em>24</em></a>':''}</div></div>
 ${home?'':`<div class="filters">${St.map((t,i)=>`<button data-filter="${i}">${t}</button>`).join('')}</div>`}
 <div class="cards"></div>
 ${home?`<div class="shelfend"><a href="#tools">浏览全部 24 款工具</a></div>
 <section class="lifebanner"><div><small>海棠相术馆 · 人生全解</small><h2>一份生辰，读懂人生不同侧面</h2><p>从家人之间的分工，到工作上的去留，按你关心的事细看。<br><a href="#sample/ai" class="askChapter">阅读 AI 合参样卷</a></p></div>
 <div class="pathLinks">${[['family','家庭亲缘','父母 · 手足 · 子女'],['work','事业财运','工作 · 收入 · 成长'],['love','感情婚恋','相遇 · 相处 · 成家'],['time','当下与未来','节月 · 流年 · 大运']].map(([id,t,desc])=>`<a href="#life/${id}"><b>${t}</b><small>${desc}</small></a>`).join('')}</div></section>`:''}
 <div class="row sectionhead">${title('典籍研读')}<a href="#books">全部典籍</a></div>
 <div class="books">${refs(['zw','bz','yi'])}</div></div>`
}
export function renderCards(list,home,q){
 let visible=home&&!q?best.map(Ee):list
 const life=q&&'人生全解 全景报告 家庭 父母 工作 事业 财运 婚恋 感情 姻缘 大运 未来 过去 运势 当前 分析 学业 解读'.includes(q)
 const cards=visible.map(n=>`<a href="#${n.id}" class="card"><div><h3>${n.name}</h3><p>${n.desc}</p><span>${n.paid?(n.id==='palm'?'免费图解':'免费排盘'):n.action} ${n.paid?w1('crown',15):''}</span></div>${Xn(n.art)}</a>`).join('')
 const hot=life?`<a href="#life" class="card"><div><h3>人生全解</h3><p>双盘合参 · 岁运趋势</p><span>生成全解</span></div>${Xn(0)}</a>`:''
 return hot+cards||'<div class="empty">没有找到相应工具。<button class="plain" data-act="reset">清除筛选</button></div>'
}

