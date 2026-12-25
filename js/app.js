const $=s=>document.querySelector(s);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('awake_'+k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem('awake_'+k,JSON.stringify(v))}catch(e){}};
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};

// ใส่ Discord User ID (ตัวเลขล้วน) ตรงนี้ แล้วโลโก้ Discord จะขึ้นเอง
const DISCORD_ID='';
if(DISCORD_ID){$('#discord').href='https://discord.com/users/'+DISCORD_ID;$('#discord').hidden=false}

document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('nav button,section').forEach(x=>x.classList.remove('on'));
 b.classList.add('on');$('#'+b.dataset.t).classList.add('on');document.body.dataset.tab=b.dataset.t;
});

function empty(msg){const d=el('div','empty'),i=el('img');i.alt='';i.src='assets/img/owl.webp';d.append(i,el('div','mu',msg));return d}

/* ---------- 1. Rune ---------- */
const ROUTE={red:{name:'สีแดง',p:[[487,471],[52,93],[451,45],[52,29],[103,249]]},
             blue:{name:'สีน้ำเงิน',p:[[192,423],[293,27],[33,246],[464,363],[451,263]]}};
let pick=null,done=0;
function drawMap(){
 const box=$('#mapbox');box.querySelectorAll('.pt').forEach(e=>e.remove());
 for(const c in ROUTE){
  if(pick&&c!==pick)continue;
  ROUTE[c].p.forEach(([x,y],i)=>{
   if(!pick&&i>0)return;
   const b=el('button','pt '+c,i+1);
   b.style.left=x/528*100+'%';b.style.top=y/521*100+'%';
   b.title=ROUTE[c].name+' จุดที่ '+(i+1);
   if(pick){if(i<done)b.classList.add('done');else if(i===done)b.classList.add('next')}
   b.onclick=()=>{if(!pick){pick=c;done=0}else done=(i<done)?i:i+1;drawMap()};
   box.append(b);
  });
 }
 $('#hint').textContent=!pick?'เจอจุด 1 ฝั่งไหนก่อน กดเลือกสีนั้น'
  :done>=5?ROUTE[pick].name+': ครบ 5 จุดแล้ว 🎉'
  :ROUTE[pick].name+': ไปจุดที่ '+(done+1)+' (เก็บแล้วกดที่จุด)';
}
$('#open').onclick=()=>{$('#mapcard').hidden=false;$('#mapempty').hidden=true;pick=null;done=0;$('#open').textContent='↺ กางใหม่';drawMap()};

/* ---------- 2. Text memory ---------- */
let entries=load('entries',[]),crop=load('crop',null),img=null,busy=false,worker=null,pending=false;
const cv=$('#cv'),cx=cv.getContext('2d');
$('#th').value=load('th',75);$('#auto').checked=load('auto',false);
const showTh=()=>$('#thv').textContent=$('#th').value+'%';showTh();
$('#th').oninput=()=>{showTh();save('th',+$('#th').value)};
$('#auto').onchange=()=>save('auto',$('#auto').checked);

const norm=s=>s.toLowerCase().replace(/[\u0E47-\u0E4E]/g,'').replace(/[^a-z0-9\u0E00-\u0E46]/g,'');
function grams(s){const m=new Map();for(let i=0;i<s.length-1;i++){const g=s.substr(i,2);m.set(g,(m.get(g)||0)+1)}return m}
function similar(a,b){
 a=norm(a);b=norm(b);
 if(a===b)return 1;
 if(a.length<2||b.length<2)return 0;
 const A=grams(a),B=grams(b);let n=0;
 for(const[g,c]of A)n+=Math.min(c,B.get(g)||0);
 const dice=2*n/(a.length+b.length-2);
 const lo=Math.min(a.length,b.length),hi=Math.max(a.length,b.length);
 // รูปที่แคปได้ไม่ครบ: ถ้ายาวใกล้กันพอ ดูว่าอันสั้นอยู่ในอันยาวแค่ไหน
 return lo/hi>=0.7?Math.max(dice,n/(lo-1)*0.95):dice;
}
$('#common').value=load('common','เริ่มทำบททดสอบได้\nคำพยากรณ์ของเจ้าคือ\nต้องการที่อ่านมันหรือไม่');
$('#common').oninput=()=>save('common',$('#common').value);
// ตัดประโยคประจำออก โดยเผื่อ OCR อ่านเพี้ยนเล็กน้อย
function core(s){
 let t=norm(s);
 for(const p of $('#common').value.split('\n').map(norm).filter(p=>p.length>=4)){
  let best=0.7,at=-1,len=0;
  for(let L=p.length-2;L<=p.length+2;L++)for(let i=0;i+L<=t.length;i++){const sc=similar(t.substr(i,L),p);if(sc>best){best=sc;at=i;len=L}}
  if(at>=0)t=t.slice(0,at)+t.slice(at+len);
 }
 return t;
}
const tidy=s=>s.split('\n').filter(l=>/[\u0E00-\u0E7Fa-zA-Z0-9]{4,}/.test(l)).join('\n').replace(/([\u0E00-\u0E7F])[ \t]+(?=[\u0E00-\u0E7F])/g,'$1').replace(/\u0E4D\u0E32/g,'\u0E33').replace(/\n{2,}/g,'\n').trim();

function paint(sel){
 if(!img)return;
 cx.drawImage(img,0,0);
 const r=sel||crop;
 if(r){cx.strokeStyle='#ff5c93';cx.lineWidth=Math.max(2,cv.width/300);cx.strokeRect(r[0]*cv.width,r[1]*cv.height,r[2]*cv.width,r[3]*cv.height)}
}
function setImage(file){
 if(!file||!file.type.startsWith('image/'))return;
 const i=new Image();
 i.onload=()=>{URL.revokeObjectURL(i.src);img=i;cv.width=i.width;cv.height=i.height;cv.style.display='block';paint();
  pending=true;$('#verdict').style.display='none';$('#status').textContent='ได้รูปแล้ว กด Enter เพื่ออ่าน';
  if($('#auto').checked)run()};
 i.src=URL.createObjectURL(file);
}
const onOcr=()=>$('#ocr').classList.contains('on');
document.addEventListener('paste',e=>{
 if(!onOcr())return;
 const it=[...e.clipboardData.items].find(x=>x.type.startsWith('image/'));
 if(it){e.preventDefault();setImage(it.getAsFile())}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&onOcr()){e.preventDefault();if(pending)run()}});
$('#drop').onclick=()=>$('#file').click();
$('#file').onchange=e=>{setImage(e.target.files[0]);e.target.value=''};
['dragover','dragleave','drop'].forEach(t=>$('#drop').addEventListener(t,e=>{
 e.preventDefault();$('#drop').classList.toggle('over',t==='dragover');
 if(t==='drop')setImage(e.dataTransfer.files[0]);
}));
let start=null,sel=null;
const at=e=>{const r=cv.getBoundingClientRect();return[Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))]};
cv.onpointerdown=e=>{start=at(e);sel=null;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!start)return;const p=at(e);sel=[Math.min(p[0],start[0]),Math.min(p[1],start[1]),Math.abs(p[0]-start[0]),Math.abs(p[1]-start[1])];paint(sel)};
cv.onpointerup=()=>{if(sel&&sel[2]>0.03&&sel[3]>0.03){crop=sel;save('crop',crop);pending=true;$('#status').textContent='ตั้งกรอบแล้ว กด Enter เพื่ออ่าน'}start=sel=null;paint()};
$('#nocrop').onclick=()=>{crop=null;save('crop',null);pending=!!img;paint()};

function prep(){
 const r=crop||[0,0,1,1];
 const w=r[2]*img.width,h=r[3]*img.height;
 const k=Math.min(2,Math.max(1,800/w)); // ขยายมากไปสระ/วรรณยุกต์จะอ่านเพี้ยน
 const c=document.createElement('canvas');c.width=Math.round(w*k)+40;c.height=Math.round(h*k)+40;
 const x=c.getContext('2d');x.imageSmoothingQuality='high';
 x.drawImage(img,r[0]*img.width,r[1]*img.height,w,h,20,20,c.width-40,c.height-40);
 const d=x.getImageData(20,20,c.width-40,c.height-40),p=d.data;
 let sum=0;for(let i=0;i<p.length;i+=4){const g=.299*p[i]+.587*p[i+1]+.114*p[i+2];p[i]=p[i+1]=p[i+2]=g;sum+=g}
 const darkBg=sum/(p.length/4)<115; // พื้นมืดตัวอักษรสว่าง ให้กลับสี
 if(darkBg)for(let i=0;i<p.length;i+=4)p[i]=p[i+1]=p[i+2]=255-p[i];
 x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.putImageData(d,20,20);
 return c;
}
async function run(){
 if(!img||busy)return;
 busy=true;pending=false;$('#go').disabled=true;$('#verdict').style.display='none';
 const current=img;
 try{
  $('#status').textContent=worker?'กำลังอ่าน…':'กำลังโหลดตัวอ่านภาษาไทย (ครั้งแรกอาจนานหน่อย)…';
  if(typeof Tesseract==='undefined')throw new Error('โหลดตัวอ่านไม่ได้ เช็กอินเทอร์เน็ตแล้วรีเฟรชหน้า');
  if(!worker)worker=await Tesseract.createWorker(['tha','eng']);
  $('#status').textContent='กำลังอ่าน…';
  const {data}=await worker.recognize(prep());
  const text=tidy(data.text);
  if(core(text).length<6){$('#status').textContent='อ่านข้อความไม่ได้ ลองลากกรอบครอบเฉพาะข้อความ แล้วกด Enter อีกครั้ง';pending=true;return}
  let best=0,no=0;
  entries.forEach((e,i)=>{const s=similar(core(text),core(e.text));if(s>best){best=s;no=i+1}});
  const skip=best*100>=+$('#th').value;
  entries.push({text,skip,match:skip?no:0,score:Math.round(best*100)});save('entries',entries);
  const v=$('#verdict');v.style.display='block';v.className=skip?'skip':'read';
  v.textContent='';
  const pic=el('img');pic.alt='';pic.src=skip?'assets/img/no.webp':'assets/img/yes.webp';
  const head=el('div','head');head.append(pic,el('span',null,skip?'ข้าม':'อ่าน'));v.append(head);
  v.append(el('small',null,skip?`คล้ายรอบที่ ${no} อยู่ ${Math.round(best*100)}%`:no?`ยังไม่ซ้ำ (ใกล้สุด ${Math.round(best*100)}%)`:'อันแรกของ Session'));
  v.append(el('div','got',text));
  $('#status').textContent='วางรูปถัดไปได้เลย';
  renderList();
 }catch(err){$('#status').textContent=/Worker/.test(err.message||err)?'หน้านี้ไม่ยอมให้ตัวอ่านทำงาน ให้ดาวน์โหลดไฟล์ แล้วเปิดจากเครื่องด้วย Chrome':'ผิดพลาด: '+(err.message||err);pending=true}
 finally{busy=false;$('#go').disabled=false;if(img!==current){pending=true;if($('#auto').checked)run()}}
}
$('#go').onclick=()=>{$('#go').blur();run()};
function renderList(){
 $('#cnt').textContent=entries.length;
 const L=$('#list');L.textContent='';
 if(!entries.length)L.append(empty('ยังไม่มี Text ใน Session นี้ วางรูปแรกได้เลย'));
 for(let i=entries.length-1;i>=0;i--){
  const e=entries[i],d=el('div','entry'),x=el('button',null,'ลบ');
  x.onclick=()=>{entries.splice(i,1);save('entries',entries);renderList()};
  d.append(x,el('span','badge '+(e.skip?'skip':'read'),(e.skip?'ข้าม':'อ่าน')),' รอบที่ '+(i+1)+'\n'+e.text);
  L.append(d);
 }
}
$('#clear').onclick=()=>{if(entries.length&&!confirm('ล้าง Text ทั้งหมดใน Session นี้?'))return;
 entries=[];save('entries',entries);renderList();$('#verdict').style.display='none';$('#status').textContent='เริ่ม Session ใหม่แล้ว'};
renderList();

/* ---------- 3. Boss ---------- */
const B=BOSS_DATA.split('\n').map(l=>{const[name,alias,floor,lv,hp,race,ele,size,id,maps]=l.split('|');
 return{name,alias,floor:floor==='-'?null:+floor,lv,hp:+hp,race,ele,size,id,maps:maps?maps.split(';').map(m=>m.split(':')):[]}}).sort((a,b)=>a.name.localeCompare(b.name,'en'));
let notes=load('notes',{}),openBoss=null;
function detail(o){
 const d=el('div','info detail');
 d.append(el('b',null,o.name+(o.alias?' ('+o.alias+')':'')),
  el('div',null,`Lv ${o.lv} · HP ${o.hp.toLocaleString()} · ${o.race} · ${o.ele} · ${o.size}`));
 const lanes=el('div','lanes'),f=el('div','lane'),m=el('div','lane');
 f.append(el('div','mu','🗼 บน 100 ชั้น'),el('div','big',o.floor?'ชั้น '+o.floor:'ไม่ปรากฏบนร้อยชั้น'));
 if(['Deviling','Ghostring','Angeling','Arc Angeling','Pharaoh','Phreeoni'].includes(o.name))
  f.append(el('div','mu','ไม่อยู่ในประกาศ MVP แต่ฐานข้อมูล Pre-Re ระบุว่าพบในหอคอย (ไม่บอกชั้น)'));
 m.append(el('div','mu','🗺️ แมพ'));
 o.maps.forEach(([map,min])=>{const r=el('div','mapitem');r.append(el('code',null,map),el('span','mu',min?' เกิดใหม่ '+min+' นาที':''));
  if(/^[a-z_0-9]+$/.test(map)){
   const link=el('a');link.href='https://ratemyserver.net/npc_shop_warp.php?map='+map+'&re_mob=0';link.target='_blank';link.rel='noopener';
   const pic=el('img','mini');pic.alt='minimap '+map;pic.referrerPolicy='no-referrer';
   pic.onerror=()=>{link.className='mu';link.textContent='โหลดรูปไม่ได้ กดเพื่อดูแผนที่ ↗'};
   pic.src='https://file5s.ratemyserver.net/maps_xl/'+map+'.gif';
   link.append(pic);r.append(link);
  }
  m.append(r)});
 if(!o.maps.length)m.append(el('div',null,['Entweihen Crothen','Naght Sieger'].includes(o.name)?'พบใน Endless Tower เท่านั้น':'ไม่มีแมพประจำในฐานข้อมูล'));
 lanes.append(f,m);
 const a=el('a','mu','ดูข้อมูลเต็ม / ของดรอป ↗');a.href='https://ratemyserver.net/index.php?page=mob_db&mob_id='+o.id;a.target='_blank';a.rel='noopener';
 const n=el('input');n.type='text';n.placeholder='จดเพิ่ม/แก้จุดเกิดของเซิร์ฟเรา';n.value=notes[o.name]||'';
 n.oninput=()=>{notes[o.name]=n.value;save('notes',notes)};
 d.append(lanes,a,n);return d;
}
function renderBoss(){
 const q=$('#q').value.trim().toLowerCase(),box=$('#bosses');box.textContent='';
 const list=B.filter(o=>!q||[o.name,o.alias,o.floor?'ชั้น '+o.floor:'',o.maps.map(x=>x[0]).join(' '),notes[o.name]||''].join(' ').toLowerCase().includes(q));
 let shown=null;
 list.forEach((o,i)=>{
  const btn=el('button','bn'+(openBoss===o.name?' on':''));
  btn.append(el('span',null,o.name),el('small',null,o.floor?o.floor+'F':''));
  btn.onclick=()=>{openBoss=openBoss===o.name?null:o.name;renderBoss()};
  box.append(btn);
  if(openBoss===o.name)shown=o;
  if(shown&&(i%2===1||i===list.length-1)){box.append(detail(shown));shown=null}
 });
 if(!list.length)box.append(empty('ไม่เจอบอสที่ค้นหา ลองพิมพ์ชื่อสั้นลง'));
}
$('#q').oninput=renderBoss;renderBoss();
