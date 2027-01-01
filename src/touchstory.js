// Playable close-ups. The primary action is always available at the chosen setting.
const details62={
 scope:['屋顶观测','拖动调焦环，看看月面的阴影。','焦距','记下这一刻','wind'],
 fly:['风从右边吹来','调整机头，试试能飞到哪儿。','仰角','放飞','paper'],
 soup:['小馆 · 开饭了','移动汤勺，给自己或同伴盛汤。','碗的位置','盛一勺','cup'],
 cake:['庆祝的第一块','选好切口，给晚到的人留一点。','切口','切下蛋糕','cup'],
 preview:['2022.11.30　研究预览','用第一天下班时想到的事，试试第一次对话。','回答的长度','发送第一条消息','key'],
 fri:['17 日 · 消息响个不停','把通知调低一点，听清电话另一头的 Mira。','通知音量','接起电话','message'],
 sat:['18 日 · 雨里等消息','把手机收起来，给 John 把伞撑过去。','伞的位置','撑开伞','rain'],
 sun:['19 日 · 最后走的人','调亮一扇窗，让来换班的人认出办公室。','灯光','把灯留下','key'],
 mon:['20 日 · 楼顶的风','把保温杯推过去，等 Ilya 先开口。','杯子的位置','坐到他身边','cup'],
 tue:['21 日 · 末班车','沿站牌找一找，远处是不是回家的车？','视线','向司机招手','door'],
 farewell:['2024.05.14　门口','把一件共同记得的事写到卡片背面。','回忆','递给 Ilya','paper'],
 empty:['空下的座位','打开抽屉。你想把什么留在桌上？','抽屉','收拾桌面','paper'],
 seat:['2015　第一张工牌','把纸卡滑进卡套，检查名字。','工牌位置','扣上挂绳','key'],
 launch:['发布后的合影','挪一下灯，给相机留出位置。','灯的位置','点亮灯串','chord']
}
function closeup(kind,stage,done,cancel=play){
 let [title,tip,label,verb,sound]=details62[kind],level=kind==='fri'?85:36,resolved=false,started=0
 let l=leisure(),entry='detail-'+dayCode()+'-'+kind
 let [a,b]=[played('sentence')?.value||'那半句话',played('party')?.photo?'冬天的合影':'屋里的彩灯']
 const words=()=>({
  scope:Math.abs(level-68)<10?'环形山的边缘清楚了。':level<58?'还有点模糊，往右转。':'越过焦点了，往回一点。',
  fly:level>70?'高高掠过楼顶':level>25?'朝对面的窗户飞':'贴着栏杆飞',
  soup:level>50?'先给右手边那一碗':'先给左手边那一碗',
  cake:level>50?'给晚班留一大块':'切小一点，分给更多人',
  preview:({'帮我爸写一封信':'帮我爸写一封信，开头别太客气。','让妹妹能问个不停':'给我妹妹讲讲，月亮为什么跟着车走？'}[played('future')?.value]||'一个很久没联系的朋友，第一句话该怎么说？'),
  fri:level>50?'屏幕上又多了几条未读消息。':'只留下通话的声音。',sat:level>50?'伞向 John 那边倾斜。':'你们一起站在屋檐下。',sun:level>50?'暖光照到了人行道上。':'只亮着一盏小台灯。',mon:level>50?'杯子停在他手边。':'把杯子放在两个人中间。',tue:level>50?'车灯从街角绕了出来。':'车站玻璃里映着我们。',farewell:level>50?b:a,empty:level>50?'他用过的茶杯':'那张明信片',seat:playerName()+'　·　2015',launch:level>50?'照亮身后的人':'桌上的蛋糕也要入镜'
 })[kind]
 function outcome(){
  if(kind==='preview'){
   let p=played('future')?.value
   return (p==='帮我爸写一封信'?'爸，今天下班路上我买了你喜欢的面包。':p==='让妹妹能问个不停'?'月亮太远了。车开过一条街，它的方向几乎没变。':'今天路过我们以前常去的店，忽然想起你。')+(level>50?'　'+(p==='让妹妹能问个不停'?'试试闭上一只眼，对比窗外近处的树。':'我想问问，你最近过得怎么样？'):'')
  }
  return ({scope:'月面从镜筒里慢慢移过去。',fly:level>70?'纸飞机在空中转了个圈，落回脚边。':'它越过栏杆，落在对面亮着灯的窗台。',soup:'两只碗挨在一起，热气扑到眼镜上。',cake:'第一块切好了，奶油粘在叉子上。',fri:'Mira　「喂？刚才我都听不清自己在说什么。」',sat:'John 走近了一步。车开过去，你们都没淋湿。',sun:'楼下有人看见了光，朝你挥了挥手。',mon:'Ilya 用双手捧住杯子。你们等风停了一会儿。',tue:'车门打开了。John 的手机刚好在这时亮起。',farewell:'Ilya 把「'+words()+'」读了两遍，收进书里。',empty:'你把'+words()+'放回桌上，轻轻推好椅子。',seat:'塑料扣咔哒一响。第一天，工牌上是你的名字。',launch:'大家朝亮起来的方向靠拢，给你留出一个空位。'})[kind]
 }
 reset();mode='panel';openPage='closeup';back=cancel
 layer.innerHTML='<section class="hands"><small>'+stamp()+'　·　'+(kind==='preview'?'模拟对话，非原始记录':'虚构演绎')+'</small><h2>'+title+'</h2><canvas width="336" height="136" id="detailView"></canvas><p>'+tip+'</p><label>'+label+'<input id="dial" aria-label="'+label+'" type="range" value="'+level+'" min="0" max="100"></label><div id="what"></div><div id="doit">'+btn(verb,act,'active')+btn('稍后再来',cancel,'later')+'</div></section>'
 let sceneOptions={
  preview:['简短回答','多讲一点'],sat:['并肩躲雨','把伞让给 John'],sun:['留桌灯','点亮整扇窗'],mon:['放在中间','推给 Ilya'],tue:['看车站玻璃','看街角'],farewell:[a,b],empty:['明信片','茶杯'],soup:['盛左边','盛右边']
 }[kind]
 let cv=$('detailView'),dial=$('dial'),box=$('what'),context=cv.getContext('2d')
 let last=0
 function adjust(){level=+dial.value;if(kind==='fri'&&performance.now()-last>240&&level>0)fx(440,.21,.018*level/100,true);box.textContent=kind==='preview'?'选择了'+(level>50?'详细回答':'简短回答'):words();if(performance.now()-last>240){foley('key');last=performance.now()}}
 let picks=document.createElement('div')
 picks.id='selection';picks.className='smallChoices'
 dial.parentElement.after(picks)
 if(sceneOptions){
  picks.innerHTML=sceneOptions.map((x,i)=>btn(safe(x),()=>{if(!resolved){dial.value=i?92:15;adjust()}})).join('')
  dial.parentElement.style.display='none'
 }
 let draft
 if(kind==='farewell'){
  draft=document.createElement('input');draft.className='draft';draft.maxLength=42;draft.placeholder='想对 Ilya 说的话（可留空）';draft.setAttribute('aria-label','告别留言')
  picks.after(draft)
  let image=hist().photos.find(x=>x[3]==='party')
  if(image){let pic=document.createElement('img');pic.className='cardPhoto';pic.src=image[2];picks.after(pic)}
 }
 if(kind==='preview'){
  cv.style.display='none'
  let chat=document.createElement('div');chat.className='chatPaper'
  chat.innerHTML='<b>'+safe(playerName())+'　·　草稿</b><p>'+words()+'</p><small>记得在街角说过的「'+safe(played('future')?.value||'我还没想好')+'」吗？</small>'
  cv.after(chat)
 }
 function mark(){[...picks.children].forEach((el,i)=>el.classList.toggle('chosen',i===Number(level>50)))}
 dial.oninput=()=>{adjust();mark()};picks.onclick=()=>queueMicrotask(mark);mark();box.textContent=kind==='preview'?'准备发送。':words()
 cv.onpointerdown=e=>{if(resolved)return;cv.setPointerCapture(e.pointerId);pointAt(e)}
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId)&&!resolved)pointAt(e)}
 function pointAt(e){let rect=cv.getBoundingClientRect();dial.value=100*(e.clientX-rect.left)/rect.width;adjust()}
 function act(){
  if(resolved)return
  resolved=true;started=t;foley(sound);dial.disabled=true
  l.notes[entry]={level,value:words(),result:outcome(),letter:draft?.value.trim()||''}
  if(draft)draft.disabled=true
  layer.querySelector('.hands>p').textContent=kind==='preview'?'对话已收到回复。':words()
  picks.hidden=true
  if(kind==='preview'){box.className='chatPaper';layer.querySelector('.chatPaper small').textContent='已发送　·　研究预览'}
  save();box.textContent=(kind==='preview'?'模拟回复　':'')+outcome();$('doit').innerHTML=btn('继续',done,'active');mainAction=done
 }
 mainAction=act
 function paint(){
  if(!cv.isConnected)return
  let old=g;g=context;g.save()
  try{let u=resolved?Math.min(1,(t-started)*1.35):0
   if(!stillCamera()){g.translate(168,68);g.scale(1+u*.036,1+u*.036);g.translate(-168,-68)}
   detailArt(kind,level/100,u,words())
  }finally{g.restore();g=old}
  requestAnimationFrame(paint)
 }
 paint()
}
function detailArt(k,q,u,caption){
 R(0,0,336,136,'#13263a')
 for(let i=0;i<16;i++)R(0,i*6,336,6,'rgb('+(21+3*i)+','+(34+3*i)+','+(56+3*i)+')')
 for(let i=0;i<17;i++){
  let x=20*i,y=50+(i*31)%46
  R(x,y,19,110-y,'#152335')
  for(let n=0;n<4;n++)R(x+3+n*4,y+8+(n*23)%19,2,4,n%2?gold:edge)
 }
 R(0,110,336,26,'#283647')
 const desk=()=>{for(let i=0;i<13;i++){R(0,12*i,336,12,i%2?'#674339':'#704a3a');R(0,12*i,336,1,dark);R((i*71)%210,12*i+4,90,1,'#ddab682c')}glow(116,51,146,'#ffc6684d')}
 const cup=(x,y)=>{oval(x,y,19,5,ink);R(x-11,y-22,22,21,paperC);R(x+11,y-18,6,12,paperC);R(x+11,y-16,4,8,wood);oval(x,y-22,11,4,'#f9edcd');oval(x,y-22,9,3,wood);for(let i=0;i<19;i++)R(x+sin(t*4+i*.35)*2,y-28-i,2,1,'#fbe5c49c')}
 const card=(x,y)=>{slab(x,y,124,62,'#f6e7c5',wood,paperC,2);R(x+103,y+6,13,16,'#c46841');for(let i=0;i<3;i++)R(x+10,y+37+i*6,68+i*11,1,'#bd936b');txt(x+54,y+25,caption,dark,10)}
 if(k==='scope'){
  oval(168,68,67,67,ink);oval(168,68,61,61,'#0c1828')
  g.save();if(!stillCamera())g.filter='blur('+Math.abs(q-.68)*5+'px)'
  oval(168,68,42,42,'#fae8bc')
  for(let i=0;i<19;i++){let x=166+cos(i*3)*(i+12),y=66+sin(i*3)*(i+12);oval(x,y,3+i%5,2+i%4,'#c5b593');oval(x+1,y+1,2+i%4,2+i%3,'#ddd2ad')}
  g.restore();for(let i=0;i<32;i++)R(168+sin(i*.196)*64,68+cos(i*.196)*64,2,2,mint)
 }else if(k==='fly'){
  let x=42+242*u,y=94-q*42-sin(u*3.14)*(26+q*22)+27*u
  g.save();g.translate(x,y);g.rotate((u-.5)*q)
  for(let i=0;i<53;i++)R(i,-16+i*.3,1,32-i*.6,i%2?'#efe9cd':'#faf3db')
  line(0,0,52,0,edge);line(0,0,10,17,edge);g.restore()
 }else if(k==='soup'||k==='cake'){
  desk()
  for(let x of [99,235]){oval(x,75,54,39,dark);oval(x,70,54,38,paperC);oval(x,69,47,31,'#afc0ae')}
  if(k==='soup'){
   let x=99+138*q;oval(99,69,43,27,q<=.5&&u?'#ce6236':'#739597');oval(235,69,43,27,q>.5&&u?'#ce6236':'#739597')
   line(x,65,x+38,0,ink,7);line(x,65,x+38,0,edge,4);oval(x,64,17,13,ink);oval(x,62,15,11,u?edge:'#e08137')
  }else{
   oval(168,87,68,32,wood);R(100,59,137,28,'#ad6043');oval(168,59,68,33,'#ffdfae')
   for(let i=0;i<9;i++)oval(168+cos(i*.7)*54,59+sin(i*.7)*22,5,4,'#a83945')
   let x=122+q*92;line(x,32,x,85,dark,2);line(x,35+u*47,x+24,0,edge,5)
  }
 }else if(k==='preview'||k==='fri'){
  desk();slab(57,10,222,111,ink,dark,edge,4);R(64,15,208,98,'#1f3540')
  for(let i=0;i<(k==='fri'?2+Math.floor(q*4):2);i++){
   let y=23+i*14;R(72,y,8,8,i%2?mint:gold);R(86,y,94+16*sin(i),3,edge);R(86,y+5,130,1,'#90a590')
  }
  if(k==='preview'&&u){R(72,57,8,8,mint);for(let i=0;i<3;i++)R(86,58+i*7,Math.min(136,Math.max(0,u*490-i*150)),3,paperC)}
  if(k==='fri'){oval(241,61,17,17,u?mint:'#d36858');txt(241,65,'☎',ink,16)}
  R(76,99,180,3,dark);R(76,99,q*180,3,mint)
 }else if(k==='sun'||k==='launch'){
  for(let x=0;x<336;x+=56){R(x,0,5,110,dark);R(x+5,0,50,107,'rgba(251,178,76,'+(.08+q*.34)+')');glow(x+22,35,60,'#ffb75366')}
  for(let i=0;i<17;i++){let y=14+24*Math.abs(sin(i*.58));oval(8+i*20,y,3,4,u||i/17<q?gold:edge);if(u||i/17<q)glow(8+i*20,y,21,'#ffc26c9a')}
  person(170,120,0,4);person(206,119,k==='sun'?9:4,-1,0,0,'reach',u)
 }else if(k==='mon'||k==='sat'){
  for(let n=0;n<2;n++){g.save();g.translate(131+70*n,115);g.scale(2,2);person(0,0,n?(k==='mon'?6:9):0,n?-1:1,0,0,'reach',u);g.restore()}
  if(k==='mon'){slab(67,101,201,27,wood,dark,paperC,6);cup(139+63*q,101)}
  else{let x=136+q*55;R(x,22,3,62,wood);oval(x,24,74,18,'#c85039');R(x-74,24,149,11,'#c85039');R(x-74,34,149,2,gold);for(let i=0;i<80;i++)R(i*53%336,(i*17+t*105)%136,1,6,'#bddfff81')}
 }else if(k==='tue'){
  let x=298-170*q-72*u;slab(x,50,162,62,'#25636a',ink,edge,4)
  for(let n=0;n<5;n++)R(x+7+n*30,54,25,30,'#ffc881')
  oval(x+22,111,10,10,ink);oval(x+132,111,10,10,ink);glow(x,97,61,'#fff49b99');person(49,115,0,2,0,0,'reach',u)
 }else{
  desk()
  if(k==='empty'){slab(71,15,192,98,wood,dark,paperC,4);R(79,20,175,81,dark);slab(73,37+q*57,190,27,wood,dark,edge,3);cup(225,59);card(83,27)}
  else if(k==='seat'){R(107,0,7,54,mint);R(220,0,7,54,mint);slab(99,54,139,71,'#417165',ink,mint,2);card(106,9+(u?48:48*q))}
  else{card(33+112*q+40*u,35);line(223,124,263,63,ink,7);line(226,121,265,64,gold,4)}
 }
}

