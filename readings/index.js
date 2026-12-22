import {register} from './catalog.js';
import {changes,sourceTitles} from './changes.js';
import {concerns,aim} from './core.js';
import {oracle} from './oracle.js';
import {methods} from './methods.js';
import {culture} from './culture.js';
import {modern} from './modern.js';
const esc=x=>String(x??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k]);
const label=(name,title,fields)=>'<label class="field full"><span>'+title+'</span><select name="'+name+'">'+fields.map((v,i)=>'<option value="'+(Array.isArray(v)?v[0]:i)+'">'+esc(Array.isArray(v)?v[1]:v)+'</option>').join('')+'</select></label>';
export function fields(id){
 let v='';
 if(['liuyao','qimen','liuren','xiaoliu','meihua','word','misc','tarot'].includes(id))
   v=label('concern',id==='liuyao'?'问事方向 · 选择用神':'解读侧重',Object.entries(concerns).map(([k,[name,,,,yao]])=>[k,name+(id==='liuyao'?' · '+yao+(yao.length===1?'爻':''):'')]));
 if(id==='palm')v='<p class="full subhint">补充观察 · 可留空。用于专业版交会分析，照片不会自动填写这些选项。</p>'+
   [['origin','虎口处 · 生命线和智慧线','两线相贴后分开','起初有间隔','先交会后各自延伸'],['gap','感情线和智慧线的间隔','向食指侧渐宽','中段大致平行','中段明显靠近'],['vertical','掌心竖纹','掌根向中指侧延伸','掌心中段才清晰','分散的短段']].map(([n,t,...a])=>label(n,t,['未观察',...a])).join('');
 if(id==='feng')v='<label class="field full"><span>主要开口朝外方位角 · 可选</span><input type="number" name="entry" step="any" min="0" max="360" placeholder="同一北向基准，0 至 360°"></label>'+label('opening','对应的开口',['入户门','常开窗','阳台门']);
 if(id==='qizheng')v=label('node','罗计命名 · 两种口径',['计都取升交点，罗睺取降交点','罗睺取升交点，计都取降交点']);
 return v;
}
const plans={
 ziwei:['命身与三方','生年、宫干与自化','十二宫逐宫','六项生活专题','行限与十二流月'],
 bazi:['原局提要','四柱逐位','格局与制化','六项生活专题','大运与节月'],
 palm:['手动观察摘要','逐线复查','三组交会','九区定位','两次对照']
};
export function preview(t,data={}){
 const note=t.id==='palm'&&['life','head','emotion'].every(k=>Number(data[k])===3)?'<p class="study-fine">你将三条主线都选为待辨。当前可解释定位与复核方法，尚不能分析主线组合。建议先点“修改资料”补充观察。</p>':'';
 return note+'<div class="chapters">'+plans[t.id].map(s=>'<span>'+s+'</span>').join('')+'</div><p class="study-fine">按本次'+(t.id==='palm'?'手动记录':'盘面')+'生成，可分章阅读和打印。报告由本站依规则编写，引用的作者没有参与个人评断。</p>';
}
const link=(r,k)=>{
 if(k.startsWith('hex_')&&Object.hasOwn(changes,k.slice(4))){
   const n=k.slice(4);
   return ['周易 · '+n,'经文 · 卦爻辞','逐爻短释由本站编写。','https://zh.wikisource.org/zh-hans/周易/'+sourceTitles[n]]
 }
 return Object.hasOwn(r,k)?r[k]:null;
};
const cite=(r,keys)=>[...new Set((keys||'').split(' '))].map(k=>link(r,k)).filter(Boolean).map(([title,by,detail,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" title="'+esc(by+' · '+detail)+'">'+esc(title)+' ↗</a>').join('');
export function render(rows,books,pro){
 const cats=[...new Set(rows.map(x=>x[3]||'研读'))],jump=v=>'<button type="button" data-part="'+v+'">'+esc(cats[v])+'</button>';
 let last='',s='<article class="study '+(pro?'unlocked':'')+'"><div class="study-top"><span>'+ (pro?'专业版已解锁':'海棠研读')+'</span><span>'+rows.length+' 节</span></div>';
 s+='<div class="study-actions">'+(cats.length>1?cats.map((_,i)=>jump(i)).join(''):'')+'<button type="button" data-toggle-sections>全部展开</button></div>';
 s+='<div class="reading-note">先看本次结果，再对照下方出处。白话分析由本站编写，链接可查相关术语、原文或取法。</div>';
 for(const [i,[t,b,keys,k='研读']] of rows.entries()){
  const changed=k!==last;last=k;
  if(changed)s+='<div class="study-head" data-shelf="'+cats.indexOf(k)+'">'+esc(k)+'</div>';
  const c=cite(books,keys);
  s+='<details class="study-row"'+(i===0?' open':'')+'><summary><span>'+String(i+1).padStart(2,'0')+'</span><strong>'+esc(t)+'</strong></summary><div>'+ b.split('\n').filter(Boolean).map(v=>'<p>'+esc(v)+'</p>').join('')+(c?'<div class="study-src"><small>查阅</small>'+c+'</div>':'')+'</div></details>';
 }
 return s+'<div class="study-bottom"><button type="button" data-up>回到目录 ↑</button><button type="button" data-act="print">打印本次报告</button></div></article>';
}
export function buildReader(ctx,boards,books){
 register(boards,books);
 const choices={...oracle,...methods,...culture,...modern};
 document.addEventListener('toggle',evt=>{
   const item=evt.target;
   if(!item.matches?.('details.study-row'))return;
   const root=item.closest('.study');
   if(root)root.querySelector('[data-toggle-sections]').textContent=root.querySelector('details:not([open])')?'全部展开':'全部收起';
 },true);
 document.addEventListener('click',evt=>{
   const b=evt.target.closest('button'); if(!b)return;
   if(b.hasAttribute('data-arrive')){
     const dest=document.querySelector('#'+(b.dataset.arrive==='paid'?'paid':'study'));
     dest?.scrollIntoView({block:'start'});return;
   }
   const a=b.closest('.study');if(!a)return;
   if(b.hasAttribute('data-part')){
     const section=a.querySelector('[data-shelf="'+b.dataset.part+'"]');
     section.nextElementSibling.open=true;section.scrollIntoView({block:'start'})
   }
   if(b.hasAttribute('data-up'))a.scrollIntoView({block:'start'});
   if(b.hasAttribute('data-toggle-sections')){
     let rows=[...a.querySelectorAll('details')],v=rows.some(el=>!el.open);
     rows.forEach(el=>el.open=v);b.textContent=v?'全部收起':'全部展开';
   }
 });
 let hidden=[];
 window.addEventListener('beforeprint',()=>{
   if(hidden.length)return;
   hidden=[...document.querySelectorAll('.study details:not([open])')]; hidden.forEach(t=>t.open=true);
 });
 window.addEventListener('afterprint',()=>{hidden.forEach(t=>t.open=false);hidden=[]});
 return {
   free(t,result){
     let paid=Object.hasOwn(plans,t.id);
     result.studyRows=paid?[]:choices[t.id](t,result,ctx,aim(t));
     let report=paid?'':render(result.studyRows,books,false);
     const enter='<button type="button" class="go-study" data-arrive="'+(paid?'paid':'study')+'"><span>'+(paid?'查看专业解读':'查看分项解读')+'</span><span>'+(paid?'内容与授权':Object.hasOwn(concerns,t.concern)?aim(t)[0]:'本次结果')+'　↓</span></button>';
     result.html=enter+result.html+(paid?'':'<section id="study" class="panel">'+report+'</section>');
   },
   paid(el,board,rows){
     el.classList.remove('gilt');el.classList.add('complete');
     el.innerHTML='<h3>'+esc(board.paid)+'</h3>'+render(rows,books,true);
     const l=document.querySelector('[data-arrive="paid"]');if(l)l.innerHTML='<span>阅读完整报告</span><span>'+rows.length+' 节　↓</span>';
   }
 };
}
