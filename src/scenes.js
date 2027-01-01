// The scene canvas shares the same pixel primitives and character rig as exploration.
function mountStage(s){
 let cv=document.createElement('canvas');cv.width=384;cv.height=s.free?288:190;cv.id='evening'
 layer.prepend(cv)
 let tag=document.createElement('small');tag.className='dateline';tag.textContent=stamp()+'　/　'+s.place+'　·　虚构场景';layer.append(tag)
 let b=cv.getContext('2d'),lastTime=performance.now()
 function paint(now){
  if(!cv.isConnected)return
  let dt=Math.max(0,Math.min(s.free ? .12 : .05,(now-lastTime)/1000));lastTime=now
  if(s.move)s.move(dt)
  if(!cv.isConnected)return
  let old=g;g=b;g.save()
  try{drawEvening(s);focusScene(s,cv)}finally{g.restore();g=old}
  requestAnimationFrame(paint)
 }
 paint(lastTime);return cv
}
function drawEvening(s){
 let {place,cast,walkX=0,seat,food,prop,photo}=s
 let street=place==='夜街',roof=place==='天台',meal=place==='餐馆',party=place==='聚会',outside=street||roof
 let offset=street?walkX*.82:0
 R(0,0,384,190,'#17213a')
 for(let n=0;n<24;n++)R(0,n*5,384,5,'rgb('+(23+n*(roof?6:2))+','+(32+n*3)+','+(61+n*3)+')')
 for(let i=0;i<83;i++)R((i*137+29)%384,i*71%69,1,1,'#ffefd599')
 oval(292,32,12,12,'#f9dbac');glow(292,32,44,'#ffdd9844')
 for(let row=0;row<2;row++)for(let i=0;i<21;i++){
  let x=i*29-45-round(offset*(row+1)*.13),y=36+row*20+(i*47+row*9)%36
  R(x,y,28,118-y,row?'#192d41':'#364764');R(x+4,y-5,8,5,ink)
  for(let a=2;a<26;a+=6)for(let v=y+4;v<107;v+=8)R(x+a,v,3,4,(v*a+i)%7<2?'#eab17a':'#496079')
 }
 if(!outside){
  for(let i=0;i<5;i++){
   let x=80*i-8;R(x,0,7,117,'#2b2229');R(x+6,0,2,110,wood);R(x+9,0,2,103,'#e7b17936')
   for(let q=0;q<8;q++)R(x+12+q*8,24+(q*31+t*12)%64,1,5,'#d1eaef38')
  }
  R(0,0,384,16,dark);R(0,45,384,3,dark);slab(0,95,384,21,wood,dark,'#d59868',4)
  for(let x of [53,193,331]){
   R(x,0,2,28,ink);oval(x,29,10,5,wood);R(x-13,30,27,3,'#d6814e');R(x-10,33,20,2,'#fff6b0');glow(x,36,52,'#ffb44987')
  }
  for(let x of [24,338]){
   slab(x-7,90,15,9,'#a65840',dark,'#e7aa72',3)
   for(let n=0;n<9;n++){let a=x+sin(n*2)*12,y=60+n*3;line(x,87,a,y,'#56775f');oval(a,y,5,3,n%2?'#578870':'#325950')}
  }
 }
 R(0,115,384,75,outside?'#2f3d51':'#704b40')
 for(let y=116;y<190;y+=8){
  R(0,y,384,1,outside?'#1b3242':'#492f30')
  for(let x=-offset-y%3*39;x<390;x+=101)R(x,y,1,8,'#11203061')
 }
 if(street){
  for(let i=0;i<5;i++){
   let x=30+145*i-offset
   slab(x-45,69,88,49,'#483341',ink,'#97614b',3)
   for(let v=0;v<3;v++){R(x-39+v*26,81,22,33,'#d48952');R(x-38+v*26,84,20,23,'#f3bf72');R(x-29+v*26,81,2,33,dark)}
   for(let n=0;n<12;n++)R(x-46+8*n,67,8,11+(n%2),n%2?'#c76148':'#edd8ac')
   slab(x-24,50,46,14,dark,ink,wood,2);txt(x-1,61,['BAKERY','CAFE','BOOKS','SOUP','OPEN'][i],gold,8)
   R(x+62,45,3,86,ink);R(x+55,42,17,3,ink);R(x+58,45,11,11,'#ffd892');glow(x+62,53,44,'#ffba5d9a')
   for(let n=0;n<24;n++)R(x+55+sin(n*8+t)*14,131+n*2,5+n%8,1,'#ffca714a')
  }
  for(let n=0;n<144;n++){let x=(n*83+t*8)%384,y=(n*37+t*92)%190;line(x,y,x-1,y+4,'#cae8ff45')}
 }
 if(roof){
  for(let x=0;x<384;x+=16)R(x,81,2,39,ink)
  R(0,79,384,4,ink);R(0,79,384,1,paperC);slab(0,114,384,6,'#525467',ink,edge,3)
  for(let x of [12,298]){slab(x,94,72,31,'#435165',ink,edge,4);for(let n=0;n<9;n++)R(x+5,96+n*3,58,1,dark)}
  for(let i=0;i<5;i++){let x=(i*21+t*11)%410,y=24+3*sin(i+t);line(x,y,x+3,y+2,ink);line(x+3,y+2,x+6,y,ink)}
 }
 if(party){
  for(let x=0;x<384;x++){let y=17+Math.abs(sin(x/49))*17;R(x,y,1,2,ink)
   if(x%13===0){let c=[gold,mint,'#f48a72'][x%3];oval(x,y+3,2,3,c);glow(x,y+3,12,c+'88')}}
  for(let i=0;i<36;i++)R((i*47+t*4)%384,(i*29+t*13)%179,2,2,[gold,mint,'#f48a72'][i%3])
  for(let x of [23,353])for(let i=0;i<3;i++){let a=x+sin(t+i)*3+i*9,y=55+i*10;line(a,y,x,112,edge);oval(a,y,8,10,['#b45158','#519987','#e2a44e'][i]);R(a-4,y-5,2,3,paperC)}
 }
 if(meal){slab(45,102,295,24,'#8c4740',dark,'#e29061',6);for(let x=54;x<338;x+=24)R(x,103,1,22,'#6a3437')}
 if(s.free)return drawWalk(s)
 if(s.station)stationArt()
 if(!s.empty70)backgroundLife(s,venues.indexOf(place))
 if(place==='办公室'){
  for(let x of [46,274]){slab(x,121,63,18,wood,dark,'#cf9566',7);R(x+25,92,5,21,dark);slab(x+3,80,50,27,ink,dark,edge,2);R(x+6,82,44,22,'#295356');for(let a=0;a<5;a++)R(x+9,85+a*3,14+a*4,1,mint)}
  if(['pack','empty'].includes(s.key)){slab(263,116,63,28,'#ae764b',wood,ink,6);R(282,116,8,28,paperC);if(prop)txt(295,108,prop,gold,9)}
  slab(39,112,79,15,'#342630',ink,wood,2);txt(78,123,playerName(),paperC,9)
 }
 let lineup=cast.slice();lineup.splice(Math.floor((cast.length+1)/2),0,-1)
 if(s.key==='empty')lineup=[2,-1]
 if(s.empty70)lineup=[]
 let speech=$('speaker')?.textContent
 for(let [i,j] of lineup.entries()){
  let x=192+(i-(lineup.length-1)/2)*(photo?42:53),y=137,dir=photo?0:x<192?1:-1
  if(meal){
   if(seat==='靠窗坐')x=384-x
   x+=seat==='靠窗坐'?-22:seat?22:0
   dir=x<192?1:-1
  }
  if(street&&s.walking){x=188+walkX-offset-(j<0?0:34+cast.indexOf(j)*30);dir=s.sign||2;y=j<0?139:130}
  let speaking=speech===(j<0?playerName():shortName(j))
  g.save();g.translate(round(x),y);g.scale(1.6,1.6)
  if(speaking)glow(0,-24,34,'#f9c36e51')
  let act=meal?'sit':speaking?'reach':'',stride=walkX*.095+i
  let emotion=beat68(),under=tenseWeek()&&state.days&&!party&&!meal&&!s.walking&&!photo
  let subdued=['chair','box','wave'].includes(emotion)&&!party&&!photo&&!meal&&!s.walking
  if(under&&emotion==='rift'&&!speaking&&j>=0&&sin(t*.72+j)>.3)dir=-dir
  if((under||subdued)&&!speaking&&j>=0)act='bend'
  let face=under&&speaking&&emotion==='rift'?'angry':under||subdued?'worry':speaking?'talk':photo?'smile':''
  if(photo&&state.days)portrait70(j,j<0?'wave':disposition70(j,cast),x<192?1:-1)
  else person(0,0,j<0?0:j+4,dir,s.moving?1:0,stride,act,act==='bend'?.42+.32*sin(t*1.7+i):.48+.23*sin(t*5),face)
  if(under&&j===4&&emotion==='ring'&&!speaking){
   line(4,-17,9,-15,outfits[j][0],4);line(9,-15,7,-23,'#edb084',2);R(5,-27,5,10,ink);R(6,-26,3,7,'#99d6ff');glow(7,-23,14,'#8ad8fa86')
  }
  if(s.key==='rain'&&j<0){R(-6,-50,1,37,wood);oval(-11,-51,28,9,'#b4473f');R(-39,-51,57,10,'#b4473f');R(-40,-42,59,2,'#ffb579');line(-11,-60,-29,-43,'#e88963')}
  g.restore()
 }
 if(party||meal||s.key==='seat'){
  slab(78,136,228,19,wood,dark,'#dfac7e',9);R(80,138,223,2,'#ffd392')
  for(let x of [94,279]){R(x,149,9,27,dark);R(x+1,155,2,18,wood)}
  for(let x of [121,191,259]){
   oval(x,129,16,4,ink);oval(x,128,15,4,paperC)
   if(food){if(food==='烤面包'){R(x-10,120,20,9,wood);R(x-9,119,18,8,'#e2a864');R(x-4,121,7,4,'#fff1aa')}
    else if(food==='咖喱饭'){oval(x-3,125,9,4,'#fff3d1');oval(x+5,126,7,3,'#bc6328')}
    else{oval(x,126,13,5,'#899195');oval(x,124,12,4,'#fff3d3');oval(x,124,10,3,'#ca5035')}for(let a=0;a<6;a++)R(x-8+a*3,126+sin(a)*2,2,1,'#548354')
    for(let a=0;a<14;a++)R(x+sin(t*3+a*.4)*2,122-a,1,1,'#fff7d889')}
   R(x-20,120,6,9,'#b9e2dd');R(x-19,121,4,3,wood)
  }
  if(party){R(170,115,43,14,'#c17555');R(170,117,43,4,'#fff3ce');for(let i=0;i<6;i++)oval(173+i*7,114,3,2,'#dd5c53')}
  if(s.key==='seat'){slab(141,116,104,18,dark,ink,gold,3);txt(193,129,playerName()+' · '+(seat||'2015'),gold,10)}
 }
 if(s.memory){R(0,0,384,190,'#b79d6444');for(let y=0;y<190;y+=3)R(0,y,384,1,'#40263936')}
 if(prop&&s.key!=='pack'){slab(169,117,45,20,'#8e4346',dark,gold,3);R(189,114,4,23,gold)
  if(prop==='纸鹤'){for(let i=0;i<14;i++){R(179+i,103+i,i,1,paperC);R(203-i,103+i,i,1,'#fff3d9')}line(187,114,182,101,paperC,2)}
  else if(prop==='小书签'){R(187,94,10,19,mint);R(189,96,6,11,'#4c7778');R(191,90,2,6,gold)}
  else{R(181,99,21,14,paperC);txt(192,110,'★',wood,12)}
  txt(191,148,prop,paperC,10)}
 for(let x of [30,350])glow(x,116,91,outside?'#a9c9ff23':'#ffc07944')
 if(photo){R(0,0,s.frame,190,'#07151bd1');R(384-s.frame,0,s.frame,190,'#07151bd1');for(let x of [s.frame,383-s.frame]){R(x,0,1,190,paperC);R(x+(x<192?0:-13),7,14,2,paperC)}}
}
function scenePanel(s,title,controls,bind){
 reset();mode='panel';openPage='evening';back=play;target=null;route=[]
 layer.innerHTML='<div class="scenePanel"><b id="cue">'+title+'</b><div id="sceneButtons">'+controls()+'</div>'+btn('稍后再来',play,'later')+'</div>'
 let cv=mountStage(s);bind?.(cv)
}
function streetScene(s,lines,done){
 s.walkX=0;s.walking=true;s.sign=2
 let to=0,n=-1
 function move(x){to=Math.max(0,Math.min(246,x))}
 s.move=dt=>{
  let x=s.walkX
  if(keys.ArrowRight||keys.KeyD)move(x+8)
  if(keys.ArrowLeft||keys.KeyA)move(x-8)
  let delta=Math.sign(to-x)*Math.min(dt*75,Math.abs(to-x))
  s.moving=!!delta;if(delta)s.sign=delta>0?2:-2
  s.walkX=Math.min(246,Math.max(0,s.walkX+delta))
  let v=Math.min(2,Math.floor(s.walkX/82))
  if(v!==n){n=v;$('cue').textContent=(n===1?playerName():shortName(s.cast[0]))+'　'+lines[n]}
  if(s.walkX===246){s.move=null;s.moving=false;s.walking=false;done()}
 }
 scenePanel(s,'',()=>btn('← 回走',()=>move(s.walkX-82))+btn('向前走 →',()=>move((n+1)*82),'active')+'<small>点街道或按住 D 前进</small>',cv=>cv.onclick=e=>move(s.walkX+(e.offsetX/cv.clientWidth<.23?-82:82)))
}
function tableScene(s,done){
 function menu(){
  scenePanel(s,s.food?'饭菜上桌了 · '+s.seat+' · '+s.food:s.seat?'点餐 · '+s.seat:'挑一把椅子',()=>!s.seat?['靠窗坐','靠厨房坐'].map(v=>btn(v,()=>{s.seat=v;menu()})).join(''):!s.food?['番茄汤','烤面包','咖喱饭'].map(v=>btn(v,()=>{s.food=v;menu()})).join('')+btn('换座位',()=>{s.seat='';menu()}):btn('一起吃',()=>done(s.seat,s.food),'active')+btn('重新点',()=>{s.food='';menu()}))
  let cv=$('evening')
  if(!s.seat)cv.onclick=e=>{s.seat=e.offsetX<cv.clientWidth/2?'靠窗坐':'靠厨房坐';menu()}
 }
 menu()
}
function parcelScene(s,done,pack=false){
 function show(){
  scenePanel(s,pack?'挑一件最后放进箱子的东西':'折好礼物，再亲手交出去',()=>!s.prop?(pack?['明信片','小相框','笔记本']:['纸鹤','小书签','星星卡']).map(v=>btn(v,()=>{s.prop=v;show()})).join('')+(pack?'':btn('这次不送',()=>done(null))):(pack?btn('放进纸箱',()=>done(3,s.prop)):s.cast.map(j=>btn('交给 '+shortName(j),()=>done(j,s.prop))).join(''))+btn('重新挑选',()=>{s.prop='';show()}))
 }
 show()
}
function routeScene(s,done){
 scenePanel(s,'你会坐哪辆车？点选路线',()=>'<canvas id="routes" width="280" height="58"></canvas>'+['穿过水坑','绕开水坑'].map(v=>btn(v,()=>done(v))).join(''))
 let cv=$('routes'),b=cv.getContext('2d')
 cv.onclick=e=>done(e.offsetY<cv.clientHeight/2?'穿过水坑':'绕开水坑')
 function animate(){
  if(!cv.isConnected)return
  let old=g;g=b;R(0,0,280,58,'#1e4146')
  for(let n of [0,1]){
   oval(140,13+n*25,23,5,'#5198bb')
   let y=x=>13+25*n+13*n*Math.max(0,1-Math.abs(x-140)/67)
   for(let x=10;x<270;x+=3)R(x,y(x),2,1,paperC)
   let x=12+(t*(n?56:75))%252;R(x,y(x)-3,9,5,n?gold:mint);R(x+1,y(x)+2,2,2,ink);R(x+6,y(x)+2,2,2,ink)
  }
  g=old;requestAnimationFrame(animate)
 }
 animate()
}
function cameraParty(s,done){
 s.photo=true;s.frame=30
 scenePanel(s,'合影 · 在画面上左右拖动取景，轻点拍照',()=>'<span id="framing"></span>'+btn('倒计时拍照',snap,'active')+btn('不拍照',()=>{s.photo=false;done(false)}))
 let camera=$('evening'),start
 camera.style.touchAction='none'
 camera.onpointerdown=e=>{if(!$('framing'))return;camera.setPointerCapture(e.pointerId);start={x:e.clientX,frame:s.frame}}
 camera.onpointermove=e=>{if(start)s.frame=round(Math.min(76,Math.max(0,start.frame+(e.clientX-start.x)*160/camera.clientWidth)))}
 camera.onpointerup=e=>{if(start&&Math.abs(start.x-e.clientX)<5)snap();start=null}
 camera.onpointercancel=()=>start=null

 function snap(){
  let cv=$('evening'),out=document.createElement('canvas'),n=3
  $('sceneButtons').innerHTML='<strong id="count">3</strong>'
  let timer=setInterval(()=>{
   if(!cv.isConnected){clearInterval(timer);return}
   if(--n){$('count').textContent=n;fx(475,.18,.012,true);return}
   clearInterval(timer);foley('key')
   out.width=380-2*s.frame;out.height=190
   out.getContext('2d').drawImage(cv,-s.frame-2,0)
   let url=out.toDataURL('image/png')
   let old=g;g=out.getContext('2d');g.save()
   try{g.translate(-s.frame-2,0);drawEvening({...s,empty70:true})}finally{g.restore();g=old}
   let blank=out.toDataURL('image/webp',.82)
   $('sceneButtons').innerHTML='<img class="proof" src="'+url+'">'+btn('存入相册',()=>{
    let a=hist().photos
    if(s.key.startsWith('outing-')){a.unshift([stamp(),'同行 · '+[playerName(),...s.cast.map(shortName)].join('、'),url,s.key])}else a.unshift([stamp(),'合影 · '+[playerName(),...s.cast.map(shortName)].join('、'),url,s.key])
    if(a[0]?.[2]===url&&state.days){
     let m=printInfo(a[0]);m.blank=blank;m.day=netDay();m.self=true;m.people=s.cast.slice();if(venues.includes(s.place))m.camera72={v:venues.indexOf(s.place)}
    }
    s.photo=false;done(true)
   },'active')+btn('重拍',()=>cameraParty(s,done))
  },750)
 }
}
function clipping(s,r,done){
 scenePanel(s,'11 月 '+r[0]+'　·　'+r[1],()=>'<p class="newsstrip">'+r[2]+'</p>'+sourceLink(eras[5][5+r[7]])+btn('放下手机',done,'active'))
}
function feedbackScene(s,done){
 scenePanel(s,'研究预览 · 模拟用户留言',()=>btn('✉　家信<br>「开头终于写出来了。」',()=>done('家信'))+btn('▤　书名<br>「图书馆查不到这本书。」',()=>done('书名')))
}
function lastAlbum(s,done){
 block('最后一页 · '+playerName(),()=>'<p>'+safe(played('farewell').note)+'</p>'+(played('farewell')?.detail?.letter?'<section>我写在卡片上的话<br>「'+safe(played('farewell').detail.letter)+'」</section>':'')+Object.entries(leisure().notes).filter(([k])=>k.startsWith('personal')).map(([k,val])=>'<section>'+val.date+'　'+shortName(Number(k.slice(8)))+'<br>「'+safe(val.choice)+'」</section>').join('')+hist().photos.map(([a,b,img])=>'<figure><img style="max-width:100%" src="'+img+'"><figcaption>'+a+'　'+b+'</figcaption></figure>').join('')+(hist().photos.length?'':'<p>你没拍过照片。书脊里夹着那半句话。'+played('sentence').note+'</p>')+btn('合上纪念册',done,'active'))
}
