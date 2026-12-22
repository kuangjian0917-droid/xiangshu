import {previewOnly,apiURL} from '../config.js'
import {w1} from '../engine.js'
import {topics,makeBrief,briefLines,questionText} from './packet.js'
import {examples} from './ai-demo.js'

const questions={
 all:'现在最值得优先处理的矛盾是什么？',family:'照顾家人和自己的生活，怎样分工更稳妥？',love:'我在关系里可能忽略了什么？',work:'继续深耕和换个环境，我该怎样比较？',money:'如何让家庭开支和职业变化互相配合？',social:'怎样辨别值得长期合作的人？',time:'未来五年里，分别值得留意哪些变化？',plan:'我能在未来三个月做哪些可验证的尝试？'
}
export function aiHeader(sample,labels){
 const note=sample?'阅读虚构案例，看看家事、工作与流年如何一起分析。':previewOnly?'查看为你整理的命盘摘要，体验版不会联网生成。':'把命盘、近况与眼前的难题放在一起看。由你决定是否发送。'
 return `<section class="aiScroll" aria-labelledby="aiTitle">
 <div class="aiTop aiScreen"><div class="aiMark" aria-hidden="true">${w1('compass',28)}</div>
 <div class="aiTopText"><h2 id="aiTitle">AI 合参 <small>${sample?'固定样卷':previewOnly?'本地预览':'选择解读服务'}</small></h2><p>${note}</p></div>
 <button type="button" class="btn" data-ai-open aria-expanded="false" aria-controls="aiReader">${sample?'看示例':previewOnly?'查看摘要':'开始合参'}</button></div>
 <div id="aiReader" hidden>
 <div class="aiScreen aiChoose"><div class="aiTopics" role="group" aria-label="合参主题">${Object.entries(topics).map(([k,s])=>`<button type="button" data-topic-ai="${k}">${s}</button>`).join('')}</div>
 ${sample?'<p class="aiNotice">本次关注　换工作时，如何兼顾家庭和一笔大额支出？</p>':
 `<div class="aiDraft">
 <div class="aiLine"><label for="askAI">补充一个具体问题 <small>选填</small></label><small data-ai-count>0 / 160</small></div>
 <textarea id="askAI" rows="2" maxlength="160" autocomplete="off"></textarea>
 <small>请勿写入姓名、生日、地址、号码、病历或其他可识别个人的信息。</small>
 ${Object.keys(labels).length?'<label class="aiCheck"><input type="checkbox" data-share-profile>附上我填写的近况</label>':''}
 <details class="aiDetails"><summary>查看本次摘要与问题</summary><pre data-ai-data></pre></details>
 ${previewOnly?`<p class="aiNotice">这里仅在本机整理资料。正式站完成模型绑定后，可在此确认发送并生成解读。</p>
 <div class="aiLine aiRun"><button type="button" class="btn" data-ai-copy-data>复制本次摘要</button><a class="plain" href="#sample/ai">看合参样卷</a></div>`:
 `<div class="modelRow"><label for="aiVendor">本次使用</label>
 <select id="aiVendor" disabled><option value="">正在查询可用服务…</option></select><button class="plain" type="button" data-refresh-vendor>刷新</button></div>
 <small data-vendor-message>只向你选择的服务发送资料，不会自动改用其他服务商。</small>
 <label class="aiCheck"><input type="checkbox" data-ai-consent disabled><span data-ai-agree>我同意将本次资料交给所选服务处理。</span></label>
 <div class="aiLine aiRun"><button type="button" class="btn solid" data-ai-generate disabled>生成 AI 解读</button><button type="button" class="plain" data-ai-stop hidden>停止等待</button><small>每次提交独立解读，不附带历史回答。</small></div>`}
 </div>`}
 <div role="status" aria-live="polite" class="aiMsg"></div>
 <div class="aiPast" hidden></div>
 </div>
 <div data-ai-out class="aiEssay" hidden></div>
 <div class="aiScreen aiFoot"><button type="button" class="plain" data-ai-copy-out hidden>复制解读</button><button type="button" class="plain" data-ai-clear hidden>清空本次解读</button><button type="button" class="plain" data-ai-close>收起合参</button></div>
 </div></section>`
}
function put(parent,tag,content,cls=''){
 const el=document.createElement(tag);el.textContent=content;if(cls)el.className=cls;parent.append(el);return el
}
export function paragraphList(raw){
 return raw.replace(/\r/g,'').replace(/【([^【】\n]{1,42})】/g,'\n【$1】\n').split('\n').map(x=>x.trim().replace(/\*\*/g,'')).filter(Boolean).map(line=>{
  const head=line.match(/^【(.+)】$/)||line.match(/^#{1,4}\s+(.+)$/)
  return [head?'h3':'p',head?head[1]:line]
 })
}
async function request(kind,data,signal){
 const res=await fetch(apiURL+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),cache:'no-store',credentials:'omit',redirect:'error',signal})
 let o
 try{o=await res.json()}catch{throw Error('服务没有返回有效结果，本地报告仍可阅读。')}
 if(!res.ok)throw Error(res.status===404?'云端解读尚未开放，仍可阅读本地报告。':typeof o.error==='string'?o.error.slice(0,120):'模型暂时不可用。')
 return o
}
export function bindAI(root,m,sample,toast){
 const panel=root.querySelector('.aiScroll')
 if(!panel)return
 const get=s=>panel.querySelector(s)
 const open=get('[data-ai-open]'),reader=get('#aiReader'),out=get('[data-ai-out]'),note=get('.aiMsg'),copy=get('[data-ai-copy-out]'),clear=get('[data-ai-clear]'),past=get('.aiPast')
 const ask=get('#askAI'),profile=get('[data-share-profile]'),consent=get('[data-ai-consent]'),send=get('[data-ai-generate]'),stop=get('[data-ai-stop]')
 const vendor=get('#aiVendor'),refresh=get('[data-refresh-vendor]')
 let options=[],checking=false
 const chosen=()=>options.find(v=>v.id===vendor?.value)
 const label=open.textContent
 let topic='all',running=null,history=[],position=-1
 const scroll=()=>panel.scrollIntoView({block:'start'})
 const message=(text,kind='')=>{note.textContent=text;note.dataset.kind=kind}
 const setText=async(text)=>{
   try{await navigator.clipboard.writeText(text);toast('已复制，请留意个人资料安全。')}
   catch{const src=sample||out.classList.contains('picked')?out:get('[data-ai-data]');if(src){const d=src.closest('details');if(d)d.open=true;const r=document.createRange();r.selectNodeContents(src);const s=window.getSelection();s.removeAllRanges();s.addRange(r)}toast('浏览器未允许自动复制，请长按选中的文字复制。')}
 }
 const update=()=>{
   if(sample)return
   get('[data-ai-count]').textContent=ask.value.length+' / 160'
   if(consent)consent.checked=false
   const preview=get('[data-ai-data]')
   try{
     const brief=makeBrief(m,!!profile?.checked)
     const question=questionText(ask.value)
     preview.textContent=['选读　'+topics[topic],...briefLines(brief),'问题　'+(question||'无')].join('\n')
     if(!running)message('')
     return {brief,question,topic}
   }catch(e){preview.textContent='请核对输入信息。';message(e.message,'error')}
 }
 const changeService=()=>{
   const item=chosen()
   send.disabled=consent.disabled=!item
   const title=item?.name||'所选服务'
   get('[data-ai-agree]').textContent=(item?.id==='gemini'?'我已满 18 岁，':'')+'我同意将本次摘要、选用的近况及问题交给 '+title+' 处理。'
   get('[data-vendor-message]').textContent=item?'本次由 '+item.name+' 提供。'+(item.id==='gemini'?'主模型临时不可用时可在 Google 内重试或改用 Flash-Lite。':'')+'不会自动转交其他服务商。请勿提交身份信息或敏感资料。':'当前暂无可用服务，请稍后刷新。本地报告不受影响。'
   update()
 }
 async function readServices(){
   if(!vendor||running||checking)return
   checking=true;options=[];send.disabled=consent.disabled=vendor.disabled=refresh.disabled=true
   consent.checked=false;vendor.replaceChildren(new Option('正在查询可用服务…',''))
   const abort=new AbortController(),clock=setTimeout(()=>abort.abort(),11000)
   try{
     const s=await request('ai-status',{},abort.signal)
     if(s.edition===2&&s.enabled&&Array.isArray(s.options))options=s.options.filter(o=>['gemini','cloudflare'].includes(o.id)&&typeof o.name==='string'&&typeof o.model==='string')
     vendor.replaceChildren(...options.map(o=>new Option(o.model+' · '+o.name,o.id)))
     if(!options.length)vendor.add(new Option('暂无可用服务',''))
     changeService()
   }catch{
     vendor.replaceChildren(new Option('服务暂不可用',''));changeService();message('获取服务配置失败，尚未发送摘要。请稍后刷新。','error')
   }finally{clearTimeout(clock);checking=false;vendor.disabled=!options.length;refresh.disabled=false}
 }
 if(vendor){vendor.onchange=changeService;refresh.onclick=readServices}
 const present=(entry)=>{
   out.replaceChildren()
   put(out,'small',entry.sample?'2026 年虚构样卷　·　预先编写，未调用模型':'AI 生成　·　'+entry.model+'　·　'+entry.time,'aiCredit')
   put(out,'h2',topics[entry.topic])
   if(entry.question)put(out,'p','本次问题　'+entry.question,'aiQuery')
   if(entry.partial)put(out,'p','本次输出已到长度上限，以下为已返回的部分。可选单个专题继续了解。','aiPartial')
   for(const [tag,text] of paragraphList(entry.text))put(out,tag,text)
   put(out,'small','传统文化与自我观察参考。请结合实际经历核对，重要决定请依据事实及专业意见。','aiSource')
   out.hidden=false;copy.hidden=false;clear.hidden=sample;panel.classList.toggle('aiHasText',!sample||!reader.hidden)
 }
 const historyButtons=()=>{
   past.replaceChildren();past.hidden=history.length<2
   if(past.hidden)return
   put(past,'small','本页解读')
   history.forEach((e,i)=>{const b=put(past,'button',(i+1)+' · '+topics[e.topic]);b.type='button';b.setAttribute('aria-pressed',String(position===i));b.onclick=()=>{position=i;present(e);historyButtons();out.scrollIntoView({block:'start'})}})
 }
 const select=k=>{
   if(running||!Object.hasOwn(topics,k))return
   topic=k
   for(const t of panel.querySelectorAll('[data-topic-ai]'))t.setAttribute('aria-pressed',String(t.dataset.topicAi===k))
   if(sample)present({topic:k,text:examples[k],sample:true})
   else{ask.placeholder=questions[k];update()}
 }
 const display=(on,k)=>{
   reader.hidden=!on;open.textContent=on?'收起':label;open.setAttribute('aria-expanded',String(on))
   if(on&&k)select(k)
   if(on&&vendor&&!options.length)readServices()
   if(sample)panel.classList.toggle('aiHasText',on)
   if(on||k)scroll()
 }
 const busy=on=>{
   for(const el of panel.querySelectorAll('input,textarea,select,[data-topic-ai],[data-ai-generate],[data-refresh-vendor]'))el.disabled=on
   send.textContent=on?'合参中…':'生成 AI 解读'
   stop.hidden=!on;clear.disabled=on;panel.setAttribute('aria-busy',String(on))
 }
 if(ask)ask.oninput=update
 if(profile)profile.onchange=update
 if(send)send.onclick=async()=>{
   if(running)return
   const use=chosen()
   if(!use||checking)return
   const agreed=consent.checked, data=update()
   if(!data)return
   if(!agreed){message('请先确认本次愿意发送的摘要和问题。','error');consent.focus();return}
   const sig=new AbortController()
   running=sig;busy(true);message('正在确认模型服务…','busy')
   let timeout=false
   const timer=setTimeout(()=>{timeout=true;sig.abort()},85000)
   try{
     const check=await request('ai-status',{},sig.signal)
     if(!check.enabled||check.edition!==2||!check.options.some(o=>o.id===use.id&&o.model===use.model&&o.name===use.name))throw Error('模型配置发生变化，请刷新服务选项后再确认。未发送本次摘要。')
     if(!panel.isConnected||sig.signal.aborted)return
     message('正在结合命盘与本次问题撰写解读，请稍候。','busy')
     const reply=await request('life-ai',{...data,provider:use.id,adult:use.id==='gemini'&&agreed,consent:true},sig.signal)
     if(!panel.isConnected||sig.signal.aborted)return
     if(reply.provider!==use.name||reply.model!==use.model||reply.topic!==data.topic||typeof reply.text!=='string'||!reply.text.trim()||typeof reply.model!=='string')throw Error('本次返回不完整，请稍后重试。')
     const e={...reply,question:data.question,time:new Date().toLocaleString('zh-CN',{hour12:false})}
     history.push(e);if(history.length>8)history.shift();position=history.length-1;present(e);historyButtons()
     ask.value='';update();get('.aiDetails').open=false
     message('已生成。可再选一个问题。仅在本页保留最近 8 次解读，导出全文时附上当前显示的一次。')
     if(!reader.hidden)out.scrollIntoView({block:'start'})
   }catch(e){
      message(sig.signal.aborted?(timeout?'等待超时，请稍后再试。':'已停止等待。已经发出的调用可能仍会计入次数。'):(/[\u4e00-\u9fff]/.test(e.message)?e.message:'连接未完成，请检查网络。原报告仍可阅读。'),'error')
   }finally{clearTimeout(timer);running=null;busy(false)}
 }
 if(stop)stop.onclick=()=>running?.abort()
 copy.onclick=()=>{out.classList.add('picked');setText(out.innerText)}
 clear.onclick=()=>{history=[];position=-1;panel.classList.remove('aiHasText');out.replaceChildren();out.hidden=copy.hidden=clear.hidden=true;historyButtons();ask.value='';update();message('本页 AI 解读已清空。')}
 const cp=get('[data-ai-copy-data]')
 if(cp)cp.onclick=()=>{if(update())setText(get('[data-ai-data]').textContent)}
 for(const t of panel.querySelectorAll('[data-topic-ai]'))t.onclick=()=>select(t.dataset.topicAi)
 for(const t of root.querySelectorAll('[data-ask-about]'))t.onclick=()=>display(true,t.dataset.askAbout)
 open.onclick=()=>display(reader.hidden)
 get('[data-ai-close]').onclick=()=>{display(false,true);open.focus({preventScroll:true})}
 select('all')
 if(sample&&location.hash==='#sample/ai')requestAnimationFrame(()=>{if(panel.isConnected)display(true,'all')})
}

