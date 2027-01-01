// Two colleagues walk to adjacent, walkable cells. Their hands and gaze share a clock.
const encounters68={
 seat:[1,5,'toast'],supper:[6,5,'toast'],party:[2,5,'photo'],toast:[1,4,'toast'],
 postcard:[3,2,'toast'],pack:[3,2,'box'],lastmeal:[3,5,'box'],empty:[2,5,'chair'],letter:[2,1,'chair'],
 preview:[4,5,'rush'],launch:[1,0,'photo'],after:[4,5,'toast'],marchLight:[4,6,'photo'],
 fri:[4,5,'ring'],sat:[5,4,'tea'],sun:[4,6,'ring'],mon:[2,4,'rift'],tue:[5,6,'tea'],
 returnSam:[0,1,'return'],revisit:[2,5,'box'],farewell:[2,5,'wave'],album:[5,4,'chair']
}
let duet=null,officeCue='',nextDuet=0
function beat68(){
 if(!state.days||awake()||!flag('power')||ruins())return ''
 return encounters68[pageKey()]?.[2]||''
}
function releasePair(d){
 if(duet)for(let o of duet.pair){routesByActor.delete(o);o.walk=0}
 duet=null;nextDuet=d.elapsed+18
}
function aisle(d){
 let key=netDay(),plan=encounters68[pageKey()]
 if(officeCue!==key){
  releasePair(d);officeCue=key;nextDuet=d.elapsed+.8
 }
 if(!beat68()||!plan||(!duet&&d.staged?.[key]))return
 let [j,b,kind]=plan,a=obj(165+j),c=obj(165+b)
 let busy=o=>!isWorking(o)||target===o||visit66?.o===o
 if(busy(a)||busy(c)){
  if(duet)releasePair(d)
  return
 }
 if(!duet){
  if(teamTie(j,b)<0&&['toast','photo','return'].includes(kind))kind='rift'
  if(d.elapsed<nextDuet||exchange?.local&&exchange.pair.some(o=>o===a||o===c))return
  let mid=null,space=kind==='rift'||kind==='wave'?24:16
  // Keep the doorway clear, and put the scene off the player's exact path.
  for(let y of [-40,40,-64,64,0])for(let x of [-52,52,80,-80,0]){
   let u=round((state.x+x)/8)*8,v=round((state.y+y)/8)*8
   if(!mid&&Math.hypot(x,y)>39&&[-space,-8,0,8,space].every(n=>region(u+n,v)===state.room&&free(u+n,v)&&free(u+n,v-12)))mid={x:u,y:v,r:state.room}
  }
  if(!mid){nextDuet=d.elapsed+3;return}
  let pair=[a,c],spots=pair.map((o,i)=>({...mid,x:mid.x+(i?space:-space)}))
  if(exchange?.pair.some(o=>pair.includes(o))){exchange=null;hall.hidden=true}
  duet={pair,spots,mid,kind,at:d.elapsed,age:-1}
  for(let i=0;i<2;i++)routesByActor.set(pair[i],routeFor(pair[i],spots[i]))
 }
 let h=duet
 if(h.age<0){
  if(d.elapsed-h.at>38){releasePair(d);return}
  let ready=true
  h.pair.forEach((o,i)=>{
   if(dist(o,h.spots[i])>2){
    ready=false
    if(!routesByActor.get(o)?.length)routesByActor.set(o,routeFor(o,h.spots[i]))
   }
  })
  if(!ready)return
  h.age=0;h.start=d.elapsed
  if(h.mid.r===state.room)foley(({ring:'message',box:'paper',wave:'step',tea:'cup',chair:'step',rift:'key',photo:'key',return:'door'})[kind]||'cup')
 }
 h.age=d.elapsed-h.start
 if(h.age>10){if(h.seen&&h.exposure>=1.5)settle69(h,scene69(h.kind)[4],true);releasePair(d);return}
 if(h.kind==='return'&&!h.clap&&h.age>=3.55){h.clap=true;if(h.mid.r===state.room)foley('paper')}
 if(inReach69(140)&&Math.abs(h.mid.x-cameraX)<vw/2-15&&Math.abs(h.mid.y-22-cameraY)<vh/2-14)h.exposure=(h.exposure||0)+1/60
 if(h.age>=5&&!h.seen&&h.mid.r===state.room&&dist(state,h.mid)<192){h.seen=true;officeTrace(h.kind)}
 for(let [i,o] of h.pair.entries()){
  o.walk=0;o.activity='talk';o.dir=i?-2:2
  if(h.kind==='rift'&&h.age>(i?4.8:6.1)||kind==='ring'&&i===0&&h.age<4||kind==='wave'&&i===0&&h.age>7)o.dir=-o.dir
 }
}
function stageActor(o,id){
 if(!duet||duet.age<0||!duet.pair.includes(o))return false
 let {age:u,kind:k,pair}=duet,i=pair.indexOf(o),s=o.dir<0?-1:1
 let part=duet.part,act=part?.option?.[1]
 if(part&&act!=='pass'){
  let seconds=part.elapsed,side=i?-1:1
  let watching=act==='snap'||act==='pose',calm=act==='peace'||act==='care'||act==='carry'
  let dir=watching?0:act==='care'&&i?-2:side
  if(act==='peace'&&seconds<1.5)dir=2*side
  let mood=watching||act==='wave'||act==='carry'&&seconds>1.7?'smile':k==='rift'&&!calm?'angry':calm&&seconds>2?'':'worry'
  g.save();g.translate(o.x,o.y);g.scale(1,[1.04,1,1.14,1.07,1,1,1][o.j]);person(0,0,id,dir,0,0,act==='care'&&!i&&seconds<1.5?'bend':'reach',watching?.2:act==='wave'?.75+.23*sin(t*5):.5+.33*sin(t*3+i),mood)
  if(act==='peace'&&seconds<2&&i===Number(seconds>=1)){
   for(let n=0;n<3;n++)R(n*3-4,-42+round(sin(t*8+n)),2,2,paperC)
  }
  if(k==='box'&&!i&&!act)slab(2,-19,18,12,'#b47e43',ink,paperC,2)
  if(k==='rift'&&act==='peace'&&i){R(-12,-16,10,8,paperC);R(-11,-14,7,1,edge)}
  g.restore();return true
 }
 let nod=Math.max(0,sin((u-i*.45)*2.2)),sad=['box','chair','rift','wave','ring','tea'].includes(k)
 let offer=Math.max(0,Math.min(1,(u-1.2-i*.6)*1.5,(7-u+i*.5)*1.4))
 let lifting=k==='wave'&&(i?u>5.2&&u<8.3:u>1.8&&u<5.4)||k==='return'&&u>2&&u<6.8
 let call=k==='ring'&&(!i||u>5)||k==='photo'&&!i
 let angry=k==='rift'&&u<5
 let lean=sad&&!angry&&!lifting&&!call&&(u<2||u>6||k==='wave'&&i&&u<5.2)
 let reach=k==='wave'&&!lifting?.06:lifting?.95+sin(u*6)*.25:call?.98:angry?.5+.5*nod:offer
 let mood=angry?'angry':sad?'worry':k==='return'&&u<3?'worry':'smile'
 let meet=k==='return'?Math.max(0,Math.min(1,(u-2)/1.55,(6.8-u)/1.9)):0
 g.save();g.translate(o.x+s*meet*4,o.y)
 g.scale(1,[1.04,1,1.14,1.07,1,1,1,1.09][o.j])
 if(!sad&&u>3&&u<6)g.translate(0,-round(nod*2))
 person(0,0,id,o.dir,0,0,lean?'bend':'reach',lean?.5+nod*.4:reach,mood)
 g.scale(s,1)
 if(lifting||call){
  let hand=k==='photo'?14:call?7:k==='return'?round(7+meet*5):9+round(3*sin(u*4)),y=k==='photo'?-28:call?-24:k==='return'?round(-19-meet*10):-28+round(2*cos(u*4))
  line(4,-16,11,-18,ink,5);line(4,-16,11,-18,outfits[o.j][0],3)
  line(11,-18,hand,y,ink,4);line(11,-18,hand,y,'#edb084',2);R(hand-1,y-2,4,4,'#ffc19a')
  if(k==='return'&&u>3.55&&u<4.1){R(hand-1,y-7,1,3,gold);R(hand-5,y-5,2,1,paperC)}
  if(k==='photo'){R(hand-4,y-5,9,6,ink);R(hand-3,y-4,6,4,'#77bdd1');R(hand+2,y-4,1,1,paperC)}
  else if(call){R(hand-2,y-6,5,10,ink);R(hand-1,y-5,3,7,'#95def1');glow(hand,y,18,'#65d7ff79')}
 }else if(angry){
  let tip=10+round(nod*6)
  line(4,-18,tip,-18-round(nod*3),outfits[o.j][0],4);R(tip,-19-round(nod*3),5,2,'#edb084')
 }else if(k==='toast'||k==='tea'&&i===Number(u>=4.5)){
  let x=7+round(offer*(k==='toast'?6:8)),y=-13-round(offer*(k==='toast'?10:4))
  line(3,-16,x,y,outfits[o.j][0],4);R(x-3,y-5,7,7,paperC);R(x-2,y-5,5,2,wood);R(x-1,y-2,3,2,'#449198')
  for(let n=0;n<3;n++)R(x+sin(u*3+n),y-7-(u*6+n*4)%12,1,2,'#fff4d8ba')
 }else if(k==='box'&&i===Number(u>=4.5)){
  let x=8+round(offer*8);slab(x-9,-24,19,13,'#c0824c',ink,'#f8cd82',2);R(x-2,-23,4,6,'#ebc07b');R(x-5,-17,7,4,paperC);R(x-8,-14,4,2,'#edb084')
 }else if(k==='rush'||k==='rift'&&u>5){
  R(4,-19,10,9,paperC);for(let n=0;n<3;n++)R(5,-18+2*n,7,1,edge)
 }
 g.restore()
 return true
}
function officeSet(room,k){
 if(!k||room.r===6)return
 g.save();g.translate(room.ox,room.oy)
 if(['ring','rift','tea'].includes(k)){
  for(let x of [32,158,335,462]){
   let edgeY=k==='rift'?51:x===158?22:39
   for(let y=10;y<edgeY;y+=4){R(x,y,81,3,'#1e3545');R(x,y,81,1,'#69818a')}
   R(x+72,9,1,49,'#b5bebc');R(x+71,55,3,4,paperC)
  }
  for(let i=0;i<6;i++){
   let x=96+i*71,y=109+(i*53)%186
   R(x,y,15,9,'#d2d5bd');for(let j=0;j<3;j++)R(x+2,y+1+j*2,10-j*2,1,'#567282')
   if(i%2===0){R(x+10,y+4,7,6,'#e5986e');R(x+10,y+4,7,1,gold)}
  }
 }else if(['box','wave','chair'].includes(k)){
  for(let x of [16,505]){
   for(let n=0;n<3;n++){
    let y=170-(n===2?17:0),u=x+22*(n%2)
    slab(u,y,24,18,'#bf8952',ink,'#efbb79',3);R(u+9,y+1,5,8,'#f6d898');R(u+3,y+10,8,4,paperC)
   }
  }
  R(204,13,22,35,'#c0af8855');R(204,13,5,3,'#e8d295');R(221,45,5,3,'#e8d295')
 }else if(['toast','photo','return','rush'].includes(k)){
  for(let i=0;i<22;i++){
   let x=20+i*24,y=8+round(7*Math.abs(sin(i*.61)))
   line(x,y,x+24,8+round(7*Math.abs(sin((i+1)*.61))),ink)
   if(k!=='return'||i%3===0){R(x-2,y,4,5,i%2?gold:mint);glow(x,y+4,14,'#ffbb548a')}
  }
 }
 g.restore()
}
function roomAir(k,list,left,top,w,h){
 if(!k)return
 let blue=['rift','ring','tea'].includes(k),quiet=['chair','box','wave'].includes(k)
 if(blue){
  R(left,top,w,h,k==='rift'?'#09143166':'#1026404e')
  for(let o of list)if(o.k==='pc'||o.k==='keyboard'||o.k==='rack')glow(o.x,o.y-24,55,'#38ceff62')
  for(let o of list)if(o.k==='guest')glow(o.x,o.y-15,35,'#c7ecff31')
 }else if(quiet)R(left,top,w,h,'#39213e36')
 else glow(state.x,state.y-60,205,'#ffbf6828')
 if(duet?.age>=0&&duet.mid.r===state.room){
  let {x,y}=duet.mid
  if(k==='chair'){
   R(x-7,y-23,15,13,ink);R(x-6,y-22,13,10,'#956648');R(x-9,y-9,19,4,wood);for(let i of [-7,6])R(x+i,y-6,2,7,ink)
  }
  if(duet.kind==='photo'&&duet.age>4&&duet.age<4.6&&!stillCamera())glow(x,y-23,65,'#fff6ce72')
 }
}
// Physical aftermath persists even when the player has already seen the meeting.
function lateShift(o,id,k){
 if(!k||o.j==null||o.walk||o.activity==='talk'||visit66?.o===o||exchange?.pair.includes(o))return false
 let f=(t+o.i*1.71)%10,j=o.j,side=o.dir<0?-1:1
 let phone=k==='ring'&&f<6||k==='rift'&&j===4&&f<4
 let sit=['tea','rift','chair','wave','box'].includes(k)&&f<5
 let wave=k==='return'&&f<3
 if(!phone&&!sit&&!wave)return false
 g.save();g.translate(round(o.x),round(o.y));g.scale(side,1)
 let nod=Math.max(0,sin(f*1.5))
 person(0,0,id,1,0,0,sit?'bend':'reach',sit?.48+.49*nod:.8,wave?'smile':'worry')
 if(sit){
  // Raises a hand to the brow, then lowers it.
  let v=-16-round(11*nod)
  line(5,-18,10,-14,ink,5);line(5,-18,10,-14,outfits[j][0],3)
  line(10,-14,6,v,'#e9ad80',3);R(3,v-1,5,3,'#f1be8a')
 }else{
  let x=phone?7:round(10+sin(t*5)*3)
  line(4,-17,11,-18,outfits[j][0],4);line(11,-18,x,-27,'#edb084',3)
  if(phone){R(6,-30,5,11,ink);R(7,-29,3,8,'#73b9d7');glow(8,-24,16,'#64d7f55c')}
 }
 g.restore()
 return true
}
function officeTrace(k){
 let a=lounge(),day=netDay()
 if(a.used.includes('trace'+day))return
 let echo=({toast:[duet.pair[0].j,'杯沿磕掉一小块。还好这张拍在前面。','meal'],photo:[duet.pair[0].j,'按早了一秒。旁边那位还没站好。','friends'],return:[1,'他还穿着那件外套。','friends'],chair:[5,'这张是上星期拍的。现在连椅子都换了。','box'],tea:[5,'刚才递过去那杯是你的。写名字的贴纸掉了。','meal']})[k]
 if(!echo||!present(echo[0]))return
 let [j,text,pic]=echo
 a.used.push('trace'+day)
 a.queue.push({at:a.time+3,day,j,text,meta:{pic,people:duet.pair.map(o=>o.j)}})
}
// Tiny pixel lettering keeps names readable under fractional camera movement.
const letters68={
 A:[6,9,15,9,9],B:[14,9,14,9,14],D:[14,9,9,9,14],E:[15,8,14,8,15],G:[7,8,11,9,7],H:[9,9,15,9,9],I:[14,4,4,4,14],J:[7,2,2,10,4],L:[8,8,8,8,15],M:[17,27,21,17,17],N:[9,13,11,9,9],O:[6,9,9,9,6],R:[14,9,14,10,9],S:[7,8,6,1,14],T:[14,4,4,4,4],Y:[10,10,4,4,4]
}
function employeeTag(x,y,name){
 let word=name.toUpperCase(),width=Array.from(word).reduce((s,c)=>s+(c==='M'?6:5),-1)
 let start=round(x-width/2)
 R(start-2,y+2,width+4,9,'#0c1922ee')
 for(let ch of word){
  let rows=letters68[ch]||letters68.I,n=ch==='M'?5:4
  for(let i=0;i<5;i++)for(let b=0;b<n;b++)if(rows[i]&(1<<b))R(start+n-b-1,y+4+i,1,1,gold)
  start+=n+1
 }
}
