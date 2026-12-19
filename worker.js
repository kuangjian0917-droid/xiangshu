// 海棠相术馆 Workers 单文件版（index+report 合并，控制台粘贴部署用）
// 绑定: D1 binding=DB; secrets: HT_KEYS_JSON, OWNER_SECRET; cron 17 3 * * *

const G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥',W='木火土金水',H='癸 己癸辛 甲丙戊 乙 戊乙癸 丙戊庚 丁己 己丁乙 庚壬戊 辛 戊辛丁 壬甲'.split(' ');
const element=g=>Math.floor(G.indexOf(g)/2),god=(d,k)=>((element(k)-element(d)+5)%5)*2+Number(G.indexOf(k)%2!==G.indexOf(d)%2);
const roles='比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split(' ');
const meaning=['按自己的节奏承担任务，与同伴平等分工','共享资源时先说清楚谁有使用权','把经验加工成能反复使用的成果','找出既有安排里值得追问的假设','探索多种资源来源，也给退出留余地','把零散开支和承诺整理成可持续的计划','在时间有限时先分清必须完成的事','分清岗位责任和自己额外承接的期待','为独立探索留出试错的空间','借助已有教材、流程或师友支持来学习'];
function check(x){if(!x)throw Error('invalid')}
function bazi({cols,da,year}){
 check(Array.isArray(cols)&&cols.length===4&&[...cols,year,...(da?[da]:[])].every(x=>typeof x==='string'&&x.length===2&&G.includes(x[0])&&Z.includes(x[1])&&G.indexOf(x[0])%2===Z.indexOf(x[1])%2));
 const d=cols[2][0],pos='年月日时',stem=g=>roles[god(d,g)],hidden=cols.map(x=>[...H[Z.indexOf(x[1])]]),roots=hidden.flatMap((a,i)=>a.filter(k=>element(k)===element(d)).map(k=>pos[i]+'支'+cols[i][1]+'藏'+k)),m=hidden[1][0],seen=hidden[1].filter(x=>cols.some((v,i)=>i!==2&&v[0]===x));
 const out=[['日主与根气',`日干${d}属${W[element(d)]}。${roots.length?'按藏干同五行计，见'+roots.join('、')+'。根气有本气、中气及余气之别。':'各支没有同五行藏干。'}判断日主强弱还需考虑月令与制化，不能用五行数量直接相减。`],['月令与透干',`月支${cols[1][1]}藏${hidden[1].join('、')}，先取本气${m}，与日主相对是${stem(m)}。${seen.length?'其中'+seen.join('、')+'也见于年月时的天干，形成透出。':'所藏之干没有直接透在年月时干。'}用日常经验对读，可以观察如何${meaning[god(d,m)]}。`]];
 for(let i of [0,1,3]){let k=cols[i][0],g=god(d,k);out.push([pos[i]+'柱 · '+cols[i],`天干${k}为${roles[g]}，地支${cols[i][1]}中的${hidden[i].map(v=>v+'为'+stem(v)).join('，')}。可在${['早期家庭与社群','日常工作和协作','','个人计划和长期兴趣'][i]}中观察自己是否习惯${meaning[g]}。再找一个相反的例子，区分具体处境与稳定偏好。`])}
 for(let [name,x] of [['大运',da],['所选流年',year]])if(x){let g=god(d,x[0]),r=cols.map((v,i)=>{let a=Z.indexOf(v[1]),b=Z.indexOf(x[1]);let type=a===b?'同支':Math.abs(a-b)===6?'相冲':(a+b)%12===1?'六合':(a+b)%12===7?'相害':'';return type?pos[i]+'支'+v[1]+'与'+x[1]+type:''}).filter(Boolean);out.push([name+' · '+x,`${x[0]}为${roles[g]}，${x[1]}的本气为${H[Z.indexOf(x[1])][0]}。${r.length?r.join('，'):'与四支未见同支、六合、六冲、六害'}。以“${meaning[g]}”为复盘题，记录一次真实事件。交运与立春须按具体日期分界。`])}
 return out
}
const names='命宫 兄弟 夫妻 子女 财帛 疾厄 迁移 仆役 官禄 田宅 福德 父母'.split(' '),questions=['哪些事情你愿意亲自定方向','与平辈合作时怎样处理意见不同','怎样把期待说成双方都能做到的约定','什么创作或陪伴经验让你有成就感','获得、保存和使用资源中哪一步最费力','日常节奏中哪段休息容易被挤占','换到新环境时通常先观察什么','一段合作关系里谁负责协调','工作中何时更需要自主，何时需要结构','怎样的居住安排让你有安定感','独处时什么活动真正让你放松','长辈或导师给你的哪条经验今天仍有用'];
const meanings={紫微:'统筹全局',天机:'推演备选方案',太阳:'让行动被看见',武曲:'核对资源与执行',天同:'舒缓人际张力',廉贞:'讲清原则与边界',天府:'留出储备',太阴:'照看细节和感受',贪狼:'探索兴趣与需求',巨门:'提出疑问并辨析',天相:'协调不同立场',天梁:'保护已有秩序',七杀:'在约束中取舍',破军:'舍弃旧框架再重建'};
function ziwei({palaces:p,flow,patterns=[]}){
 check(Array.isArray(p)&&p.length===12&&p.every((v,i)=>Array.isArray(v)&&v[0]===names[i]&&Array.isArray(v[1])&&v[1].every(x=>Object.hasOwn(meanings,x))&&Array.isArray(v[2])&&v[2].every(x=>/^[\u4e00-\u9fff]{2}化[禄权科忌]$/.test(x))&&typeof v[3]==='boolean')&&Array.isArray(flow)&&flow.every(x=>names.includes(x)));
 const rows=p.map(([n,a,h,body],i)=>{const get=k=>p[(i+k)%12],b=get(6),focus=a.length?a:b[1],line=k=>get(k)[0]+'的'+(get(k)[1].join('、')||'空宫');
 return [n+(body?' · 身宫同在':''),`${a.length?'本宫':'本宫无主星，借'+b[0]+'的'}${focus.map(x=>x+'看'+meanings[x]).join('、')}。三合对读${line(4)}与${line(8)}，${a.length?'再看对宫'+line(6)+'。':'借星只提供参照，不将对宫星曜再计一次。'}${h.length?'本宫有'+h.join('、')+'，可从'+h.map(x=>({禄:'汇聚资源',权:'主动推动',科:'表达和声誉',忌:'反复牵挂'})[x.at(-1)]).join('、')+'切入。':''}${questions[i]}？${i===5?'此处只谈作息，不推断疾病。':''}`]});
 if(Array.isArray(patterns)&&patterns.length&&patterns.every(x=>typeof x==='string'&&x.length<80))rows.unshift(['从格局回到宫位','先看「'+patterns.slice(0,3).join('」「')+'」。在上方展开对应条件，把涉及的本宫、对宫与两处三合放在一起。若提示破格，先记录具体限制，再读主星的取象。不同格局涉及同一星时不重复计分。']);
 if(flow.length===3)rows.push(['限年对读',flow.map((x,i)=>['大限','流年','流月'][i]+'叠'+x+'，可问“'+questions[names.indexOf(x)]+'？”').join('')+(new Set(flow).size<3?'多层叠在同一宫位，可以聚焦同一主题的长短期差别。':'三个时间层次对应不同主题，可各挑一件能回顾的具体经历。')]);return rows
}
function palm({vals}){
 check(Array.isArray(vals)&&vals.length===3&&vals.every(x=>Number.isInteger(x)&&x>=0&&x<=3));
 const rows=[['生命线','弧度较大 贴近拇指 分段可见','把弧线内侧的金星丘轮廓和拇指根部对齐。','拇指外展幅度会改变虎口开合，可在自然放松时再看。','比较相邻两段的方向与粗细，先排除掌心反光。'],['智慧线','大致平直 向下弯曲 起点分开','以掌根横纹为基准，避免因手掌倾斜误读。','检查弧线是否向小指侧下方的月丘延伸。','在食指与拇指之间找起点，避免把交叠的细纹当成分叉。'],['感情线','末端上扬 近似平直 末端分叉','沿小指下方向食指追踪，看末端靠近哪根手指。','以指根连线为参照，分清主线和靠近中段的平行纹。','看分支是否真正与主线相连，再换一个光照方向核实。']];
 return rows.map(([name,options,...text],i)=>[name+' · '+(options.split(' ')[vals[i]]||'未辨清'),text[vals[i]]||'不确定的部分留空。试用散射光，掌心自然伸展，同一手掌在不同光线下拍两次，比较重合部分。']).concat([['三线对读','当前有 '+vals.filter(x=>x<3).length+' 条明确的手动观察。按虎口弧线、掌心中段、指根下方的次序定位，重叠处单独标记。先看整体方向，再分主线与支线。'],['掌丘复查','食指下为木星丘，中指下为土星丘，无名指下为太阳丘，小指下为水星丘。可标注横纹从哪个区域向哪个区域延伸。图像深浅受光线和屈伸影响，不用于推断智力、健康或寿命。']])
}
async function digest(x){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(x)))).map(x=>x.toString(16).padStart(2,'0')).join('')}
async function verifyReport({id,code,payload},env,issued){
 const funcs={ziwei,bazi,palm};if(!Object.hasOwn(funcs,id)||typeof code!=='string'||code.length>90||!code.trim())return [400,{error:'请核对板块和授权码。'}];
 const list=Object.entries(env).filter(([k,v])=>k.startsWith('HT_'+id.toUpperCase()+'_')&&typeof v==='string').flatMap(([,v])=>v.split(','));
 const sha=await digest(code.trim().toUpperCase());
 if(!list.includes(sha)&&!issued?.(id,sha))return [403,{error:'授权码无效或不属于此板块。'}];
 try{return [200,{sections:funcs[id](payload)}]}catch{return [400,{error:'盘面信息不完整，请重新排盘。'}]}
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
          issuedHit = await issued(b.id, await digest(b.code.trim().toUpperCase()));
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
          status: r.revoked ? '已撤销' : !r.paid ? '待馆主核款' : !r.registered ? '已付款，等待收件信息' : '待人工发送，可在原页取码',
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
        const contact = String(b.contact || '').trim();
        if (contact.length > 160 || !(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,63}$/i.test(contact) || /^1[3-9]\d{9}$/.test(contact))) throw err('请输入有效邮箱或中国大陆手机号');
        const receipt = String(b.receipt || '').trim();
        if (!/^\d{16,40}$/.test(receipt)) throw err('请核对微信支付交易单号');
        if (r.registered && r.contact !== contact) throw err('订单已登记，修改请联系馆主。', 409);
        if (!r.registered) await db.prepare('UPDATE orders SET contact=?,receipt=COALESCE(receipt,?),registered=? WHERE num=? AND registered=0')
          .bind(contact, receipt, Date.now(), num).run();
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
