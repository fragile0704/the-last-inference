// A temporary blocking rehearsal. Never move a scheduled worker or interrupt an encounter.
function disposition70(j,others){
 let links=others.filter(b=>b>=0&&b!==j).map(b=>teamTie(j,b))
 let close=closeness(j),tense=links.some(n=>n<0)||close<0
 if(tense)return 'avoid'
 if(!visitData72()&&(tenseWeek()||['chair','box','wave'].includes(beat68())))return close>0||links.some(n=>n>0)?'stay':'quiet'
 return close>0||links.some(n=>n>0)?'lean':['wave','thumb','still','wave','still','thumb','wave','still'][j]
}
function portrait70(j,style,side){
 let low=style==='quiet'||style==='avoid',near=style==='lean'||style==='stay',id=j<0?0:j+4
 g.save()
 if(near)g.transform(1,0,-side*.092,1,0,0)
 person(0,0,id,style==='avoid'?-2*side:near?side:0,0,0,low?'bend':style==='thumb'?'reach':'',low?.55:.85,low||style==='stay'?'worry':style==='still'?'':'smile')
 if(near||style==='wave'||style==='thumb'){
  let raised=!near,thumb=style==='thumb'
  g.scale(near?side:-side,1)
  let x=near?13:thumb?9:12+round(2*sin(t*5+j)),y=near?-19:thumb?-18:-26
  let coat=id?outfits[j][0]:'#597692'
  for(let n of [5,3]){let c=n===5?ink:coat;line(5,-19,9,-15,c,n);line(9,-15,x,y,c,n)}
  R(x-2,y-2,4,4,'#efb488')
  if(raised){R(x-2,y-4,1,3,'#ffc69a');if(!thumb)R(x+1,y-5,1,4,'#ffc69a')}
 }
 g.restore()
}
let lensKeys70
function finder70(out=null,close=()=>mobile(),prior=null,gather=false,visitors=[]){
 let anchor=prior&&place72(prior),office=anchor?.r,ref=prior&&printInfo(prior)
 let origin=out?out.p:state,player=origin,room=out?null:rooms[office??state.room],ox=room?.ox||0,oy=room?.oy||0
 if(office!=null)origin=player={x:anchor.px??ox+288,y:anchor.py??oy+302}
 let width=out?384:W,height=out?288:H,place=out?out.place:pair(names[room.r])
 let roster=out?(out.v===3&&!visitData72()?company().map(c=>c.j):out.cast):crew.filter(c=>present(c.j)&&flag('power')||visitors.includes(c.j)).map(c=>c.j)
 let x=player.x,y=player.y-20,z=1,selected=new Map(),inc=true,frame,clock=performance.now(),beat=beat68()
 reset();mode='panel';openPage='finder';back=close
 layer.innerHTML='<div class="studio70"><div class="glass70"><canvas id="lens" width="768" height="432"></canvas><i></i><span id="exposure"></span></div><div class="rail70"><small>'+safe(stamp()+'　/　'+place)+'</small><div>拖动取景 · 双指或滚轮变焦</div><div>'+btn('－',()=>zoom(z/1.23))+btn('回中',center)+btn('＋',()=>zoom(z*1.23))+'</div><div id="call70"></div><div id="who70"></div><div id="say70" aria-live="polite"></div><div>'+btn('返回',close)+btn('拍照',shoot,'active')+'</div></div></div>'
 let cv=$('lens'),ctx=cv.getContext('2d'),hands=new Map(),say=$('say70')
 let clamp=(n,a,b)=>Math.min(b,Math.max(n,a)),span=()=>320/z
 function bounds(){let a=span()/2,b=a*9/16;x=clamp(x,ox+a,ox+width-a);y=clamp(y,oy+b,oy+height-b)}
 function zoom(v,u=0,w=0){
  let before=span();z=clamp(v,320/width,4);x+=u*(before-span());y+=w*(before-span());bounds()
 }
 function center(){
  let seats=[player,...[...selected.values()].map(f=>f.to)],xs=seats.map(f=>f.x),ys=seats.map(f=>f.y)
  x=(Math.min(...xs)+Math.max(...xs))/2;y=(Math.min(...ys)+Math.max(...ys))/2-20
  zoom(selected.size?Math.min(2.45,320/(Math.max(...xs)-Math.min(...xs)+60),180/(Math.max(...ys)-Math.min(...ys)+64)):1)
 }
 function formation(){
  let ids=[...selected.keys()],i=0
  // Search for a continuous strip of floor first. Keep the virtual tripod independent of the save.
  player=origin
  let clear=(u,v)=>out?u>=17&&u<=367&&outdoorOpen(out.v,u,v)&&!corners[out.v].some(([,cx,cy,k])=>cy>v&&cy-v<(['lamp','bell'].includes(k)?38:27)&&Math.abs(cx-u)<27):region(u,v)===room.r&&free(u,v)&&
   !room.list.some(o=>o.h&&o.k!=='guest'&&visibleEra(o)&&o.y>v&&o.y<v+58&&Math.abs(o.x-u)<o.w/2+9)
  let score=Infinity,slots=[0,...ids.map((j,n)=>(n%2?1:-1)*(21*(1+Math.floor(n/2))+(disposition70(j,ids)==='avoid'?9:0)))]
  if(ids.length)for(let b=-72;b<=72;b+=6)for(let a=-72;a<=72;a+=6){
   let u=origin.x+a,v=origin.y+b,dd=a*a+b*b+(ids.length>=5&&out?(u-198)**2*.45:0)
   if(dd<score&&slots.every(offset=>clear(u+offset,v))){score=dd;player={x:u,y:v}}
  }
  let seats=[player]
  for(let [j,f] of selected){
   f.style=disposition70(j,ids)
   let sign=i%2?1:-1,d=(Math.floor(i/2)+1)*21+(f.style==='avoid'?9:0)
   let best=Infinity,to=null
   for(let a=-126;a<=126;a+=3)for(let b=-48;b<=48;b+=6){
    let u=player.x+a,v=player.y+b,cost=(a-sign*d)**2+3*b*b
    if(cost>=best||seats.some(p=>Math.abs(p.x-u)<19&&Math.abs(p.y-v)<36))continue
    if(!clear(u,v))continue
    to={x:u,y:v,r:room?.r};best=cost
   }
   if(!to){selected.delete(j);say.textContent='这里太窄了，换块空地吧。';continue}
   seats.push(to);f.to=to;f.side=to.x<player.x?1:-1;i++
   let path=out?strollPath(out.v,f,to.x,to.y).map(([x,y])=>({x,y})):routeFor({...f,r:region(f.x,f.y)},to)
   f.path=[to,...path];f.pace=Math.max(76,path.reduce((sum,p,k)=>sum+dist(p,path[k+1]||f),0)/2.8)
  }
  center();controls70();draw(performance.now())
 }
 function invite(j){
  say.textContent=''
  if(selected.has(j))selected.delete(j)
  else{
   let o=out?(out.locals?.find(p=>p.id===j+4)||out.friends.find(p=>p.j===j)):visitors.includes(j)?origin:obj(165+j)
   selected.set(j,{j,x:o?.x??player.x,y:o?.y??player.y})
  }
 }
 function controls70(){
  let box=$('who70'),call=$('call70')
  function button(el,name,fn,on){
   let b=document.createElement('button');b.textContent=name;b.onclick=fn;b.setAttribute('aria-pressed',String(on));el.append(b)
  }
  box.replaceChildren();call.replaceChildren()
  if(roster.length)button(call,selected.size?'散开':'招呼合影',()=>{if(selected.size)selected.clear();else roster.forEach(invite);formation()},false)
  button(call,inc?'我也入镜':'我来掌镜',()=>{inc=!inc;controls70()},inc)
  for(let j of roster)button(box,shortName(j),()=>{invite(j);formation()},selected.has(j))
 }
 function actor(f){
  g.save();g.translate(round(f.x),round(f.y))
  if(f.path?.length)person(0,0,f.j+4,f.dir,1,f.step)
  else portrait70(f.j,f.style,f.side)
  g.restore()
 }
 function draw(now,empty=false){
  if(!cv.isConnected)return
  let dt=clamp((now-clock)*.001,0,.06);clock=now;bounds()
  let w=span(),h=w*9/16,left=x-w/2,top=y-h/2,old=g
  let visible=o=>Math.abs(o.x-x)<w/2-5&&Math.abs(o.y-26-y)<h/2-6,people=[],poses={},moving=false
  let group=[...selected.values()]
  for(let f of group){
   let budget=dt*f.pace
   while(budget>0&&f.path.length){
    let p=f.path.at(-1),d=dist(f,p),step=Math.min(d,budget)
    f.dir=p.x<f.x?-2:2;f.step=(f.step||0)+step*.16
    if(d<=step){Object.assign(f,{x:p.x,y:p.y});f.path.pop()}
    else{f.x+=(p.x-f.x)*step/d;f.y+=(p.y-f.y)*step/d}
    budget-=step
   }
   if(f.path.length)moving=true
   if(visible(f)){people.push(f.j);poses[f.j]=f.path.length?'walk':f.style}
  }
  if(empty)group=[]
  if(inc&&!empty)group.push({x:player.x,y:player.y,j:-1,side:1,style:!selected.size?'still':tenseWeek()?'quiet':'wave'})
  g=ctx;g.save();g.imageSmoothingEnabled=false
  try{
   g.scale(cv.width/w,cv.width/w);g.translate(-left,-top)
   if(out){
    let s={...out,hud:true,empty70:empty,shoot70:{selected,group,actor,visible,people},doing:null,server:out.server&&{...out.server},delta:0}
    drawEvening(s)
   }else{
    if(!room.can)roomArt(room)
    g.drawImage(room.can,ox,oy);if(activeEra())epochDecor(room);officeSet(room,beat)
    let list=room.list.filter(o=>visibleEra(o)&&!(empty&&['guest','worker','artist','friend'].includes(o.k))&&!(o.k==='guest'&&selected.has(o.j)))
    for(let o of [...list,...group].sort((a,b)=>(a.flat?-1:a.y)-(b.flat?-1:b.y))){
     if(group.includes(o)){actor(o);continue}
     if(o.k==='guest'&&isWorking(o)&&visible(o))people.push(o.j)
     g.save();prop(o);g.restore()
    }
    if(flag('power'))for(let a of [132,446])glow(ox+a,oy+70,94,'#ffb05b42')
   }
  }finally{g.restore();g=old}
  if(empty)return
  let pairShot=!out&&duet?.age>=0&&duet.pair.every(o=>!selected.has(o.j)&&visible(o))?duet:null
  let self=inc&&visible(player),on=[...new Set(people)],posed=Object.keys(poses).length
  frame={place,camera72:{v:out?.v,r:room?.r,px:origin.x,py:origin.y,x,y,z},from72:ref?.id,reunion72:visitData72()?.group||undefined,people:on,poses,self,beat,kind:pairShot?.kind||(posed?(out?.v===3?'party':'photo'):'place'),action:posed?(self?'pose':'snap'):undefined,parted:pairShot?.kind==='rift'&&pairShot.age>6}
  $('exposure').textContent=z.toFixed(1)+'×　'+(moving?'正在赶来…':(on.length+Number(self))+' 人入镜')
  let line=Object.values(poses)
  if(!selected.size)say.textContent=''
  if(!line.length&&selected.size)say.textContent=moving?'「等我一下！」':'点回中，找回大家。'
  if(line.length)say.textContent=moving?'「等一下！给我留个位置。」':line.includes('avoid')?'「我站边上就行。」':line.includes('stay')?'「靠我这边一点。嗯，就这样。」':line.includes('quiet')?'「今天就别喊茄子了吧。」':line.includes('lean')?'「往这儿挤挤，还差半个肩膀。」':'「拍了吗？我刚才眨眼了。」'
 }
 function shoot(){
  if(!cv.isConnected)return
  draw(performance.now());foley('key')
  if(frame.people.length||frame.self){
   let snap=document.createElement('canvas');snap.width=384;snap.height=216
   draw(clock,true);snap.getContext('2d').drawImage(cv,0,0,384,216)
   let blank=snap.toDataURL('image/webp',.82)
   draw(clock);frame.blank=blank
  }
  let shot=addSnap(cv,frame)
  if(!shot)return dialog('没有存下照片','存储空间不足。',[],close)
  if(prior){
   let m=visitData72()
   if(m){m.pair=shot[4].id;m.photo=null}
   let shared=frame.people.find(j=>ref.people.includes(j)&&away71(j))
   if(shared!=null)remember(shared,stamp()+' · 回到'+site72(prior)+'重拍了'+prior[0]+'的照片。')
   leisure().repeat72=null;save();return compare72(prior,shot,close)
  }
  mobile('photos',-1,out?close:null)
 }
 function gesture(){
  let [a,b=a]=hands.values()
  return [(a.x+b.x)/2,(a.y+b.y)/2,dist(a,b)]
 }
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);hands.set(e.pointerId,{x:e.clientX,y:e.clientY})}
 cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=e=>hands.delete(e.pointerId)
 cv.onpointermove=e=>{
  if(!hands.has(e.pointerId))return
  let [u,v,d]=gesture(),r=cv.getBoundingClientRect()
  hands.set(e.pointerId,{x:e.clientX,y:e.clientY})
  let [a,b,l]=gesture()
  x-=(a-u)*span()/r.width;y-=(b-v)*span()/r.width
  zoom(d>1?z*l/d:z,(a-r.left)/r.width-.5,(b-r.top-r.height/2)/r.width)
 }
 cv.onwheel=e=>{e.preventDefault();zoom(z*Math.exp(-e.deltaY*.0015),e.offsetX/cv.clientWidth-.5,(e.offsetY-cv.clientHeight/2)/cv.clientWidth)}
 lensKeys70=e=>{
  if(e.code==='Escape')return close()
  if(e.code==='Enter'&&e.target.matches('button'))return
  e.preventDefault()
  if(!e.repeat&&['Space','Enter','KeyE'].includes(e.code))return shoot()
  let step=span()/18
  x+=step*(({ArrowRight:1,ArrowLeft:-1})[e.code]||0);y+=step*(({ArrowUp:-1,ArrowDown:1})[e.code]||0)
  zoom(e.code==='Equal'?z*1.12:e.code==='Minus'?z/1.12:z)
 }
 controls70()
 if(gather){
  let ids=ref?roster.filter(j=>ref.people.includes(j)||visitors.includes(j)||visitData72()?.cast.includes(j)):roster
  ids.forEach(invite);formation()
 }
 if(anchor){
  function restore(){if(anchor.z){x=anchor.x;y=anchor.y;zoom(anchor.z)}else center()}
  restore();overlay72(prior,restore)
 }
 function paint(now){if(cv.isConnected){draw(now);requestAnimationFrame(paint)}}
 paint(clock)
}
