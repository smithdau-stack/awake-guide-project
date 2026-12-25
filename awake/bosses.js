// ชื่อ|ชื่ออื่น|ชั้น|Lv|HP|เผ่า|ธาตุ|ขนาด|MobID|แมพ:นาที;...
const BOSS_DATA=`Lady Tanee||40|89|493000|Plant|Wind 3|Large|1688|ayo_dun02:420-430
Mistress||5|74|212000|Insect|Wind 4|Small|1059|mjolnir_04:120-130
Tao Gunka||60|70|193000|Demon|Neutral 3|Large|1583|beach_dun:300-310
White Lady|Bacsojin|50|85|253221|Demi-Human|Wind 3|Large|1630|lou_dun03:117-127
Doppelganger||10|72|249000|Demon|Shadow 3|Medium|1046|gef_dun02:120-130;gld_dun02:480-490
Orc Lord||15|74|783000|Demi-Human|Earth 4|Large|1190|gef_fild10:120-130
Golden Thief Bug||90|64|126000|Insect|Fire 2|Large|1086|prt_sewb4:60-70
Garm|Hatii|55|73|197000|Brute|Water 4|Large|1252|xmas_fild01:120-130
Dracula||30|85|320096|Demon|Shadow 4|Large|1389|gef_dun01:60-70
Orc Hero||20|77|585700|Demi-Human|Earth 2|Large|1087|gef_fild14:60-70;gef_fild02:1440-1450
Samurai Specter|Incantation Samurai|-|71|218652|Demi-Human|Shadow 3|Large|1492|ama_dun03:91-101
Evil Snake Lord||50|73|254993|Brute|Ghost 3|Large|1418|gon_dun03:94-104
Drake||45|70|326666|Undead|Undead 1|Medium|1112|treasure02:120-130
Pharaoh||-|93|445997|Demi-Human|Shadow 3|Large|1157|in_sphinx5:60-70
Stormy Knight||55|77|240000|Formless|Wind 4|Large|1251|xmas_dun02:60-70
Dark Lord||70|80|720000|Demon|Undead 4|Large|1272|gl_chyard:60-70;gld_dun04:480-490
Eddga||15|65|152000|Brute|Fire 1|Large|1115|pay_fild11:120-130;gld_dun01:480-490
Phreeoni||-|69|188000|Brute|Neutral 3|Large|1159|moc_fild17:120-130
Turtle General||35|97|320700|Brute|Earth 2|Large|1312|tur_dun04:60-70
Deviling||-|31|64500|Demon|Shadow 4|Medium|1582|pay_fild04:120-180;yuno_fild03:60-90
Ghostring|Ghosting|-|18|73300|Demon|Ghost 4|Medium|1120|pay_fild04:60-90;prt_maze03:113-170;treasure02:33-53;gld_dun04:240-360
Angeling||-|20|55000|Angel|Holy 4|Medium|1096|pay_fild04:60-90;xmas_dun01:60-90;yuno_fild03:60-90
Arc Angeling|Archangeling|-|60|79523|Angel|Holy 3|Medium|1388|yuno_fild05:60-63`;

const BOSSES=BOSS_DATA.split('\n').map(l=>{const[name,alias,floor,lv,hp,race,ele,size,id,maps]=l.split('|');
 return{name,alias,floor:floor==='-'?null:+floor,lv,hp:+hp,race,ele,size,id,maps:maps?maps.split(';').map(m=>m.split(':')):[]}});
// GIF บอสจาก RateMyServer ถ้าโหลดไม่ได้ให้ซ่อนรูป
function sprite(o,cls){
 const i=document.createElement('img');i.className=cls;i.alt='';i.loading='lazy';i.referrerPolicy='no-referrer';
 i.onerror=()=>{i.style.visibility='hidden'};
 i.src='https://file5s.ratemyserver.net/mobs/'+o.id+'.gif';return i;
}
