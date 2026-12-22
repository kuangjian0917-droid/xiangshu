import {annualAdvice} from './situation.js'
import {together} from './chapters.js'
const rel=r=>r.link.map(x=>x.label).join('、')||'无表内关系'
const lower=m=>Math.min(m.year0,m.fy)
const upper=m=>Math.max(m.year0+99,m.fy+12,m.cycles.at(-1).last)
function focusYear(m,r){
 const da=r.da
 return da?together(da.god,r.god):'以“'+r.god.theme+'”作观察重点，'+r.god.step+'。'
}
export function annualBlock(m,y){
 const r=m.annual(y),past=y<m.fy,head=y===m.fy?'当前流年':past?'往年回看':'未来参照'
 return `<small>${head} · ${r.gz}年 · ${r.da?r.da.gz+'运':'不在十步大运内'}${r.turn?' · '+r.turn+' 交运':''}</small>
 <h3>${y} 年 · ${r.god.theme}</h3>
 <p>${focusYear(m,r)}</p>
 <p><b>${past?'回看':'机会'}</b>　${past?'回想这一年，有没有机会'+r.god.opportunity+'？也记下一件不相符的事。':'可以尝试'+r.god.opportunity+'。'}</p>
 <p><b>留心</b>　${r.god.caution}。${r.bridge}</p>
 ${annualAdvice(m,r)}
 <p><b>生活对照</b>　岁支${r.gz[1]}对应本命${r.key.title}，可从${r.key.topic}来看。${r.key.cue}。</p>
 <p><b>${past?'复盘':'行动'}</b>　${past?r.god.question+'？':r.god.step+'。'}</p>
 <div class="byline">${r.gz[0]}为${r.god.name} · ${r.gz[1]}支本气为${r.sector.name}　|　${rel(r)}</div>`
}
export function chartWindow(m,y){
 const lo=lower(m),hi=upper(m),first=Math.max(lo,Math.min(y-3,hi-8))
 const a=Array.from({length:9},(_,i)=>m.annual(first+i))
 const max=Math.max(4,...a.map(k=>k.count)),x=i=>50+i*100,h=n=>160-n*120/max
 const points=a.map((r,i)=>x(i)+','+h(r.count)).join(' ')
 const dim=first===lo, last=first+8===hi
 return `<div class="controls"><button data-flow="${Math.max(lo,first-5)}" ${dim?'disabled':''}>前段</button>
 <label><span>选年份</span><select aria-label="查看流年" data-year-pick>${Array.from({length:hi-lo+1},(_,i)=>`<option value="${i+lo}" ${i+lo===y?'selected':''}>${i+lo} 年</option>`).join('')}</select></label>
 <button data-flow="${m.fy}">当年</button><button data-flow="${Math.min(hi,first+12)}" ${last?'disabled':''}>后段</button></div>
 <div class="chartPlot">
 <svg viewBox="0 0 900 186" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="goldRun" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#e6c488" stop-opacity=".28"/><stop offset="1" stop-color="#e6c488" stop-opacity=".01"/></linearGradient></defs>
 ${[40,100,160].map(yy=>`<path d="M0 ${yy}H900" stroke="#91b7ba" opacity=".17" stroke-dasharray="5 6"/>`).join('')}
 <polygon points="50,180 ${points} 850,180" fill="url(#goldRun)"/><polyline points="${points}" stroke="#e8c384" stroke-width="2.5" vector-effect="non-scaling-stroke" fill="none"/></svg>
 ${a.map((r,i)=>`<button type="button" data-flow="${r.y}" aria-label="${r.y}年，${r.count}项对应关系" aria-pressed="${r.y===y}"><span style="top:${h(r.count)}px">${r.count}</span><b>${r.y}</b><small>${r.gz}</small></button>`).join('')}</div>`
}
export function monthBlock(m,i){
 const r=m.months[i]
 return `<h4>${r.term}起 · ${r.gz}月 · ${r.god.name}</h4><small>${r.date} 至 ${r.until} 前</small><p>这段时间可以把重点放在${r.god.theme}上。${r.god.step}。${r.god.question}？</p><div class="byline">与原局对照　${rel(r)}</div>`
}
export function decadeBlock(m,i){
 const d=m.cycles[i]
 return `<h4>${d.gz}大运 · ${d.god.theme}</h4><small>${d.from} 至 ${d.end} 前 · 传统虚岁 ${d.ages}</small>
 <p>运干${d.god.name}，支中本气${d.base.name}。${together(d.god,d.base)}</p>
 <p>可对照的问题是，${d.god.question}？</p><button class="plain" data-jump-year data-flow="${d.first}">查看交运年的走势</button>`
}
export function periods(m){
 const id=m.active?m.cycles.indexOf(m.active):m.date<m.cycles[0].from?0:m.cycles.length-1
 const future=Array.from({length:5},(_,i)=>m.annual(m.fy+i+1))
 const next=m.cycles.find(c=>c.from>m.date)
 return `<div class="insight"><small>${m.date} · 北京时间 · ${m.daily.gz}日</small><h3>今日 · ${m.daily.god.theme}</h3>
 <p>今日天干与日主对应${m.daily.god.name}。${m.daily.god.step}。</p><div class="byline">${rel(m.daily)} · 按民用日零时换日</div></div>
 <section class="readingPiece"><h3>当前阶段 · ${m.periodLabel}</h3>
 <p>${m.active?'这一运从 '+m.active.from+' 开始，着重看'+m.active.god.theme+'。'+m.active.god.strength+'，也要留意'+m.active.god.shadow+'。':'当前日期在下方十步大运表之外，因此只对照当下流年与本命。'}</p>
 ${next?`<p>${m.active?'下一步':'起运'}在 ${next.from}，进入${next.gz}大运。不妨预先想一想，${next.god.question}？</p>`:''}
 ${m.zw.flow.length?`<div class="byline">紫微 · ${m.zw.period[4]}在${m.zw.flow[0]}，农历流年命宫叠${m.zw.flow[1]}，当月命宫叠${m.zw.flow[2]}</div>`:''}</section>
 <section class="readingPiece">
 <h3>逐年走势</h3><p class="explain">点选年份查看详情。曲线显示流年与四柱及表内大运之间的干合、同支、六合、六冲和相害次数。高低表示对应项多少，不代表吉凶、财富或成功率。</p>
 <div class="windowPlot">${chartWindow(m,m.fy)}</div>
 <div class="yearReading" aria-live="polite">${annualBlock(m,m.fy)}</div>
 <small>流年按立春起算。图中大运按整年归组，交运当年以实际交运日为界。紫微流年按农历年，年初两者可能不同。</small>
 </section>
 <section class="readingPiece"><h3>往后五年，分别看什么</h3>
 <div class="future">${future.map(r=>`<div><b>${r.y}　${r.gz} · ${r.god.theme}</b><p>${r.turn?r.turn+' 交入'+r.da.gz+'运。':''}${r.god.opportunity}。${r.key.cue}。</p><button class="plain" data-flow="${r.y}" data-jump-year>查看${r.y}年详解</button></div>`).join('')}</div></section>
 <section class="readingPiece"><h3>从本月起的十二节月</h3><p class="explain">以节气交接时刻分月，日期与公历月初不同。</p>
 <div class="periodButtons">${m.months.map((r,i)=>`<button data-month="${i}" aria-pressed="${!i}">${r.term}<small>${r.date.slice(5,10)}</small></button>`).join('')}</div>
 <div class="monthReading" aria-live="polite">${monthBlock(m,0)}</div>
 <div class="allPrint">${m.months.map((_,i)=>monthBlock(m,i)).join('')}</div></section>
 <section class="readingPiece"><h3>十步大运</h3><p class="explain">${m.forward?'顺排':'逆排'}，出生后按节差折算起运。远期区间仅展示排运规则，不用于推测寿命。</p>
 <div class="periodButtons decades">${m.cycles.map((r,i)=>`<button data-decade="${i}" aria-pressed="${i===id}">${r.gz}${r===m.active?' · 今':''}<small>${r.first}–${String(r.last).slice(-2)}</small></button>`).join('')}</div>
 <div class="decadeReading" aria-live="polite">${decadeBlock(m,id)}</div>
 <div class="allPrint">${m.cycles.map((_,i)=>decadeBlock(m,i)).join('')}</div></section>`
}

