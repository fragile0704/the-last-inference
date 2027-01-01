let g=view.getContext('2d'),seed=1,scale=2
const sin=Math.sin,cos=Math.cos,round=Math.round,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rand()*a.length)]
const ink='#101c25',edge='#8c9690',wood='#82543c',dark='#362b2d',paperC='#e1d5ac',mint='#84d6c6',gold='#ffd08a'
function R(x,y,w,h,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))}
function line(x,y,a,b,c,w=1){let n=Math.max(Math.abs(x-a),Math.abs(y-b),1);for(let i=0;i<=n;i++)R(x+(a-x)*i/n,y+(b-y)*i/n,w,w,c)}
function oval(x,y,w,h,c){for(let j=-h;j<=h;j++){let v=round(Math.sqrt(1-(j/h)**2)*w);R(x-v,y+j,2*v+1,1,c)}}
function glow(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');R(x-r,y-r,2*r,2*r,a)}
function txt(x,y,s,c,size=7){g.fillStyle=c;g.font='bold '+size+'px monospace';g.textAlign='center';g.fillText(s,x,y)}
function slab(x,y,w,h,c,side,top,d=5){
 R(x-1,y-d-1,w+2,h+d+2,ink);R(x,y-d,w,d,top);R(x,y,w,h,c);R(x+w-4,y,4,h,side);R(x,y,w,1,'#ffecbe66');R(x,y+h-2,w,2,'#12181e66')
}
function pane(x,y,w,h,day){
 R(x-4,y-4,w+8,h+9,'#15222d');R(x,y,w,h,day?'#badbde':'#456881')
 for(let i=0;i<w;i+=9){
 let a=rand()*h*.62+5;R(x+i,y+h-a,9,a,day?'#8babb8':'#294254')
 for(let j=3;j<a;j+=5)R(x+i+2,y+h-a+j,4,2,rand()<.14?'#f1c78d':'#7798a84a')
 }
 for(let j=0;j<w;j++){let a=rand()*w;R(x+a,y+rand()*(h-5),1,rand()*5,'#c7eaf13d')}
 for(let a=1;a<w;a+=18){R(x+a,y,3,h,'#142933');R(x+a+3,y,1,h,'#8ba4a6')}
 R(x,y+h*.54,w,3,'#1c3038');slab(x-4,y+h+2,w+8,3,'#364755',ink,'#75888a',3)
}
function plant(x,y,h,alive){
 slab(x-7,y-10,15,10,'#925944','#653e38','#c17b57',3);R(x-8,y-10,17,2,'#ebb783');R(x-6,y-12,13,2,dark)
 for(let j=0;j<14;j++){
 let a=x+(rand()-.5)*27,b=y-12-rand()*h
 line(x,y-12,a,b,alive?'#659070':'#926844')
 line(a,b,a+(a<x?-4:4),b+3,alive?pick(['#80ab73','#416854','#395946','#71965a']):pick(['#725645','#a7824f']),alive?3:2);R(a,b,3,1,alive?'#a1bb77':'#cca271')
 }
}
function roomArt(room){
 let {r}=room,day=r===9,garden=r===6,can=document.createElement('canvas');can.width=W;can.height=H
 let old=g;g=can.getContext('2d');seed=r*333+27
 let floor=['#554944','#485353','#3a5058','#58433f','#594c42','#524138','#354b4a','#34434e','#4c4141','#a88566'][r]
 R(0,0,W,H,floor)
 let step=garden?26:r===7?30:10
 for(let y=70;y<H;y+=step){
 for(let x=-rand()*60;x<W;){
 let w=step===10?43+rand()*95:48
 R(x,y,w,step,rand()<.45?'#121e2820':'#fad49809');R(x,y,w,1,'#11161d68');R(x,y+1,w,1,'#ffe3bd18');R(x,y,1,step,'#15192188')
 for(let i=0;i<10;i++)R(x+rand()*w,y+rand()*step,rand()*17,1,rand()<.5?'#13192426':'#eecfb41c')
 x+=w}
 }
 for(let j=0;j<160;j++){let x=rand()*W,y=78+rand()*323;oval(x,y,round(rand()*14),1+round(rand()*5),'#101a221c');R(x,y,2,1,'#eed29836')}
 R(0,0,W,74,day?'#bfb899':garden?'#304845':'#354249')
 for(let j=0;j<6;j++)for(let x=-j%2*12;x<W;x+=24){R(x,j*12,23,11,rand()<.52?'#12233242':'#b9816020');R(x,j*12,23,1,'#dcd9b01c')}
 R(0,66,W,8,ink);R(0,66,W,2,'#746354')
 for(let x of [32,158,335,462]){
 pane(x,10,81,48,day)
 let a=g.createLinearGradient(0,72,0,180);a.addColorStop(0,day?'#fffac673':'#80cfff37');a.addColorStop(1,'#91ceff00')
 for(let i=0;i<4;i++)R(x+i*21,74,17,111,a)
 }
 for(let x of [0,125,240,317,443,563]){
 slab(x,4,13,71,'#563e34','#372e2c','#997359')
 for(let j=0;j<14;j++)R(x+rand()*9,rand()*60,1,rand()*16,'#e1a07135')
 for(let y of [10,56]){R(x-2,y,17,6,'#223038');R(x,y+1,2,2,edge);R(x+10,y+1,2,2,edge)}
 }
 R(0,0,W,8,ink);R(0,3,W,2,'#8a6954')
 if(room.oy&&r!==9){R(256,0,64,78,ink);R(259,0,58,79,floor);for(let y=0;y<77;y+=8)R(259,y,58,2,'#1a28316b');R(263,61,50,1,gold)}
 else{R(254,17,62,38,'#1d3036');txt(285,40,['STORE','INDEX','NODE'][layout.indexOf(r)]||'OpenAI',paperC,10)}
 for(let x of [0,W-11]){
 for(let [y,h] of [[74,119],[260,140]]){R(x,y,11,h,ink);R(x+2,y,6,h,'#60483b');R(x+3,y,1,h,'#ab8364')}
 if(r===9||!x&&!room.ox||x&&room.ox===1152)R(x,188,11,80,ink)
 }
 R(0,391,256,9,ink);R(320,391,256,9,ink)
 if(r===9||room.oy===800&&r!==0)R(256,391,64,9,ink)
 for(let x of [22,548]){
 if(garden||day||r===4||r===0)plant(x,105,46,garden||day)
 else if([5,7,8].includes(r))casework(x,100,35,r===7)
 }
 for(let x of [133,447]){R(x-6,43,12,6,ink);R(x-5,45,10,3,gold);glow(x,48,52,'#ffb05269')}
 if(r===7||r===2){for(let x of [20,452])for(let i=0;i<3;i++)casework(x+i*36+16,88,34,r===7)}
 if(r===5||r===8)for(let x of [50,120,190,375,445,515])casework(x,85,62,false)
 if(garden){
 for(let x=14;x<560;x+=14)if(Math.abs(x-288)>48)plant(x,80,61,true)
 for(let j=0;j<57;j++){let x=rand()*W,y=rand()*H;oval(x,y,12,3,'#7096a33d');R(x,y,9,1,'#a2c2d657')}
 }
 if([0,3,4,9].includes(r)){
 let x=r===4?300:80,y=189
 R(x,y,198,85,'#29222a80');R(x+2,y+2,194,81,r===9?'#6f9082':'#5e3937')
 for(let i=0;i<4;i++){R(x+6,y+5+i*24,186,1,'#c89e6750')}
 for(let j=0;j<185;j+=6)for(let a of [9,74])R(x+7+j,y+a,3,2,'#c8956188')
 for(let j=0;j<350;j++)R(x+rand()*195,y+rand()*82,4,1,'#141a2526')
 }
 dressing(room);for(let o of room.list){let {x,y,w}=o;x-=room.ox;y-=room.oy
 if(!o.flat&&!staffSet.has(o.i)){oval(x+3,y-3,w/2+8,11,'#08101b55');oval(x,y-3,w/2+2,7,'#070d1877')}
 }
 if(!day)for(let i=0;i<45;i++){let x=rand()*W,y=82+rand()*300;R(x,y,3,2,garden?'#b18a57':'#998672');R(x+2,y-1,2,1,dark)}
 g=old;room.can=can
}
function casework(x,y,w,server){
 slab(x-w/2,y-49,w,49,server?'#253844':'#68503e',dark,edge)
 for(let j=0;j<3;j++){
 R(x-w/2+3,y-46+j*15,w-7,12,ink)
 for(let i=4;i<w-7;i+=4){
 if(server){R(x-w/2+i,y-43+j*15,2,1,rand()<.6?mint:gold);R(x-w/2+i,y-39+j*15,2,3,'#344757')}
 else{let h=5+rand()*6;R(x-w/2+i,y-34+j*15-h,3,h,pick(['#8b5441','#b4895d','#507676','#b9ac86','#546485']));R(x-w/2+i,y-37+j*15,3,1,'#ffe7b277')}
 }}
}
function desk(x,y,w,metal=false){
 let face=metal?'#485866':'#704933',top=metal?'#899993':'#a37550'
 for(let a of [x-w/2+2,x+w/2-7]){R(a-1,y-20,7,21,ink);R(a,y-20,3,19,face)}
 slab(x-w/2,y-14,w,6,face,dark,top,15)
 for(let j=0;j<26;j++)R(x-w/2+rand()*(w-8),y-27+rand()*12,rand()*8,1,rand()>.5?'#35232c38':'#ffe6b338')
 R(x-w/2,y-29,w,1,'#ffedb692')
}
function sheet(x,y,w=13,h=10,c=paperC){R(x,y,w,h,'#251d29');R(x-1,y-1,w,h,c);for(let i=1;i<h-2;i+=3)R(x+1,y+i,w-4-rand()*3,1,'#62584e99')}
function monitor(x,y){
 R(x-7,y-2,14,2,ink);R(x-2,y-7,4,6,'#425560');slab(x-16,y-26,33,21,'#344957',ink,edge,2);R(x-15,y-24,29,16,'#122d36')
 for(let j=0;j<5;j++)R(x-13,y-22+j*3,rand()*19+3,1,j===2?gold:mint)
 R(x-12,y+1,24,5,ink);for(let i=-10;i<11;i+=3)R(x+i,y+2,2,2,edge)
}
function person(x,y,id=0,dir=0,walk=0,phase=0,act='',amount=0,mood='',cloth=null){
 g.save();g.translate(round(x),round(y));if(dir<0)g.scale(-1,1)
 let side=Math.abs(dir),back=side>=3,profile=side===2,s=sin(phase)*Math.min(1,walk),b=round(Math.abs(s)*1.6+sin(t*3+id)*.55),sit=act==='sit'||act==='type'||act==='wake',lean=act==='bend'||act==='wake'?amount:0
 let coat=['#597692','#b76a48','#639586','#9a798c'][id],hi=['#93adc0','#eca569','#9eb893','#d8a994'][id],shade=['#324864','#7a4139','#365756','#593e5a'][id],hair=['#39262a','#232131','#794134','#443630'][id],shine=['#7b5040','#55506a','#b77044','#796453'][id],skin=id===3?'#c68660':'#edb084'
 if(id>=4){[coat,hi,shade,hair,shine]=outfits[id-4]}
 if(cloth){coat=cloth;hi='#efdcb7';shade=ink}
 oval(0,-1,10,3,'#0b121976')
 for(let j of [-1,1]){
 let a=j*(profile?1:3)+s*j*(profile?5:1),v=round(-Math.max(0,s*j)*3+(sit?-2:0))
 line(j*2,-11,a,v-4,ink,5);R(a-1,v-8,3,6,'#324053');R(a-2,v-3,6,3,ink);R(a-1,v-3,4,1,'#977465');R(a-1,v-1,5,1,'#ccb997')
 }
 g.translate(walk>1.2&&profile?2:0,round(-b+(sit?5:0)+lean*3-(id===1?2:0)))
 R(-7,-21,14,13,ink);R(-6,-21,12,11,shade);R(-6,-21,11,9,coat);R(-5,-21,9,1,hi);R(-5,-17,1,4,hi)
 if(id<4&&!cloth){
 if(!back){R(profile?3:-2,-21,profile?2:4,9,'#e4d6bb');line(-4,-21,2,-14,ink);R(1+round(s),-15,4,4,ink);R(1+round(s),-15,3,3,paperC);R(1+round(s),-15,3,1,mint)}
 line(5,-21,-5,-11,'#543936',2);R(-8,-15,7,7,dark);R(-7,-14,5,5,'#8e5637');R(-7,-14,5,2,'#d7985d')
 }
 if(id===5&&!back){
  let k=profile?3:0
  R(k-2,-21,5,11,'#43706d');line(k-4,-20,k-2,-11,hi);line(k+4,-20,k+3,-11,hi);R(k+2,-12,1,2,gold)
 }
 if(id===8){for(let k=-5;k<6;k+=2)R(k,-20,1,10,'#d3ccbf');R(-5,-22,10,3,hi)}
 if(id===9&&!back){
  let k=profile?3:0
  line(k-4,-21,k-1,-17,shade,2);line(k+3,-21,k+1,-17,shade,2);R(k,-17,1,1,paperC);R(k,-15,1,1,paperC)
 }
 if(id===10){
  for(let k=0;k<3;k++){R(-5+k*4,-20,1,11,hi);R(-6,-19+k*4,12,1,'#7097b9')}
  if(!back)R(profile?3:0,-20,1,10,shade)
 }
 for(let j of [1,-1]){
 let reach=act==='sit'&&j===1?amount*7:act==='bend'?4:(act==='reach'||act==='open')?amount*6:act==='type'?4+sin(t*20+j):0
 let a=round(j*(profile?3:6)-s*j*(profile?6:1)+reach*(profile?1:.4)),v=round(-12-Math.abs(s)*2-reach*.85)
 line(j*(profile?2:5)-2,-20,a-2,v-2,ink,5);line(j*(profile?2:5)-1,-19,a-1,v-2,coat,3);R(a-1,v-2,3,1,hi);if(id===9)line(round((a+j*4)/2),round((v-19)/2),a,v,skin,3);R(a-1,v,3,2,skin)
 }
 g.translate((side===1||side===3?1:0)+round(lean*3),round(lean*2))
 let offs=profile?3:side===1?2:0
 R(-6,-34,12,14,ink);R(-8,-32,16,10,ink);R(-6,-35,11,2,ink);R(-4,-36,7,1,ink)
 R(-7,-32,14,10,hair);R(-5,-34,11,10,hair);R(-4,-35,6,2,hair)
 if(id===1)oval(-5,-35,4,4,hair)
 if(id===2)R(-8,-29,14,11,hair)
 if(back){R(-6,-25,12,4,hair);R(-5,-21,10,1,shine);R(-4,-23,2,2,hair);R(2,-23,2,2,hair)}
 if(!back){
 R(-5+offs,-29,11-(profile?1:0),7,skin);R(-4+offs,-22,8,2,skin);R(-5+offs,-27,1,5,'#bd7157');R(-6+offs,-25,2,3,skin)
 for(let j of profile?[1]:[-1,1]){let a=j*3+offs;R(a,-26,2,((t+id)%4.4<.16||lean>.55)?1:3,ink);R(a-1,-23,2,1,'#db876d');if(id===3){R(a-2,-27,5,1,ink);R(a-2,-24,5,1,ink)}}
 R(offs,-22,2,1,'#935347')
 }
 if(id===5){
  R(-5,-34,10,2,'#795a45');R(-4,-33,8,2,'#c38b64')
  if(!back){R(-5+offs,-31,10,4,skin);R(-4+offs,-32,8,2,skin);R(-3+offs,-32,5,1,'#f6c4a1')}
 }else{
 for(let j=-7;j<7;j+=2){let h=(back?9:4)+((j+13+id)%5);if(!back&&j>=-3)h-=2;R(j,-32,2,h,hair);R(j,-32+((j+9)%3),2,1,shine)}
 R(-4,-34,7,1,shine);R(2,-36,3,1,hair);R(4,-37,2,1,hair)
 }
 if(id===8){
  if(back)R(-7,-30,14,14,hair)
  for(let j of profile?[-1]:[-1,1]){
   for(let k=0;k<(j<0?17:12);k++){
    let x=j*(6+round(sin(k*.56+s*.6)))+round(s*k/12)
    R(x-1,-31+k,3,1,hair);if(k%6<4)R(x,-31+k,1,1,shine)
   }
  }
  line(2,-34,-6,-28,hair,3);line(1,-34,-6,-30,shine)
 }
 if(id===9){line(4,-34,-4,-30,hair,3);line(2,-34,-5,-31,shine);R(-6,-29,2,3,hair)}
 if(id===10){
  R(-5,-34,10,3,hair);R(-3,-34,5,1,shine)
  if(!back){R(-5+offs,-30,10,3,skin);R(-4+offs,-21,8,1,'#885f4d');for(let k=-4;k<=4;k+=2)R(k+offs,-22,1,1,'#aa7355')}
 }
 if([5,8,9,10].includes(id)&&!back){
  for(let j of profile?[1]:[-1,1])R(offs+j*3-1,-27,3,1,hair)
  if(id===9||id===10){R(offs-1,-22,4,1,'#854637');R(offs-2,-23,1,1,'#854637');R(offs+3,-23,1,1,'#854637')}
 }
 if(id===4){R(-10,-16,6,11,'#265185');R(-9,-16,3,1,mint);R(-7,-34,3,4,hair);R(2,-35,4,2,shine)}
 if(id===6){R(-6,-34,12,4,hair);if(!back){R(-4,-33,9,5,skin);R(-4,-23,10,3,'#72503c');R(-2,-22,5,1,dark)}}
 if(id===7){for(let i=-6;i<7;i+=3)oval(i,-34+(i%2),2,2,hair);if(!back)for(let k of [-1,1]){R(k*3-2+offs,-27,5,1,ink);R(k*3-2+offs,-24,5,1,ink);R(k*3-2+offs,-27,1,4,ink);R(k*3+2+offs,-27,1,4,ink)}}
 if(id===11){line(4,-34,-6,-29,shine,2);R(-7,-32,4,5,hair);if(!back){R(-4+offs,-21,8,1,'#97614a');R(-5+offs,-27,4,1,hair);R(2+offs,-27,4,1,hair)}R(-7,-19,2,4,hi);R(5,-19,1,4,hi)}
 if(id===2){R(-8,-33,16,4,'#b67349');R(-9,-30,18,2,'#e89e59')}
 if((mood==='worry'||mood==='angry')&&!back){
  for(let k of profile?[1]:[-1,1]){
   let x=offs+k*3;line(x-2*k,mood==='angry'?-27:-29,x+1*k,mood==='angry'?-29:-27,ink);R(x-1,-24,3,1,'#bc795f')
  }
  R(offs-1,-23,4,1,'#71342b');R(offs-2,-22,1,1,'#71342b');R(offs+3,-22,1,1,'#71342b')
 }else if(mood&&!back){
  let a=offs
  if(mood==='talk'&&sin(t*14)>0){R(a-1,-23,4,3,'#6c3234');R(a,-21,2,1,'#e3937e')}
  else{R(a-1,-22,4,1,'#883f37');R(a-2,-23,1,1,'#883f37');R(a+3,-23,1,1,'#883f37')}
  if(mood==='smile')for(let j of profile?[1]:[-1,1]){R(a+j*3,-26,2,3,skin);R(a+j*3,-26,2,1,ink);R(a+j*3-1,-25,1,1,ink);R(a+j*3,-24,2,1,'#f18c74')}
 }
 g.restore()
}
function prop(o){
 if(['guest','piano','soda'].includes(o.k))return residentProp(o)
 let {x,y,k,w,i,r}=o;seed=777+i*729
 let a=pick(['#b5604e','#d29a5a','#66948a','#6e819f','#b57a71']),metal=r===7||r===2
 if(o!==held&&!o.flat&&y>state.y&&y-state.y<62&&Math.abs(x-state.x)<w/2+6&&mode!=='home')g.globalAlpha*=.42
 if(['worker','artist','friend'].includes(k)){if(mode!=='home'&&mode!=='credits')return colleagueSprite(o,k==='friend'?1:k==='worker'?2:3);person(x,y,k==='friend'?1:k==='worker'?2:3,k==='friend'?-1:2,0,0,k==='friend'?'':'type');return}
 if(k==='door'){R(x-28,y-7,56,7,wood);R(x-25,y-6,50,2,gold);txt(x,y-10,'EXIT',gold);return}
 if(o.flat){
 if(k==='rug'){R(x-33,y-19,66,21,'#342b30');for(let j=-30;j<31;j+=3)R(x+j,y-17,2,17,'#745343');if(i===7)txt(x,y-6,'WELCOME',paperC);else{for(let j=-22;j<23;j+=7)R(x+j,y-12,4,5,'#b06945')}}
 if(k==='water'){for(let j=0;j<7;j++)oval(x-12+rand()*25,y-rand()*12,10,3,'#6795a453');R(x+sin(t)*6,y-5,10,1,'#a4cedd')}
 if(k==='drain')for(let j=-22;j<23;j+=4)R(x+j,y-12,3,10,ink)
 if(k==='leaf')for(let j=0;j<14;j++)line(x+j*2-15,y-rand()*10,x+j*2-13,y-rand()*10,j%2?a:gold,2)
 if(k==='ball')oval(x,y-4,4,3,paperC)
 return}
 if(k==='plant'||k==='pot'){plant(x,y,k==='pot'?6:29,r===6||r===9||flag('green'));return}
 if(k==='shelf'||k==='rack'){casework(x,y,w,k==='rack');return}
 if(k==='bench'||k==='chair'||k==='sofa'){
 let c=k==='sofa'?'#53756a':k==='chair'?a:'#906043'
 for(let j of [-1,1])R(x+j*(w/2-5),y-13,4,14,ink)
 slab(x-w/2,y-31,w,21,c,dark,'#bc9067');slab(x-w/2,y-10,w,6,c,dark,k==='sofa'?'#789182':'#aa7b51',10)
 for(let j of [-1,1])slab(x+j*(w/2-3)-3,y-17,6,12,c,dark,edge,9)
 if(k==='sofa'||i===32)slab(x-15,y-24,14,12,a,dark,paperC,2);return}
 if(k==='box'){for(let j=0;j<2;j++){slab(x-17+j*9,y-19-j*20,27,19,'#9b6849','#674232','#c39165',6);R(x-6+j*9,y-25-j*20,5,14,'#dbc491');R(x-15+j*9,y-10-j*20,8,5,paperC)}return}
 if(k==='glass'||k==='blind'){pane(x-30,y-54,60,48,r===9);if(k==='blind')for(let j=0;j<7;j++)R(x-30+j*4,y-56,4,55,j%2?'#965650':'#633d40');return}
 if(['board','sign','map','calendar','frame','chart','poster'].includes(k)){
 for(let v of [-1,1])R(x+v*(w/2-7),y-18,3,18,ink)
 slab(x-w/2,y-45,w,34,wood,dark,edge,3);R(x-w/2+3,y-42,w-7,27,k==='sign'?ink:paperC)
 if(k==='sign')txt(x,y-26,i===2?'OpenAI':i===56?'TIDE':'SUN VII',paperC,9)
 else if(k==='calendar'){R(x-20,y-42,40,6,a);for(let j=0;j<21;j++)R(x-18+j%7*5,y-34+4*Math.floor(j/7),3,2,j%6?a:ink)}
 else if(k==='frame'){for(let j=0;j<(i===152||i===87?6:i===144?0:i===31?1:3);j++){R(x-17+6*j,y-27,6,9,pick([a,wood,edge]));oval(x-14+j*6,y-30,3,3,'#c38d68');R(x-17+6*j,y-34,6,3,ink)}}
 else {for(let j=0;j<8;j++){let v=x-w/2+5+rand()*(w-22);line(v,y-20-rand()*16,v+10,y-20-rand()*16,j%2?ink:a)}sheet(x+5,y-40,10,9,a);sheet(x-16,y-30,9,11,gold)}
 return}
 if(k==='fridge'||k==='cabinet'){slab(x-22,y-55,44,55,k==='fridge'?edge:wood,ink,paperC,9);for(let j=0;j<3;j++){R(x-22,y-39+j*16,42,2,ink);R(x-7,y-45+j*16,14,3,dark)}sheet(x-18,y-53);return}
 if(k==='bike'){for(let j of [-1,1]){oval(x+j*15,y-11,11,10,ink);oval(x+j*15,y-11,9,8,'#465455');line(x+j*15,y-11,x-j*9,y-25,a,2)}line(x+15,y-11,x+10,y-32,edge,2);R(x-12,y-27,11,3,ink);return}
 if(k==='awning'||k==='string'||k==='chime'){
 for(let j of [-1,1])R(x+j*(w/2-3),y-47,3,47,dark)
 for(let j=0;j<w;j+=6){let v=y-46+sin(j/w*3)*7;R(x-w/2+j,v,7,2,ink);R(x-w/2+j,v+2,k==='awning'?6:3,k==='chime'?rand()*22:k==='awning'?13:4,k==='awning'&&j%4?a:gold)}return}
 desk(x,y,w,metal)
 y-=21
 if(!['pc','game','keyboard','fan','robot','lamp','light'].includes(k)){sheet(x-21,y-2,9,6,'#c2af8b');R(x+14,y+3,7,1,ink)}
 switch(k){
 case 'pc':case 'game':case 'keyboard':case 'scope':monitor(x,y);if(k==='game')R(x+5,y-14,4,4,gold);if(k==='scope')for(let j=0;j<27;j++)R(x+j-14,y-15+sin(j*.45+t)*5,1,1,mint);break
 case 'lamp':case 'light':R(x-8,y-1,16,3,dark);line(x,y,x-5,y-21,ink,3);line(x-5,y-21,x+5,y-29,edge,2);oval(x+6,y-25,8,5,'#b37641');R(x-3,y-24,19,3,(life().lights[i]||hist()&&!flag('power'))?dark:gold);break
 case 'clock':case 'fan':oval(x,y-14,15,15,ink);oval(x,y-14,13,13,k==='clock'?paperC:'#536975');for(let j=0;j<12;j++)R(x+sin(j*.524)*11,y-14+cos(j*.524)*11,1,2,ink)
 if(k==='fan')for(let j of [0,2.1,4.2])line(x-2,y-16,x-2+sin(t*2+j)*9,y-16+cos(t*2+j)*9,edge,4)
 else{let h=(flag('clock')?14:8+state.chapter)*Math.PI/6,m=flag('power')?t*.15:0;line(x,y-14,x+sin(h)*7,y-14-cos(h)*7,dark,2);line(x,y-14,x+sin(m)*10,y-14-cos(m)*10,dark)}break
 case 'umbrella':for(let j=-1;j<2;j++){line(x+6*j,y,x+12*j,y-28,ink,2);R(x+12*j,y-30,5,3,gold);line(x+6*j,y-3,x+11*j,y-22,j?a:mint,4)}slab(x-11,y-9,23,11,'#47555a',ink,edge);break
 case 'bell':oval(x,y,11,3,dark);oval(x,y-4,8,6,'#d5994c');R(x-4,y-9,4,2,gold);R(x-1,y-13,3,4,paperC);break
 case 'robot':{let h=flag('demo')?sin(t*4)*2:0;slab(x-9,y-12,18,12,edge,ink,paperC);slab(x-12,y-26+h,24,13,paperC,edge,'#fff2c4');R(x-9,y-24+h,18,7,ink);for(let j of [-1,1]){R(x+j*5,y-22+h,2,3,mint);line(x+j*10,y-11,x+j*16,y-7+j*h*5,edge,3)}break}
 case 'coffee':case 'micro':case 'printer':case 'speaker':slab(x-15,y-20,31,20,edge,dark,paperC);R(x-12,y-17,20,13,ink);R(x+10,y-15,2,3,mint);if(k==='coffee')R(x-5,y-10,8,8,paperC);break
 case 'cup':case 'can':case 'jar':case 'kettle':case 'bottle':R(x+4,y-9,5,7,edge);R(x+5,y-8,3,5,wood);slab(x-6,y-(k==='cup'?10:15),12,k==='cup'?10:15,k==='cup'?paperC:a,dark,edge,2);R(x-4,y-(k==='cup'?12:17),8,2,k==='cup'?dark:gold);if(k==='kettle')line(x-5,y-6,x-13,y-14,edge,3);break
 case 'chess':for(let j=0;j<64;j++)R(x-16+j%8*4,y-11+Math.floor(j/8)*2,4,2,(j+Math.floor(j/8))%2?dark:paperC);break
 case 'coat':case 'bag':case 'cloth':slab(x-12,y-6,24,11,a,dark,edge);for(let j=-10;j<=10;j+=5)R(x+j,y-9,2,13,'#fff9c448');break
 case 'crane':if(i===160&&state.days?.morning?.bird)break;for(let j=-10;j<=10;j++)line(x,y,x+j,y-5-Math.abs(j),paperC);line(x,y,x+3,y-19,paperC,2);break
 case 'wire':case 'phones':for(let j=0;j<26;j++)R(x+sin(j*.25)*12,y-8+cos(j*.25)*8,3,3,ink);if(k==='phones')for(let j of [-1,1])R(x+11*j-2,y-10,7,10,a);break
 case 'tray':case 'stone':case 'screw':case 'piece':slab(x-14,y-3,28,5,edge,ink,dark,8);for(let j=0;j<9;j++)oval(x+round(rand()*20)-10,y-4-round(rand()*6),2,2,pick([a,paperC,ink]));break
 case 'pen':case 'eraser':case 'button':slab(x-7,y-6,14,k==='pen'?2:6,a,dark,gold,3);break
 default:for(let j=0;j<(k==='book'?4:2);j++)sheet(x-10+rand()*6,y-6-j*3,20,11,j%2?paperC:a)
 if(k==='book'){R(x-8,y-9,1,11,dark);R(x+5,y-9,2,14,a)}
 if(k==='note'){R(x+4,y-10,10,9,gold);R(x+7,y-11,2,2,'#ac4133');R(x+6,y-6,5,1,wood)}
 if(k==='badge'||k==='card'){R(x-6,y-8,6,7,a);R(x-5,y-7,3,3,gold);if(i>=34&&i<=36)txt(x+4,y-1,'ABC'[i-34],ink,8)}
 }
}
let vw,vh,zoom=1
let signs=[]
function signAt(s,x,y){
 let el=signs[signIndex]
 if(!el){el=document.createElement('span');el.className='way';$('directions').appendChild(el);signs.push(el)}
 if(el.textContent!==s)el.textContent=s
 if(el.hidden)el.hidden=false;el.style.transform='translate3d('+x+'vw,'+y+'vh,0) translate(-50%,-70%)';signIndex++
}
let signIndex=0
// Keep the pixel grid in each layer, composite motion at display resolution.
const hero=document.createElement('canvas'),front=document.createElement('canvas')
view.after(hero,front)
hero.width=56;hero.height=64
for(const layer of [view,hero,front]){
 layer.style.willChange='transform'
 if(layer!==view)layer.style.pointerEvents='none'
}
function placeCanvas(layer,x,y,sx,sy){
 let w=layer.width*sx+'px',h=layer.height*sy+'px'
 if(layer._w!==w){layer.style.width=w;layer._w=w}
 if(layer._h!==h){layer.style.height=h;layer._h=h}
 layer.style.transform='translate3d('+x+'px,'+y+'px,0)'
}
let cameraX,cameraY,rasterTime,rasterMode,rasterLeft,rasterTop
function draw(camX=cx,camY=cy,actorX=state.x,actorY=state.y){
 cameraX=camX;cameraY=camY
 signIndex=0
 let home=mode==='home',end=mode==='credits',day=awake(),garden=state.room===6
 let sw=innerWidth,sh=innerHeight
 scale=Math.max(sh>sw?1.72:1.05,Math.min(sw/440,sh/255))*opt.zoom*(home?1.32:end?1.24-.37*Math.min(1,creditTime/32):zoom)
 if(home&&sh>sw)scale=sw/265
 vw=round(sw/scale);vh=round(sh/scale)
 let split=!home&&!end&&mode!=='wake',pad=split?5:0
 let w=vw+2*pad,h=vh+2*pad,sx=sw/vw,sy=sh/vh
 let x0=camX-vw/2,y0=camY-vh/2,left=round(cx-vw/2)-pad,top=round(cy-vh/2)-pad
 // Reuse the same 60 Hz artwork between ticks. Only the layer positions change.
 if(mode==='play'&&rasterMode===mode&&rasterTime===t&&view.width===w&&view.height===h&&left===rasterLeft&&top===rasterTop){
  for(let canvas of [view,front])placeCanvas(canvas,(left-x0)*sx,(top-y0)*sy,sx,sy)
  placeCanvas(hero,(actorX-x0-28)*sx,(actorY-y0-54)*sy,sx,sy)
  return
 }
 rasterMode=mode;rasterTime=t;rasterLeft=left;rasterTop=top
 if(hero.hidden===split)hero.hidden=front.hidden=!split
 for(let canvas of split?[view,front]:[view]){
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  placeCanvas(canvas,split?(left-x0)*sx:0,split?(top-y0)*sy:0,sx,sy)
 }
 g.imageSmoothingEnabled=false
 if(home){for(let el of signs)el.hidden=true;titleArt(w,h);return}
 if(end){left=round(365-w*.71);top=round(1200+208-h/2)}
 R(0,0,w,h,'#101c24')
 g.save();g.translate(-left,-top)
 let list=[],lights=[],beat=beat68()
 for(let room of rooms){
 let {ox,oy,r}=room
 if(day!==(r===9)||ox>left+w||oy>top+h||ox+W<left||oy+H<top)continue
 if(!room.can)roomArt(room)
 g.drawImage(room.can,ox,oy);if(activeEra())epochDecor(room);officeSet(room,beat)
 if(!day)for(let x of [32,158,335,462])for(let j=0;j<20;j++){let v=(t*38+j*7.9)%41;R(ox+x+(j*19)%77,oy+11+v,1,4,'#c1e3ff66')}
 list.push(...room.list.filter(o=>visibleEra(o)&&o.x>left-48&&o.x<left+w+48&&o.y>top-6&&o.y<top+h+70))
 if(!hist()||flag('power'))for(let a of [132,446])lights.push([ox+a,oy+70,94,'#ffb05b42'])
 if(!home&&!day){
 let z=layout.indexOf(r)
 for(let [dx,dy,m,s] of [[288,70,z-3,'↑'],[288,389,z+3,'↓'],[37,227,z-1,'‹'],[538,227,z+1,'›']]){
 if(m<0||m>8||dy===227&&Math.floor(m/3)!==Math.floor(z/3))continue
 let a=(ox+dx-x0)/vw,b=(oy+dy-y0)/vh;if(mode==='play'&&a>-.05&&a<1.05&&b>0&&b<1)signAt(s+' '+pair(names[layout[m]]),100*a,100*b)
 }}
 }
 for(let i=signIndex;i<signs.length;i++)if(!signs[i].hidden)signs[i].hidden=true
 let a=actionTime>0?Math.min(1,actionTime*4,(1-actionTime)*5):0
 if(['sit','type'].includes(pose))a=1
 if((!end||creditTime<7)&&!(mode==='wake'&&cut<4))list.push({y:held&&pose==='sit'?held.y+1:state.y,actor:true})
 if(mode==='echo'||home)list.push({y:home?1010:state.y-20,ghost:true})
 list.sort((a,b)=>(a.flat?-1:a.y)-(b.flat?-1:b.y))
 for(let o of list){
 g.save()
 if(o.actor){
 let f=home?1:facing
 let seated=held&&pose==='sit'&&mode==='panel'
 if(split){
  // Switch drawing target at the actor's sorted depth so furniture still occludes it.
  g.restore();g.restore()
  placeCanvas(hero,((seated?held.x:actorX)-x0-28)*sx,((seated?held.y:actorY)-y0-54)*sy,sx,sy)
  g=hero.getContext('2d');g.clearRect(0,0,56,64);if(!playerPart())person(28,54,0,f,speed,stride,pose,a)
  g=front.getContext('2d');g.clearRect(0,0,w,h);g.save();g.translate(-left,-top);g.save()
 }else person(state.x,state.y,0,f,speed,stride,pose,a)
 }else if(o.ghost){
 if(home){plant(954,1065,55,false)}
 else{g.globalAlpha=.72;person(state.x-39+cut*6,state.y-14,2,2,.8,t*7);person(state.x+35,state.y-20,1,-1,0,0,'reach',.8);lights.push([state.x,state.y-20,115,'#ffa84780'])}
 }else{
 if(end&&o.k==='guest'){g.restore();continue}
 if(end&&o.k==='friend'){if(creditTime<7)person(418-creditTime*15,1451+creditTime*21,1,-1,1,t*8);g.restore();continue}
 prop(o)
 if(o.i===163&&state.days&&day)glass73(o)
 if(o.i===164&&state.days?.morning?.ending){sheet(o.x-19,o.y-9,15,12);R(o.x-18,o.y-8,13,7,'#285065');R(o.x-13,o.y-11,3,3,'#cf5837')}
 if((!hist()||flag('power')||o.i===153)&&!life().lights[o.i]&&['lamp','light','pc','game','keyboard','scope','rack'].includes(o.k)){let pc=!['lamp','light'].includes(o.k);lights.push([o.x,o.y-34,pc?68:91,pc?'#59f7ef38':'#ffb95a79'])}
 if(o.r===9&&o.k==='cup')for(let j=0;j<9;j++)R(o.x+sin(t*3+j*.6)*2,o.y-34-(j+t*6)%11,1,2,'#fffada66')
 }
 g.restore()
 }
 if(day&&state.days&&awake()&&!end)marks73()
 if(end){g.save();g.translate(0,1200);officeLife();g.restore();memorySlides(left,top,w,h)}
 R(left,top,w,h,day?'#ffd88f13':hist()?(flag('power')?['#f7ca6d16','#50b6cd16','#748be119','#92749e15','#3ad9b812','#8681e91a','#ffbd631c'][state.chapter]:'#00041594'):activeEra()?({'2015':'#eaa44e14','2020':'#b3767421','2023':'#59d6cc12'})[activeEra()]:'#08193542')
 g.globalCompositeOperation='lighter'
 for(let [x,y,r,c] of lights)glow(x,y,r+2*sin(t*1.6),c)
 glow(state.x,state.y-19,62,day?'#fff5b419':'#ffca801e')
 if(day)glow(310,1300,271,'#ffce7545')
 for(let j=0;j<65;j++)R(left+(j*43.49+sin(t+j)*3)%w,top+(j*71.97+t*3)%h,1,1,'#ffebb451')
 g.globalCompositeOperation='source-over'
 roomAir(beat,list,left,top,w,h)
 if(garden||home)for(let j=0;j<134;j++){let x=left+(j*79.65)%w,y=top+(j*17.53+t*114)%h;line(x,y,x-1,y+5,'#bee9ff36')}
 if(mode==='play'){
 let close=near(),goals=targets()
 for(let o of list)if(o.a){
 let x=o.x,y=o.y-(o.flat?15:o.k==='door'?23:55),main=goals.includes(o.i)
 if(seen(o.i)&&o!==close&&!main)continue
 y+=round(sin(t*2+o.i)*1.5)
 let c=main?gold:o===close?'white':'#c6e5d3'
 if(main||o===close)glow(x,y,12,'#ffc98050')
 for(let j=-3;j<=3;j++){let d=3-Math.abs(j);R(x-d-1,y+j,2*d+3,1,ink);R(x-d,y+j,2*d+1,1,c)}
 if(!main)R(x-1,y-1,3,3,ink)
 }
 if(route.length){let p=route.at(-1);oval(p.x,p.y,4,2,gold)}
 }
 if(mode==='wake'&&cut<4){let x=state.x,y=state.y-47;let amount=Math.min(1,cut*.72);R(x-28,y,56,48,'#d4b68f');slab(x-28,y,Math.max(1,56-amount*53),48,wood,dark,'#bc9463');glow(x,y+21,amount*127+1,'#ffecb78c');person(x,y+47,0,4,.2,t,'open',amount)}
 if(mode==='demo'){
 let x=state.x,y=state.y-58
 R(x-65,y-32,130,54,'#0c2634ee')
 for(let i=0;i<3;i++){let u=x-45+i*40,v=y+6-Math.abs(sin(cut*2+i))*12;if(i===0){oval(u+5,v,9,7,'#e39852');for(let j of [-1,1]){line(u+5+j*5,v-5,u+5+j*7,v-11,'#e39852',3);R(u+5+j*4,v,2,2,ink)}}else if(i===1){slab(u-3,v-8,16,12,mint,ink,edge);line(u-3,v,u-10,v-8,mint,3);R(u+1,v-15,7,3,mint)}else{txt(u,v,cut>4?'✓':'?',gold,14)}if(cut>2+i)line(u+5,v+9,x,y+16,paperC)}
 txt(x,y-20,cut>4?'CAT / KETTLE':'CAT ... ?',gold)
 }
 if(mode==='wake'){
 let fade=Math.max(0,1-Math.abs(cut-4)/3)
 R(left,top,w,h,'rgba(249,231,196,'+fade+')')
 view.style.filter='blur('+fade*6+'px)'
 }else view.style.filter=''
 g.restore();g=view.getContext('2d')
}

function titleArt(w,h){
 seed=137
 let x=round(w*.71),y=round(h*(h>w?.79:.63))
 let sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#14283d');sky.addColorStop(.59,'#648997');sky.addColorStop(1,'#e1ac78');R(0,0,w,h,sky)
 glow(x-20,y-72,90,'#96cdda80')
 for(let z=0;z<3;z++){
 for(let j=0;j<w;){
 let b=y-10-rand()*64+z*13,bw=14+rand()*36,c=['#415e72','#2a4357','#192e43'][z]
 R(j,b,bw,h,c);R(j+6,b-4,bw/3,6,c)
 if(rand()>.4){R(j+9,b-21,1,25,c);R(j+9,b-21,1,1,'#e19d6b')}
 for(let a=3;a<bw-3;a+=6)for(let k=b+4;k<y;k+=8)R(j+a,k,3,4,rand()<.16?pick([gold,'#c8946b','#acc3ab']):'#111e353c')
 j+=bw+1
 }}
 for(let j=0;j<390;j++){let a=rand()*w,b=(rand()+t*(.03+rand()*.21))%1*y;R(a,b,1,rand()*7,'#c0dfef69')}
 for(let j=x-284;j<w;j+=68){R(j,0,7,h,ink);R(j+7,0,2,h,'#4c6467')}
 R(0,y-76,w,5,ink);R(0,y-77,w,1,'#5d7983')
 R(0,0,w,10,ink);R(0,8,w,4,'#352f31')
 for(let a of [x-87,x+92]){slab(a,0,14,h,wood,dark,edge);R(a+2,0,2,h,'#986344');for(let j of [18,y-28]){R(a-2,j,18,8,ink);R(a,j+2,2,2,edge);R(a+10,j+2,2,2,edge)}}
 slab(0,y,w,h,ink,dark,'#64473a',6)
 for(let j=0;j<w;j++)R(rand()*w,y-5,rand()*17,1,'#aa785326')
 desk(x+4,y+41,149);casework(x+103,y+45,43,false)
 monitor(x+30,y+20);plant(x+73,y+19,40,false)
 for(let j=0;j<6;j++)sheet(x-62+rand()*15,y+16-j*3,26,10,j%2?'#a29a83':'#a47856')
 R(x+7,y+16,9,10,paperC);R(x+8,y+16,7,2,dark)
 let a=x+50
 R(a,0,2,y-54,ink);R(a-4,y-56,10,7,ink)
 for(let j=0;j<13;j++)R(a-5-j,y-50+j,11+j*2,1,j===12?gold:'#293c3b')
 for(let j=0;j<66;j++)R(a-16-j*.43,y-37+j,33+j*.86,1,'#ffc97318')
 glow(a,y-36,60,'#ffb85473');glow(a,y+17,42,'#ffbd5143')
 glow(x+29,y+2,42,'#68f7f943')
 g.save();g.translate(x-16,y+58);g.scale(2,2);person(0,0,0,3);g.restore()
 for(let j=0;j<52;j++)R(x-60+rand()*145+sin(j+t*.6)*4,y+rand()*80-40+sin(t+j)*5,1,1,'#ffde9677')
 for(let j=0;j<44;j++){let a=rand()*w;R(a,h-12-rand()*15,rand()*37,28,'#08151cc9')}
}
function dressing(room){
 let {r}=room
 seed=857+r
 if(r===9){
 for(let [x,y] of [[132,244],[476,330],[338,206]]){desk(x,y,66);monitor(x,y-20);sheet(x+17,y-25)}
 for(let x of [103,194,365,466]){desk(x,113,86);monitor(x,91);plant(x+30,91,16,true)}
 }else if(r===1||r===3||r===4||r===5){
 for(let [x,y,w] of (r===1?[[134,240,116],[417,223,120],[86,334,114]]:r===3?[[296,239,286]]:r===4?[[222,240,111],[426,120,207]]:[[210,203,117],[130,330,190]])){
 desk(x,y,w,r===1);for(let j=0;j<w/28;j++)R(x-w/2+rand()*w,y-27,3,7,'#d7c09666')
 if(r===1)monitor(x,y-25)
 if(r===3)for(let a of [-70,0,70]){R(x+a-9,y-56,18,26,ink);R(x+a-8,y-55,16,16,'#86594b')}
 }}
 if(r===6){
 for(let x of [30,148,407,515]){for(let j=0;j<36;j++)oval(x+round(rand()*65)-33,83+round(rand()*30),6,4,pick(['#254340','#416053','#52704e','#617049']))}
 for(let i=0;i<38;i++){let x=rand()*W,y=105+rand()*267;R(x,y,5,2,'#ac854c');R(x+4,y-1,4,2,'#75664c')}
 }else{
 for(let x of [20,518])for(let y of [168,303]){
 for(let j=0;j<24;j++)R(x+rand()*34,y+rand()*15,rand()*5,1,'#c5aa8157')
 if(rand()>.48)sheet(x+12,y,12,8,'#928674')
 }
 if([1,2,3,5,7,9].includes(r)){
 for(let i=0;i<2;i++){
 let x=i?343:55,y=r===9?210:119
 if(r!==9)for(let j=0;j<4;j++)line(x+j*35,y-30,x+50+j*29,y-50,ink)
 if(r!==9)slab(x-19,y-22,203,10,r===3?'#74452f':'#46545b',dark,r===3?'#a57251':'#7a8a88',15)
 for(let j=0;j<3;j++){
 let a=x+40+j*57
 if(r===1||r===2||r===7){monitor(a,y-25);R(a-13,y-48,27,15,'#152938');R(a-10,y-45,14,1,'#48717b')}
 else if(r!==9)for(let b=0;b<3;b++)sheet(a-14,y-28-b*4,15,7,pick([paperC,wood,edge]))
 }
 }}
 if(r===0||r===4||r===3){
 let x=r===4?330:79
 for(let j=0;j<3;j++)for(let n=0;n<40;n++)R(x+rand()*160,186+j*21+rand()*10,2,1,'#ffc4771a')
 }
 if(r===7||r===2){
 for(let j=0;j<6;j++){let x=rand()*440;for(let i=0;i<120;i++)R(x+i,302+j*3+sin(i*.042)*8,2,1,j%2?'#1a2636':'#64534b')}
 }
 if(r===8)for(let x of [44,165,369,470])for(let j=0;j<4;j++)slab(x+j*10,100-rand()*24,27,20,wood,dark,'#c59066')
 }
 for(let x of [13,549])for(let y of [160,302]){R(x,y,12,21,'#10152450');R(x+4,y+4,3,9,'#0e1c2355')}
}
function officeLife(){
 let time=creditTime
 let x=363+Math.min(1,Math.max(0,(time%20-3)/6))*96
 if(time%20>13)x=459-96*Math.min(1,(time%20-13)/6)
 let moving=x>363&&x<459
 person(x,149,2,time%20<12?2:-2,moving?1:0,t*8,moving?'':'reach',.6+.4*sin(t*3))
 if(!moving){R(x+9,133,6,6,paperC);for(let i=0;i<6;i++)R(x+11+sin(t*3+i),132-i,1,1,'#ffebda99')}
 let u=331+sin(t*.29)*18
 for(let j=0;j<3;j++)line(u,172-j*2,u+6,172-3*j,'#ffedbd')
}
function yearArt(room){
 const {r,ox,oy}=room,c=state.chapter,h=hist()
 g.save();g.translate(ox,oy)
 if(ruins()){
  R(0,0,576,400,'#0b172777')
  for(let n=0;n<45;n++)R((n*71+t*2)%576,76+(n*179+t*3)%310,1,1,'#e6ce9d85')
  g.restore();return
 }
 const tint=['#deb073','#7ecac2','#c09bdf','#deb698','#78cfae','#9ba9eb','#f7c572'][c]
 slab(216,48,144,19,'#1a313b',dark,'#af9c76')
 txt(288,61,['GYM','RL / GPT','AZURE','GPT-3','ChatGPT','GPT-4','2024'][c],tint,10)
 for(let n=0;n<7;n++)R(223+n*19,67,16,2,n<=c?tint:ink)
 if(c===0||c===1){
  for(let k=0;k<4;k++){let x=18+137*k;line(x,9,x+53,21,ink);line(x+53,21,x+137,9,ink)
   for(let q of [14,47,78,107]){let y=q<53?9+q*.22:21-(q-53)*.14;R(x+q,y,3,4,q%2?gold:mint);glow(x+q,y,12,'#f1b37360')}}
 }
 if(c>=2&&r===7)for(let side of [15,491])for(let k=0;k<6;k++){
  let y=8+10*k;slab(side,y,66,9,'#263644',ink,'#486270',1)
  for(let n=0;n<6;n++)R(side+4+n*5,y+3,3,2,(n+k+Math.floor(t*2))%5?mint:gold)
  R(side+42,y+3,19,2,ink)
 }
 if(state.days&&r===1&&played('seat')){
  let desk=obj(28);slab(desk.x-ox-38,desk.y-oy-47,76,13,dark,ink,gold,2);txt(desk.x-ox,desk.y-oy-37,playerName(),paperC,9)
 }
 if((c===3&&h.pos>=2||c===6)&&r===1){
  let seat=obj(32),x=seat.x-ox-34,y=seat.y-oy-20
  slab(x,y,25,17,'#ae7850','#8a5b35','#dfac76');R(x+9,y-5,5,22,'#e0bd86');sheet(x+3,y+4,15,7)
 }
 if(c>=4&&[1,2,3].includes(r)){
  for(let x of [66,397]){
   slab(x,12,107,48,ink,dark,edge,2);txt(x+53,25,c===5?'CHANNEL / 11':'INBOX',tint,8)
   for(let i=0;i<23;i++){
    let height=4+Math.abs(sin(.6*i+t*.6)*10+cos(i*.3+t)*7)
    R(x+8+i*4,54-height,3,height,i%4?tint:gold)
   }
  }
 }
 g.restore()
}
