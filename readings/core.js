export const mod=(a,n)=>(a%n+n)%n,seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
export const Z='子丑寅卯辰巳午未申酉戌亥',G='甲乙丙丁戊己庚辛壬癸',w='木火土金水',tgs='乾兑离震巽坎艮坤',els='金金火木木水土土',rank='初二三四五上';
export const part=x=>Z.includes(x)?'水土木木土火火土金金土水'[Z.indexOf(x)]:w[Math.floor(G.indexOf(x)/2)];
export const rel=(a,b)=>mod(w.indexOf(b)-w.indexOf(a),5);
export const effect=(a,b)=>[a+'与'+b+'比和',a+'生'+b,a+'克'+b,b+'克'+a,b+'生'+a][rel(a,b)];
export function pairs(a,b){
 const i=Z.indexOf(a),j=Z.indexOf(b);return i===j?'同支':Math.abs(i-j)===6?'相冲':(i+j)%12===1?'六合':(i+j)%12===7?'相害':'';
}
export const group=(a,k='、')=>a.filter(Boolean).join(k)||'无';
export function make(){const list=[];return {list,add:(title,body,ref,cat='详解')=>list.push([title,body,ref,cat])}}
export const concerns={
 base:['综合研读','事情的条件','把已经发生的部分与尚未确认的部分分开','先找出需要谁确认、什么情况会改变判断','世','值使'],
 work:['工作与岗位','职责与授权','把职位名称换成具体的任务和验收条件','核对谁定范围、谁提供协助、谁对最终结果负责','官鬼','开门'],
 money:['资源与款项','约定与实际可用量','把口头意向、已签约与已结算的部分分列','逐笔核对日期、凭据和实际可用量，不能由卦象决定投资','妻财','生门'],
 bond:['关系与协作','双方的立场','先用自己的话复述彼此的需求，让对方有机会纠正','看两人各自答应的一件事有没有得到落实','应','六合'],
 learn:['考试与文书','信息和凭据','把已经掌握的内容和必须提交的材料分别列出','查版本、截止时间和回执，考试再用一次独立练习检验掌握程度','父母','景门'],
 craft:['作品与成果','产出和交付','把构想缩到一个可展示的样品','交给真实使用者试一次，记下第一处需要解释的地方','子孙','景门'],
 team:['同辈与分工','同伴之间的投入','核对彼此投入的时间、工具与职责','各自复述谁负责下一步，找出双方都以为别人会完成的事','兄弟','六合']
};
export const aim=t=>Object.hasOwn(concerns,t.concern)?concerns[t.concern]:concerns.base;
