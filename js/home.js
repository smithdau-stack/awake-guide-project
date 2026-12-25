const $=s=>document.querySelector(s);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const bossUrl=o=>'awake/index.html#/boss/'+o.id;
$('#ask').href=SITE.youtube;

/* ขบวนบอส: ใส่ 2 ชุดต่อกันเพื่อให้วนได้ไม่สะดุด */
[0,1].forEach(n=>BOSSES.forEach(o=>{
 const a=el('a');a.href=bossUrl(o);a.title=o.name;a.setAttribute('aria-label',o.name);
 if(n){a.tabIndex=-1;a.setAttribute('aria-hidden','true')}
 const i=sprite(o,'');i.loading='eager';a.append(i);$('.walk').append(a);
}));

/* ปุ่มเลือกระบบ */
SITE.topics.forEach(t=>{
 const a=el('a'),pic=el('img'),words=el('span');a.href=t.url;pic.src='assets/img/'+t.img;pic.alt='';
 words.append(el('strong',null,t.title),t.server||'');a.append(pic,words);$('#systems').append(a);
});

/* หัวข้อและเครื่องมือ มาจาก js/site.js */
const topics=SITE.topics.map(t=>{
 const box=el('section','topic in'),head=el('div','top'),side=el('div','side'),all=el('a',null,'เปิดหน้า '+t.name),row=el('div','tools');
 all.href=t.url;side.append(el('p',null,t.desc),all);head.append(el('h2',null,t.name),side);
 const items=t.tools.map(x=>{
  const a=el('a','tool'),disc=el('span','disc '+x.color+(x.bust?' bust':'')),pic=el('img');
  a.href=x.url;pic.src='assets/img/'+x.img;pic.alt='';disc.append(pic);
  a.append(disc,el('strong',null,x.name),el('span','mu',x.desc));row.append(a);
  return{a,text:[t.name,t.server||'',x.name,x.desc,x.keys||''].join(' ').toLowerCase()};
 });
 box.append(head,row);$('#topics').append(box);
 return{box,items};
});

/* การ์ดบอส เรียงตามชั้น ตัวที่ไม่มีชั้นอยู่ท้าย */
const cards=[...BOSSES].sort((a,b)=>(a.floor??999)-(b.floor??999)||a.name.localeCompare(b.name,'en')).map(o=>{
 const a=el('a','boss'),disc=el('span','disc'),words=el('span','words');
 a.href=bossUrl(o);disc.append(sprite(o,''));
 words.append(el('span','floor',o.floor?'ชั้น '+o.floor:'เกิดในแมพ'),el('strong',null,o.name),el('span','mu','HP '+o.hp.toLocaleString()));
 a.append(disc,words);$('#rail').append(a);
 return{a,text:[o.name,o.alias,'บอส boss mvp',o.maps.map(m=>m[0]).join(' ')].join(' ').toLowerCase()};
});
const slide=d=>$('#rail').scrollBy({left:d*$('#rail').clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1);
const ends=()=>{const r=$('#rail');$('#prev').disabled=r.scrollLeft<8;$('#next').disabled=r.scrollLeft+r.clientWidth>r.scrollWidth-8};
$('#rail').onscroll=ends;addEventListener('resize',ends);

function filter(){
 const words=$('#find').value.trim().toLowerCase().split(/\s+/).filter(Boolean);let first=null;
 const pass=list=>list.filter(({a,text})=>{const hit=words.every(w=>text.includes(w));a.hidden=!hit;if(hit)first??=a;return hit}).length>0;
 topics.forEach(t=>{t.box.hidden=!pass(t.items)});
 $('#bosses').hidden=!pass(cards);
 $('#none').hidden=!!first;$('#parade').hidden=$('#good').hidden=words.length>0;
 $('#rail').scrollLeft=0;ends();
 return first;
}
$('#find').oninput=filter;
$('#find').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&$('#find').value.trim())filter()?.click()};
filter();
