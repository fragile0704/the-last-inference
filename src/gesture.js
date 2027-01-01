const handMoves={
 fly:['向左划，送出纸飞机',-1,0],cake:['向下划，切开蛋糕',0,1],lamp:['向下拉灯绳',0,1],bell:['横划拨响风铃',1,0],
 soup:['向上舀一勺汤',0,-1],plant:['向右倾斜水壶',1,0],scope:['向上抬起镜筒',0,-1],books:['向左翻一页',-1,0],
 bread:['向下拉，接过纸袋',0,1],music:['横划唱片换曲',1,0],gift:['← 书签　↑ 纸鹤　→ 星星卡',0,-1],meal:['← 面包　↑ 番茄汤　→ 咖喱饭',0,-1]
}
function setHands(s,cv){
 let hints=$('banter'),box=cv.parentNode,drag=null
 cv.style.touchAction='none'
 let cue=document.createElement('span')
 cue.style.cssText='position:absolute;top:4%;left:50%;transform:translateX(-50%);pointer-events:none;background:#102431ef;color:#ffe2a1;border:1px solid #ddae6e;border-radius:8px;padding:.4em .7em;white-space:nowrap;font-size:clamp(13px,1.35vw,18px)'
 cue.hidden=true;box.append(cue)
 s.cancel=()=>{if(s.doing&&!s.doing.done)hints.textContent='点地面移动，点标记探索。';s.doing=null;drag=null;cue.hidden=true}
 s.start=n=>{
  let [title,x,y,k]=corners[s.v][n],rule=handMoves[k]
  if(['mail','book'].includes(k))return cornerAction(s.v,n)
  s.doing={k,n,x,y,rule,progress:0,arrival:s.clock}
  let friend=s.friends[0]
  if(friend&&Math.abs(friend.x-s.p.x)<21){
   let side=s.p.x>192?-1:1
   s.doing.side=s.p.x+side*27
  }
  s.p.dir=1;s.friends.forEach(f=>{f.dir=f.x>s.p.x?-1:1;f.moving=false})
  if(rule){cue.textContent=rule[0]+'  ·  或按 E';cue.hidden=false;hints.textContent='在画面里沿箭头划动。走开可取消。'}
  else s.finishMove()
 }
 s.finishMove=()=>{
  let a=s.doing
  if(!a||a.start!=null)return
  let {k,n}=a,l=leisure(),j=s.cast[0],note=corners[s.v][n][5]
  cue.hidden=true;a.start=s.clock;a.progress=1
  foley(({bell:'chord',soup:'cup',lamp:'key',camera:'key',meal:'step',scope:'wind'})[k]||'paper')
  if(k==='lamp')l.dim=!l.dim
  if(k==='music'){
   let index=[0,1,2,5][l.trackIndex=((l.trackIndex??-1)+(a.reverse?3:1))%4]
   music(index);s.dance=s.clock+12;note='♪ '+tracks[index][1]
  }
  if(k==='meal'){a.food=['烤面包','番茄汤','咖喱饭'][a.choice??1];hints.textContent='已入座，服务员正在送来'+a.food+'。';return}
  if(k==='camera'){hints.textContent='靠近一点，三秒后快门会响。';return}
  if(k==='cake'&&!l.notes['slice'+dayCode()]){life().bag.push('聚会蛋糕');l.notes['slice'+dayCode()]=true}
  if(k==='bread'&&!s.visit[n])life().bag.push('热面包')
  if(k==='gift'){
   a.item=['小书签','纸鹤','星星卡'][a.choice??1]
   if(j!=null){note=shortName(j)+' 接过'+a.item+'，放进了口袋。';remember(j,'收到你折的'+a.item)}
   else{note='收好了'+a.item+'。';if(!s.visit[n])life().bag.push(a.item)}
  }
  if(k==='lamp')note=l.dim?'灯光变成了月亮的颜色。':'暖色的光落在肩上。'
  if(k==='fly')note='纸飞机飞过了栏杆。'
  if(k==='bench'&&!s.v)note='我们在车站看了一会儿来往的车。'
  commit(a,note)
 }
 function commit(a,note){
  let l=leisure(),j=s.cast[0]
  if(!visitData72())streetEcho(a);afterStop72(s,a);a.done=s.clock;visitDone(s.v,a.n);s.visit[a.n]=true;l.spots[a.k]=note
  if(j!=null)remember(j,stamp()+' · '+corners[s.v][a.n][0]+' · '+note)
  hints.textContent=l.notes['finish'+dayCode()]||note
  save();s.refreshGoal()
  let line=({cake:'给我留一颗草莓！',bread:'趁热分一个吧。',gift:'我会好好收着。',plant:'闻到了吗？薄荷！',music:'来，跟着我。',fly:'快看，飞过去了！',bench:'再坐一会儿吧。',bell:'还有回声呢。',scope:'换我看一眼！',soup:'尝出罗勒味了吗？',lamp:'这样好多了。',books:'这页夹着一张老车票。'})[a.k]
  if(line&&j!=null)s.bubble(line,s.friends[0])
 }
 s.advance=dt=>{
  s.delta=dt;s.clock+=dt
  if(s.doing&&s.v===3){
   for(let [i,f] of s.friends.entries()){
    let x=Math.min(370,Math.max(14,s.p.x+(s.p.x>192?-1:1)*(26+i*24))),y=s.p.y+6
    let len=Math.hypot(x-f.x,y-f.y),ratio=Math.min(1,dt*125/(len||1))
    f.x+=(x-f.x)*ratio;f.y+=(y-f.y)*ratio;f.step+=dt*9;f.moving=len>2;f.dir=f.x>s.p.x?-1:1
    if(s.floorPos)s.floorPos[s.guests.length+i]={x:f.x,y:f.y}
   }
  }else if(s.doing?.side){
   let f=s.friends[0],d=s.doing.side-f.x
   f.x+=Math.sign(d)*Math.min(Math.abs(d),dt*85);f.dir=f.x>s.p.x?-1:1
   f.step+=dt*9;f.moving=Math.abs(d)>1
  }
  let a=s.doing
  if(!a||a.start==null)return
  if(a.k==='meal'&&a.served!=null&&!a.done){commit(a,'坐在'+corners[s.v][a.n][0]+'，接过'+a.food+'。')}
  if(!visitData72()&&a.k==='meal'&&a.done&&s.clock-a.done>1.6&&nearbyMeal(s)){
   s.cancel();extraNight(pageKey(),()=>walkAround());return
  }
  if(a.k==='camera'&&!a.done&&s.clock-a.start>=3){
   let list=hist().photos

   list.unshift([stamp(),'同行 · '+[playerName(),...s.cast.map(shortName)].join('、'),cv.toDataURL(),'outing-'+dayCode()+'-3'])
   Object.assign(printInfo(list[0]),{people:s.cast.slice(),day:netDay(),self:true,camera72:{v:s.v,px:s.p.x,py:s.p.y}})
   foley('key');commit(a,'快门响了，照片已存入相册。')
  }
  if(a.done!=null&&s.clock-a.done>({meal:5,bench:8,fly:3,music:8}[a.k]||2.4))s.cancel()
 }
 cv.onpointerdown=e=>{
  let a=s.doing
  if(drag)return
  if(!a||a.start!=null){s.tap=e.pointerId;return}
  drag={x:e.clientX,y:e.clientY,id:e.pointerId}
  cv.setPointerCapture(e.pointerId)
 }
 cv.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId||!s.doing)return
  let a=s.doing,dx=e.clientX-drag.x,dy=e.clientY-drag.y,d=dx*a.rule[1]+dy*a.rule[2]
  if(['meal','gift'].includes(a.k)){
   a.choice=Math.abs(dx)>Math.abs(dy)?(dx>0?2:0):1
   if(a.choice!==1)d=Math.abs(dx)
  }
  a.reverse=d<0;a.strength=Math.min(1,Math.hypot(dx,dy)/cv.clientWidth*3)
  if(['music','bell'].includes(a.k))d=Math.abs(d)
  a.progress=Math.max(0,Math.min(1,d/(cv.clientWidth*.1)))
 }
 cv.onpointercancel=()=>{s.tap=null;drag=null;if(s.doing)s.doing.progress=0}
 cv.onpointerup=e=>{
  if(s.tap===e.pointerId){s.tap=null;s.point(e);return}
  if(!drag||drag.id!==e.pointerId)return
  cv.onpointermove(e);drag=null
  let a=s.doing
  if(a.progress>.38)s.finishMove()
  else if(a.strength<.04){s.point(e)}
  else a.progress=0
 }
}
function activePerson(s,o){
 let a=s.doing,phase=(s.clock-(a?.arrival??s.clock)),sit=['bench','meal'].includes(a?.k),dance=(s.partnerDance||s.clock<s.dance)&&!s.moving,photo=a?.k==='camera',me=o.j===-1
 let dir=photo?0:sit?(me?1:-1):o.dir,x=o.x,y=o.y
 if(a){
  let seat=sit||photo,f=Math.min(1,phase*3)
  if(seat){
   let rank=me?0:1+s.cast.indexOf(o.j),offset=rank%2?1:-1
   let place=photo?Math.max(20+12*s.cast.length,a.x)+(rank-s.cast.length/2)*24:a.x+offset*((a.k==='meal'?32:12)+Math.floor(rank/2)*23)
   x+=(Math.max(12,Math.min(372,place))-x)*f
   y+=(a.y+(photo?18:5)+Math.floor(rank/3)*23-y)*f
  }
 }
 let pose=sit?'sit':dance||photo||a?'reach':'',amount=a&&a.start==null?a.progress:.72+.27*sin(t*6)
 if(s.partnerDance&&me)x+=((s.circle.beat%2)?-1:1)*9*Math.max(0,1-(s.clock-(s.circle.kick??-1))*2)
 if(dance){x+=sin(t*7+o.j)*3;y-=Math.abs(sin(t*7))*4}
 g.save();g.translate(round(x),round(y));g.scale(1.19,1.19)
 person(0,0,me?0:o.j+4,dir,o.moving?1:0,o.step,pose,amount,me&&s.talking?'talk':a||dance||s.groupPhoto?me||photo?'smile':'talk':'')
 if(a?.served||a?.k==='soup'&&a.done){let h=-18-5*sin(t*4);oval(6,h,5,2,paperC);oval(6,h-1,4,a.choice===0?3:1,a.choice===0?'#e69843':a.choice===2?'#eca534':'#df5938')}
 g.restore()
}
function handArt(s){
 let a=s.doing
 if(!a)return
 let {k,x,y,progress:q,rule}=a,h=s.clock-(a.start??s.clock),p=s.p
 if(a.start==null){
  let [,dx,dy]=rule,u=x+dx*(9+24*q),v=y-24+dy*(9+24*q)
  glow(x,y-20,32,'#ffda8466')
  line(x,y-24,u,v,gold,2)
  for(let r of [-1,1])line(u,v,u-6*dx+r*4*dy,v-6*dy+r*4*dx,paperC,2)
 }
 if(k==='camera'){
  if(h<2.9)txt(x+38,y-38,String(3-Math.floor(h)),gold,15)
  if(a.done&&!stillCamera())R(0,0,384,288,'rgba(255,236,196,'+Math.max(0,.48-(s.clock-a.done)*2)+')')
 }
 if(k==='fly'&&q){let u=x-h*(85+35*(a.strength??.6)),v=y-30-h*34-48*sin(h*1.52);line(u,v,u+16,v-6,paperC,3);line(u,v,u+12,v+3,mint,2)}
 if(k==='bell'&&q)for(let i=-1;i<=1;i++){
  let u=x+i*5+sin(t*12+i)*7*q
  line(x+i*5,y-37,u,y-32,paperC);R(u,y-32,3,11,mint)
 }
 if(k==='bell'||k==='music')for(let i=0;i<3;i++)txt(x+i*11-11+sin(t*5+i)*5,y-30-(h*17+i*10)%34,'♪',gold,10)
 if(k==='plant'){
  let u=x+19-q*8;slab(u,y-37,11,8,mint,dark,edge,2);line(u,y-34,u-9,y-32,edge,2)
  if(q)for(let i=0;i<6;i++)R(x-2+sin(i)*6,y-32+(t*24+i*3)%17,2,3,'#9cdeff')
 }
 if(k==='lamp')line(x+6,y-30,x+6,y-15+12*q,gold,2)
 if(k==='scope'&&q){oval(x,59,35,35,ink);oval(x,59,32,32,'#243a5a');oval(x+10-10*q,62,10+13*q,10+13*q,paperC);for(let i=0;i<8;i++)oval(x+14*sin(i*3),60+13*sin(i),2+i%4,2+i%4,'#d2c59f')}
 if(k==='books'){R(x-15,y-36,30,19,paperC);R(x+11-q*22,y-36,2,19,wood);for(let i=0;i<4;i++)R(x-12,y-33+i*4,9,1,edge)}
 if(k==='cake')line(x-5,y-35+q*10,x+5,y-30+q*10,edge,2)
 if(['bread','cake','gift'].includes(k)&&q){
  let end=s.friends[0]??p,f=Math.min(1,h*1.3),u=p.x+10+(end.x-p.x-10)*f,v=p.y-19+(end.y-p.y)*f-10*sin(f*Math.PI)
  if(k==='gift'&&a.item==='小书签'){R(u-2,v-9,5,13,mint);R(u,v-12,1,5,gold)}
  else if(k==='gift'&&a.item==='星星卡'){R(u-6,v-8,13,10,paperC);txt(u,v,'★','#be673e',9)}
  else if(k==='gift'){line(u-7,v-5,u,v,paperC,3);line(u,v,u+6,v-6,paperC,3);line(u,v,u+4,v+2,mint,2)}
  if(k==='bread'){R(u-5,v-6,10,11,'#b97a47');oval(u,v-7,5,4,gold);R(u-3,v-1,6,2,paperC)}
  if(k==='cake'){oval(u,v+1,8,2,paperC);R(u-5,v-5,10,5,'#c07951');R(u-5,v-6,10,2,paperC);oval(u,v-8,2,2,'#f15957')}
 }
}
