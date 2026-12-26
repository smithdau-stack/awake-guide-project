/* ข้อมูลกลางของทั้งเว็บ: เพิ่มหัวข้อหรือเครื่องมือใหม่ที่ไฟล์นี้ไฟล์เดียว
   title, server, img ของหัวข้อ ใช้กับปุ่มเลือกระบบบนหน้าแรก
   color เลือกได้: mint, lav, pink, butter, sky
   bust:true ใช้กับรูปครึ่งตัว ให้รูปชิดขอบล่างของวงกลม */
const SITE={
 youtube:'https://www.youtube.com/@LazyOnionn',
 discordId:'', // Discord User ID (ตัวเลขล้วน) ใส่แล้วโลโก้ Discord จะขึ้นเอง
 gtm:'GTM-TNWLGZLB', // Google Tag Manager (ส่งต่อเข้า GA4 G-39FZJGHG3G ให้เอง) เว้นว่าง = ไม่เก็บสถิติ
 topics:[
  {name:'Awake',title:'ตัวช่วยทำ Awake',server:'Server Baphomet ROC',img:'wave.webp',desc:'ตัวช่วยทำเควสและข้อมูลบอส',url:'awake/index.html',tools:[
   {name:'ตามหารูน',desc:'กางแผนที่ แล้วไล่เก็บทีละจุดตามเส้นแดงหรือน้ำเงิน',url:'awake/index.html#/rune',img:'rune.webp',bust:true,color:'mint',keys:'rune map แผนที่ เควส'},
   {name:'จำ Text',desc:'วางรูปแคป แล้วเช็กว่าข้อความนี้เคยเจอหรือยัง',url:'awake/index.html#/ocr',img:'scholar.webp',bust:true,color:'lav',keys:'ocr อ่านรูป ข้อความ ซ้ำ เควส คำพยากรณ์'},
   {name:'สมุดบอส',desc:'ดูชั้น แมพ และเวลาเกิดของบอสแต่ละตัว',url:'awake/index.html#/boss',img:'knight.webp',color:'pink',keys:'boss mvp endless tower ร้อยชั้น minimap'},
  ]},
 ],
};

/* แถบบน: หน้าย่อยใส่ data-root (ทางกลับหน้าแรก) และ data-page (ชื่อหัวข้อ) ที่ <html> */
(()=>{
 const {root='',page}=document.documentElement.dataset;
 const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e};
 const icon=(cls,href,label,path)=>{const a=make('a',cls);a.href=href;a.target='_blank';a.rel='noopener';a.title=label;a.setAttribute('aria-label',label);
  a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';return a};
 const top=make('header','topbar'),bar=make('div','bar'),menu=make('div','menu'),home=make('a','home'),logo=make('img',''),contact=make('div','contact','แจ้งบัค');
 home.href=root+'index.html';logo.src=root+'assets/img/mascot.webp';logo.alt='';home.append(logo,'LazyOnion');bar.append(home);
 menu.setAttribute('role','navigation');menu.setAttribute('aria-label','หัวข้อ');
 for(const t of SITE.topics){const a=make('a','',t.name);a.href=root+t.url;if(t.name===page)a.setAttribute('aria-current','page');menu.append(a)}
 bar.append(menu);
 contact.append(icon('yt',SITE.youtube,'YouTube LazyOnion','M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'));
 if(SITE.discordId)contact.append(icon('dc','https://discord.com/users/'+SITE.discordId,'Discord LazyOnion','M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z'));
 bar.append(contact);top.append(bar);document.body.prepend(top);
})();

/* สถิติผู้ใช้: โหลด Google เมื่อผู้ใช้กดยอมรับเท่านั้น และไม่นับตอนเปิดจากเครื่องตัวเอง
   ห้ามส่งรูป ข้อความที่อ่านได้ คำค้น หรือโน้ตของผู้ใช้เข้า track() */
const track=(()=>{
 const KEY='lazyonion_consent',local=/^(localhost|127\..*|\[::1\]|)$/.test(location.hostname);
 const get=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
 const set=v=>{try{localStorage.setItem(KEY,v)}catch(e){}};
 const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e};
 if(!SITE.gtm)return()=>{};
 window.dataLayer=window.dataLayer||[];
 let on=false,bar=null;
 function gtag(){dataLayer.push(arguments)}
 function start(){
  if(on||local)return;
  on=true;
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('js',new Date());
  dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
  const s=make('script','');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+SITE.gtm;document.head.append(s);
 }
 function choose(yes){
  set(yes?'yes':'no');bar?.remove();bar=null;
  if(yes)return start();
  // ถอนความยินยอม: ลบคุกกี้ของ Google Analytics แล้วโหลดหน้าใหม่ให้หยุดเก็บทันที
  document.cookie.split('; ').map(c=>c.split('=')[0]).filter(n=>/^_ga/.test(n)).forEach(n=>['','; domain='+location.hostname].forEach(d=>{document.cookie=n+'=; path=/; max-age=0'+d}));
  if(on)location.reload();
 }
 function ask(){
  if(bar)return;
  bar=make('div','consent');bar.setAttribute('role','region');bar.setAttribute('aria-label','ขอความยินยอมเรื่องคุกกี้');
  const no=make('button','','ไม่ยอมรับ'),yes=make('button','','ยอมรับ');
  no.onclick=()=>choose(false);yes.onclick=()=>choose(true);
  bar.append(make('p','','ขอใช้คุกกี้ Google Analytics เพื่อดูว่าคนใช้เครื่องมือไหนบ้าง ไม่ส่งรูปหรือข้อความที่คุณแคปมาให้ Google'),no,yes);
  document.body.append(bar);
 }
 const again=make('button','cookies','ตั้งค่าคุกกี้');again.onclick=ask;document.body.append(again);
 if(get()==='yes')start();else if(get()!=='no')ask();
 // GTM จำค่าเดิมใน dataLayer ไว้ ต้องล้างทุกครั้ง ไม่งั้นค่าจะติดไปกับเหตุการณ์ถัดไป
 // เพิ่มเหตุการณ์หรือ parameter ใหม่ ต้องเพิ่มใน GTM (Trigger, Variable, Tag) ด้วย
 return(event,data)=>{if(on)dataLayer.push({tool:undefined,route:undefined,result:undefined,boss_name:undefined,...data,event})};
})();
