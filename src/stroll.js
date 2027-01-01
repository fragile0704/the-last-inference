// Walkable foreground, in the same pixel coordinate system as the four backdrops.
const corners=[
 [['面包窗',41,151,'bread','买两只面包','刚出炉的面包把纸袋烘得暖暖的。'],['邮筒',150,148,'mail','寄张明信片','盖好邮戳，寄给以后搬家的自己。'],['旧书摊',303,150,'books','翻开旧画册','有人用铅笔画了一辆车，旁边写着「慢点开」。'],['车站',77,239,'bench','坐一班车的时间','空车驶过。车窗里映出路灯的倒影。'],['路灯',292,228,'lamp','试试灯绳','细雨在灯下变成一条条金线。']],
 [['靠窗桌',58,158,'meal','点菜入座','坐下吃点东西。'],['汤锅',185,147,'soup','尝一勺汤','番茄汤里有一片烤过的罗勒叶。'],['点唱机',322,155,'music','换一首曲子','木头音箱里响起一段钢琴。'],['厨房桌',111,235,'meal','点菜入座','隔壁厨房正在烤面包。'],['留言簿',268,236,'book','写一句留言','服务员把本子放回老位置。']],
 [['薄荷盆',50,159,'plant','浇点水','揉一揉叶尖，手心全是薄荷味。'],['望远镜',203,151,'scope','对准月亮','月亮边缘凹凸不平，像刚掰开的饼。'],['风铃',340,155,'bell','拨一下风铃','三声清响，最后一声特别长。'],['长椅',95,234,'bench','并肩坐一会儿','楼下的灯慢慢亮起来。'],['纸飞机',291,233,'fly','放飞纸飞机','飞机兜了一个圈，落在栏杆另一边。']],
 [['拍立得',54,149,'camera','定时合影','把今天放进相册。'],['彩灯',185,146,'lamp','切换灯色','灯泡亮起来，墙上多了一圈彩色的影子。'],['礼物桌',315,156,'gift','折一件小礼物','桌上有纸和丝带。'],['唱机',98,235,'music','挑一首舞曲','大家停下来说话，听完了那个乐句。'],['蛋糕',271,230,'cake','分一块蛋糕','盘底还有一小片巧克力，留给最后到的人。']]
]
let outsideView=null
function leaveOffice(v,party,story=false){
 let l=leisure()
 if(visitData72()&&party===l.party&&!story){visitData72().photo=null;l.out=v;save();walkAround();return}
 l.repeat72=null;l.meet72=null;l.party=party.filter(j=>present(j));l.out=v;l.story=story;save()
 walkAround()
}
function returnInside(){
 let l=leisure()
 goodbye72();l.meet72=null;l.repeat72=null;l.out=null;l.party=[];l.story=false;outsideView=null;save();play()
}
function switchStreet(){
 let l=leisure()
 deskUI('接着去哪儿？',()=>venueNames.map((name,v)=>btn(name,()=>leaveOffice(v,l.party,l.story),v===l.out?'active':'')).join('')+btn('回办公室',returnInside),walkAround,l.party.map(shortName).join(' · ')||'自由探索')
}
function outdoorOpen(v,x,y){
 return x>=11&&x<=373&&y>=132&&y<=(v===0?248:278)&&!(v===1&&y>232&&y<260&&(Math.abs(x-50)<31||Math.abs(x-332)<31))&&!corners[v].some(([,a,b,k])=>Math.abs(a-x)<(['bench','meal','books','gift','cake'].includes(k)?29:18)&&y>b-19&&y<b+6)
}
function strollPath(v,p,x,y){
 const w=97,cell=(x,y)=>Math.round(x/4)+w*Math.round(y/4),start=cell(p.x,p.y)
 let prev=new Map([[start,null]]),queue=[start],best=start,min=Infinity
 for(let i=0;i<queue.length;i++){
  let q=queue[i],dx=q%w*4,dy=Math.floor(q/w)*4,d=(dx-x)**2+(dy-y)**2
  if(d<min){min=d;best=q;if(d<5)break}
  for(let m of [q+1,q-1,q+w,q-w]){
   if(prev.has(m)||!outdoorOpen(v,m%w*4,Math.floor(m/w)*4))continue
   prev.set(m,q);queue.push(m)
  }
 }
 let path=[]
 for(let q=best;q!==start;q=prev.get(q))path.push([q%w*4,Math.floor(q/w)*4])
 return path
}
function walkAround(){
 let l=leisure(),v=l.out
 if(v==null)return play()
 reset();mode='panel';openPage='stroll';back=returnInside;target=null;route=[]
 if(l.ready){l.launch=t;l.ready=false}
 let p=l.positions[v]??={x:192,y:208,dir:0,step:0},cs=corners[v],trail=[],cast=l.party
 let story=l.story&&!afterStory(),ready=story&&venues[v]===todayPage()[4]
 if(!outdoorOpen(v,p.x,p.y)){p.x=192;p.y=208}
 let friends=cast.map((j,i)=>({j,x:p.x+(i%2?-1:1)*(26+Math.floor(i/2)*31),y:p.y,dir:0,step:0}))
 for(let f of friends)if(!outdoorOpen(v,f.x,f.y)){f.x=p.x;f.y=p.y}
 const next=()=>{if(ready)runDay(todayPage());else if(story)leaveOffice(venues.indexOf(todayPage()[4]),cast,true);else sunset()}
 let paths=[],dest=null,footfall=0,walk=0,nearby=-1,talkTime=0,saved=0,steps=0
 let visit=l.visits[v]??={};let s={place:venues[v],cast,story,free:true,p,friends,v,visit}
 let meet=visitData72();if(meet&&v===3)s.guests=[]
 let tripod=null
 s.find72=(x,y,pic)=>{s.leaveGroup?.();s.cancel();dest=null;paths=strollPath(v,p,x,y);tripod=pic}
 function look(n){if(n>=0){save();foley('step')
  let plan=destinationNow(s)
  if(plan.story&&plan.n===n)return next()
  if(offeredMoment()?.[0]===n)return meetHere()
  s.start(n)}else if(cast.length)talkOutside(cast[0],walkAround)}
 function use(){look(nearby)}
 layer.innerHTML='<div class="walkTop"><b>'+venueNames[v]+'　·　'+stamp()+'</b><div>'+btn('相机',()=>finder70(s,walkAround))+btn('群聊',()=>openRoom(walkAround))+btn('换地点',switchStreet)+btn('回办公室',returnInside)+'</div></div><div class="walkFoot"><div id="banter">点地面移动，点标记探索。键盘 WASD 走动，E 互动。</div><div>'+btn('附近地图',use,'inspect')+btn(cast.length?'和同伴聊聊':'约同事',()=>{
  if(!cast.length)return outings(null,walkAround)
  if(cast.length===1)return talkOutside(cast[0],walkAround)
  deskUI('想和谁说话？',()=>cast.map(j=>btn(shortName(j),()=>talkOutside(j,walkAround))).join(''),walkAround,'同行')
 })+(!meet&&(story||afterStory())?btn(story?(ready?'继续 · '+todayPage()[3]:'回到约定地点'):'今天的日记',next,'active'):'')+'</div></div>'
 let hintBox=$('banter'),action=layer.querySelector('.inspect')
 let focus=offeredMoment()
 if(focus){hintBox.textContent=shortName(breakDay()[1])+'　去'+cs[focus[0]][0]+'看看吧。';talkTime=15}
 s.clock=0
 s.move=dt=>{
  s.advance?.(dt)
  if(tripod&&!paths.length){let pic=tripod;tripod=null;return finder70(s,walkAround,pic,true)}
  if(meet&&s.talkAt72&&s.clock>s.talkAt72&&!s.circle&&!s.moving){s.talkAt72=0;return meet.group?round72(meet):talk72(meet.j)}
  if(openPage!=='stroll')return
  let dx=+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft),dy=+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)
  let ox=p.x,oy=p.y,budget=dt*91
  if(dx||dy){tripod=null;
   if(s.doing)s.cancel()
   dest=null;paths=[]
   let scale=budget/Math.hypot(dx,dy)
   if(outdoorOpen(v,p.x+dx*scale,p.y))p.x+=dx*scale
   if(outdoorOpen(v,p.x,p.y+dy*scale))p.y+=dy*scale
  }else while(paths.length&&budget>0){
   let [x,y]=paths.at(-1),len=Math.hypot(x-p.x,y-p.y)
   if(len<=budget){p.x=x;p.y=y;budget-=len;paths.pop()}
   else{p.x+=(x-p.x)*budget/len;p.y+=(y-p.y)*budget/len;budget=0}
  }
  walk=Math.hypot(p.x-ox,p.y-oy)
  s.moving=walk>.01
  if(s.moving){
   footfall+=walk;if(footfall>24){foley('step');footfall=0}
   s.hud?.();if(!meet)surprise(s,steps)
   p.dir=round(Math.atan2(p.x-ox,p.y-oy)*4/Math.PI);p.step+=walk*.15;steps+=walk
   if(!trail.length||dist(trail[0],p)>=2)trail.unshift({x:p.x,y:p.y,dir:p.dir})
   if(trail.length>60)trail.pop()
   if(!meet&&steps>80&&talkTime<=0&&cast.length&&!s.story){
    let n=Math.floor(steps/80)-1,j=cast[n%cast.length]
    hintBox.textContent=shortName(j)+'　'+[['那边面包刚出炉。','我们可以搭下一班车。'],['今天坐靠窗的位子吗？','我听见汤锅在响。'],['从这儿能看见那条街。','风把纸都吹跑了。'],['合影给你留中间。','我去留两块蛋糕。']][v][n%2];talkTime=6
   }
  }
  for(let [i,f] of friends.entries()){
   if(s.doing||v===3)continue
   let a=trail[(i+1)*11],n=a&&dist(f,a)
   f.moving=false
   if(n>1){
    let ratio=Math.min(1,dt*104/n),x=f.x+(a.x-f.x)*ratio,y=f.y+(a.y-f.y)*ratio
    if(outdoorOpen(v,x,y)){f.x=x;f.y=y}
    else{f.x=a.x;f.y=a.y}
    f.moving=true;f.step+=ratio*n*.16;f.dir=a.dir
   }
  }
  talkTime-=dt
  let nearest=40;nearby=-1
  cs.forEach(([,x,y],i)=>{let d=Math.hypot(x-p.x,y-p.y);if(d<nearest){nearest=d;nearby=i}})
  s.partyTick?.(dx||dy,!paths.length&&dest==null)
  if(!meet&&!paths.length&&dest==null&&s.clock>0)justHere(s,steps)
  let title=s.nearParty?.()||(nearby<0?'附近地图':cs[nearby][0]+' · E')
  if(action.textContent!==title)action.textContent=title
  if((saved+=dt)>4){save();saved=0}
  if(!paths.length&&dest!=null){let n=dest;dest=null;if(Math.hypot(cs[n][1]-p.x,cs[n][2]-p.y)<42)look(n)}
 }
 function headTo(n){tripod=null;
  s.leaveGroup?.()
  if(s.doing?.n===n&&s.doing.start==null)return s.finishMove()
  s.cancel();dest=n;paths=strollPath(v,p,cs[n][1],cs[n][2]+15)}
 function spots(){deskUI(venueNames[v],()=>cs.map(([title],i)=>btn((visit[i]?'✓ ':'')+title,()=>{walkAround();outsideView.headTo(i)})).join(''),walkAround,'点击自动走过去')}
 let cv=mountStage(s)
 sceneGuide(s,cv,headTo);setHands(s,cv)
 if(v===3){
  partyRoom(s,cv,(x,y)=>{dest=null;paths=strollPath(v,p,x,y)})
  hintBox.textContent='点同事走过去加入，或走到身边按 E。聊天时走开即可退出。'
 }
 if(meet)controls72(s)
 else if(cast.length){
  let more=document.createElement('div')
  more.innerHTML=cast.map(j=>btn((leisure().notes['personal'+j]?'重聊 · ':'')+manner[j][0],()=>personalScene(j,walkAround))).join('')
  layer.querySelector('.walkFoot').append(more)
  newArrival(s)
 }
 if(!meet&&l.repeat72)station72(s,{photo:l.repeat72})
 s.point=e=>{tripod=null;

  let b=cv.getBoundingClientRect(),x=(e.clientX-b.x)*384/b.width,y=(e.clientY-b.y)*288/b.height
  if(s.circle&&s.groupPoint(x,y))return
  let n=cs.findIndex(([,a,b])=>Math.abs(x-a)<24&&y>=b-58&&y<=b+5)
  if(!(n>=0&&Math.abs(x-cs[n][1])<=16&&Math.abs(y-cs[n][2]+15)<15)&&s.groupPoint?.(x,y))return
  if(n>=0)return headTo(n)
  s.cancel()
  let f=friends.find(f=>Math.abs(x-f.x)<12&&y>f.y-35&&y<=f.y)
  if(f)return talkOutside(f.j,walkAround)
  paths=strollPath(v,p,x,y);dest=null
 }
 outsideView={p,v,s,headTo,use:()=>s.groupUse?.()?null:s.doing&&s.doing.start==null?s.finishMove():nearby<0?spots():use(),next:!meet&&(story||afterStory())?next:null}
 action.onclick=e=>{e.stopPropagation();outsideView.use()}
}
function cornerAction(v,n){
 let l=leisure(),[title,,,k]=corners[v][n],j=l.party[0]
 block(title,()=>'<p>'+(l.spots[k]?safe(l.spots[k]):'想给下次来到这里的人写点什么？')+'</p>'+field(),walkAround)
 bindText(q=>{
  visitDone(v,n);foley('paper')
  l.visits[v][n]=true;l.spots[k]=q
  if(j!=null)remember(j,stamp()+' · '+title+' · '+q)
  save();walkAround()
 },'写下几句话')
}
function drawWalk(s){
 let {p,v,friends,visit}=s,l=leisure(),out=v===0||v===2
 R(0,126,384,162,out?'#324358':'#775043')
 for(let y=126;y<290;y+=out?16:9){
  R(0,y,384,1,out?'#1e3345':'#4b3033')
  for(let x=(y%7)*9;x<384;x+=65)R(x,y,1,out?16:9,'#16273772')
 }
 if(!out){R(27,179,330,32,'#662f39');R(30,182,324,26,'#a45746');R(32,184,320,22,'#743340');for(let i=40;i<350;i+=16)txt(i,199,'◆','#dea874',8)}
 if(!v)for(let i=0;i<123;i++){let x=i*73%384,y=126+(t*114+i*37)%162;line(x,y,x-1,y+4,'#cde8ff42');if(i%5===0)R(x,133+i*33%150,12,1,'#ffbc6745')}
 if(v===2){for(let i=0;i<8;i++){let x=32+i*46;R(x,265,24,5,ink);R(x,266,24,1,edge)}}
 fillTown(s);later72(s)
 let moment=offeredMoment()
 let sprites=corners[v].map((item,n)=>({item,n,y:item[2]}))
 if(s.shoot70){
  let {group,selected,people,visible}=s.shoot70
  let others=s.empty70?[]:[...(s.locals||[]),...(v===3?[]:friends)].filter(o=>{
   let j=o.local?o.id-4:o.j
   if(j>=0&&selected.has(j))return false
   if(j>=0&&visible(o))people.push(j)
   return true
  })
  sprites.push(...others,...group.map(o=>({...o,posing:true})))
 }else{
 s.locals=crowd(s,v);sprites.push(...s.locals)
 sprites.push({...p,j:-1,moving:s.moving},...(v===3&&!s.doing?[]:friends))
 }
 for(let o of sprites.sort((a,b)=>a.y-b.y)){
  if(o.posing){s.shoot70.actor(o);continue}
  if(o.local){drawLocal(o);continue}
  if(!o.item){activePerson(s,o);continue}
  let [name,x,y,k]=o.item
  oval(x,y,24,4,'#0c18245c')
  if(k==='bench'){
   for(let a of [-18,16])R(x+a,y-21,3,21,ink)
   for(let a of [-20,-15,-9])slab(x-22,y+a,44,4,wood,dark,'#dfaa70',1)
  }else if(k==='lamp'||k==='bell'){
   R(x-2,y-39,4,39,ink);R(x-8,y-3,16,3,dark);R(x-8,y-39,16,3,ink)
   for(let i=-1;i<2;i++){let c=k==='bell'?mint:l.dim?'#649cc2':gold;R(x+i*5,y-36,4,11+i*2,c);glow(x,y-32,23,c+'44')}
  }else if(k==='plant'){
   slab(x-9,y-14,18,13,'#a64832',wood,paperC,2)
   for(let i=0;i<7;i++){let a=x+sin(i*2+t*.5)*12;line(x,y-12,a,y-18-i*2,'#74be77');oval(a,y-18-i*2,5,3,visit[o.n]?mint:'#629e57')}
  }else if(k==='scope'){
   line(x-12,y,x,y-25,ink,3);line(x+12,y,x,y-25,ink,3);line(x-12,y-21,x+9,y-31,paperC,7);R(x+11,y-32,6,9,mint)
  }else if(k==='mail'){
   slab(x-10,y-29,20,28,'#ac4141',dark,'#ee7c57',4);R(x-7,y-25,14,4,ink);R(x-4,y-14,9,6,paperC)
  }else{
   slab(x-19,y-15,38,14,wood,dark,'#d5a569',5);R(x-13,y-10,26,10,dark)
   if(k==='books')for(let i=0;i<8;i++)R(x-15+i*4,y-30+i%4,3,12,[mint,gold,'#d25547'][i%3])
   if(k==='camera'){R(x-11,y-32,22,14,ink);R(x-9,y-35,6,3,paperC);oval(x,y-25,6,6,edge);oval(x,y-25,4,4,ink);R(x,y-27,2,2,mint)}
   if(k==='music'){oval(x,y-21,14,6,ink);oval(x,y-21,5,3,gold);line(x+13,y-30,x+6,y-20,edge,2)}
   if(k==='gift'){R(x-10,y-32,21,13,'#ce5861');R(x-2,y-32,4,13,gold);R(x-10,y-30,21,3,gold)}
   if(k==='cake'){R(x-14,y-25,28,7,'#c9704f');oval(x,y-25,14,4,paperC);for(let i=-1;i<=1;i++)oval(x+i*7,y-27,3,2,'#b54131')}
   if(k==='soup'){oval(x,y-22,13,7,ink);oval(x,y-25,12,4,'#d5553c');for(let i=0;i<12;i++)R(x+3*sin(t*4+i),y-28-i,1,1,'#ffffbd88')}
   if(k==='bread')for(let i=-1;i<=1;i++){oval(x+i*9,y-23,6,5,'#cc7c3f');R(x+i*9,y-27,2,6,paperC)}
   if(k==='meal')for(let a of [-9,9]){oval(x+a,y-20,7,3,paperC);oval(x+a,y-20,4,2,wood);R(x+a-1,y-27,3,6,mint)}
   if(k==='book'||k==='fly'){R(x-11,y-27,22,9,paperC);R(x,y-27,1,9,dark);line(x+2,y-23,x+10,y-28,ink,2)}
  }
  let y0=y-47+sin(t*2+o.n)
  if(!s.shoot70&&moment?.[0]===o.n){txt(x,y0-12,'◆',gold,12);glow(x,y0-16,18,'#ffd7796a')}
  if(!s.hud)txt(x,y0,name,gold,9)
 }
 if(s.shoot70)return
 handArt(s)
 if(s.groupPhoto&&s.circle?.shot-s.clock>.2)txt(s.circle.x,s.circle.y-50,String(Math.ceil(s.circle.shot-s.clock)),gold,16)
 if(v===2&&l.launch!=null&&t-l.launch>=0&&t-l.launch<3){let x=295-(t-l.launch)*98,y=215-(t-l.launch)*51+10*sin(t*6);line(x,y,x+13,y-6,paperC,2);line(x,y,x+10,y+2,paperC,2)}
}
