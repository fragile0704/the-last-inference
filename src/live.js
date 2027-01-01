// Local coordinates are feet on the same floor as the player.
const streetCoats=['#af5050','#467c91','#d69c48','#647257','#874e70','#507875','#71484a','#566497']
function motorLane(){
 R(0,251,384,4,'#92908a');R(0,255,384,35,'#192b3a')
 for(let i=0;i<13;i++){R(i*31,254,1,2,ink);R(i*33,272,18,1,'#aca884')}
 for(let i=0;i<5;i++){
  let far=i<3,d=far?1:-1,x=far?(t*55+i*182)%546-80:450-(t*83+(i-3)*253)%506,y=far?267:284,bus=i===1,w=bus?36:23,c=['#b48332','#29707c','#a14b43','#7088a1','#3b586c'][i]
  g.save();g.translate(round(x),y);g.scale(d,1)
  oval(0,0,w+4,3,'#070f19aa')
  for(let k=0;k<6;k++)R(w+k*4,-5+k,17,1,'#ffe5ac44')
  for(let k=0;k<7;k++)R(w-7+sin(k+t*9)*5,2+k,14-k,1,'#ffedab44')
  slab(-w,-11,w*2,9,c,ink,edge,2)
  R(-w+3,-5,2*w-6,1,bus?'#ffd48a':'#ffffff44')
  if(bus){
   R(-w,-26,w*2,16,c);R(-w,-27,w*2,2,paperC)
   for(let j=-33;j<32;j+=11){R(j,-23,9,10,'#e6b573');oval(j+4,-16,3,3,'#6e4941');R(j,-15,6,2,wood)}
   R(14,-23,9,20,ink);R(16,-22,5,12,'#a48a76')
  }else{
   R(-15,-16,28,6,c);R(-11,-19,20,4,c);R(-11,-17,20,6,'#203340');R(-13,-14,25,3,'#324c5c');R(-2,-17,2,6,c);R(3,-16,6,1,edge)
   if(!i){R(-5,-22,10,4,gold);R(-4,-21,8,1,ink)}
  }
  for(let j of [-1,1]){let a=j*(w-9);oval(a,-3,5,5,ink);oval(a,-3,3,3,'#738293');R(a+sin(t*18)*2,-4,1,2,paperC)}
  R(-w,-9,4,3,'#ff6454');R(w-5,-9,5,3,'#fff5be');glow(w,-8,19,'#ffd98866');glow(-w,-8,13,'#ff353555')
  g.restore()
 }
}
function crowd(s,v){
 let people=[],clock=s.clock??t,add=(i,x,y,dir,role,walk=false,act='',mood='',id=1+i%3)=>people.push({local:true,i,x,y,dir,role,walk,act,mood,id})
 if(v===0){
  for(let i=0;i<7;i++){
   let d=i%2?-1:1,u=(clock*(14+i*1.7)+i*133)%490-51
   add(i,d>0?u:384-u,169+i*5+4*sin(i+u*.035),2*d,i%3?'rain':'walker',true)
  }
 }else if(v===1){
  for(let [i,x,y] of [[0,50,253],[1,332,246]]){
   for(let j of [-1,1]){
    let speaking=sin(clock*1.45+i)*j>0
    slab(x+j*22-8,y-19,16,20,wood,ink,edge,2)
    add(i*2+(j+1)/2,x+j*22,y,-j,'guest',false,'sit',speaking?'talk':'smile')
   }
   people.push({local:true,role:'dining',x,y:y+2})
  }
  let server=s.server??={x:216,y:157,dir:-1,stop:0,wait:0},a=s.doing
  let order=a?.k==='meal'&&a.start!=null&&!a.served
  let [x,y]=order?[a.x+8,a.y-7]:[[215,159],[215,192],[306,194],[330,218],[306,194],[83,193],[54,218],[83,193]][server.stop]
  let dx=x-server.x,dy=y-server.y,len=Math.hypot(dx,dy),step=Math.min(len,(s.delta??.017)*48)
  let moving=len>.1&&(order||server.wait<=0)
  if(moving){server.x+=dx*step/len;server.y+=dy*step/len;server.dir=dx<0?-2:2}
  else if(order){a.served=clock;server.wait=1.4;server.dir=-1;foley('cup');s.bubble?.(['刚出炉的，黄油在旁边。','小心烫，面包可以蘸着吃。','咖喱有点辣，水给您加满了。'][a.choice??1],server)}
  else if((server.wait-=s.delta??.017)<=0){server.wait=[0,3,6].includes(server.stop)?1.85:0;server.stop=(server.stop+1)%8}
  add(7,server.x,server.y,server.dir,'server',moving,!moving&&server.wait>.8?'bend':'reach',moving?'':'smile',1)
 }else if(v===3){
  let ids=s.guests??=company().map(c=>c.j).filter(j=>!s.cast.includes(j)).map(j=>j+4)
  if(s.free)ids=ids.concat(s.cast.map(j=>j+4))
  let slots=[[26,216,1],[53,217,-1],[104,164,1],[134,165,-1],[230,154,1],[258,155,-1],[323,218,1],[350,218,-1]]
  let beat=Math.floor(clock/7),u=clock%7,turn=Math.floor(clock/2.5),dance=clock<s.dance
  for(let i=0;i<8;i++){
   // One member of each pair travels to the next group, alternating partners.
   let slot=b=>(i+2*Math.floor((b+i%2)/2))%8
   let prev=slots[slot(beat)],next=slots[slot(beat+1)],f=Math.max(0,Math.min(1,(u-i*.24-1)/3.1))
   let walk=f>0&&f<1&&prev!==next,x=prev[0]+(next[0]-prev[0])*f,y=prev[1]+(next[1]-prev[1])*f
   if(walk)y+=(i<4?1:-1)*sin(f*Math.PI)*24
   let talk=!walk&&i%2===turn%2
   if(dance){x+=3*sin(t*6+i);y-=4*Math.abs(sin(t*6+i))}
   let friend=s.friends?.find(f=>f.j+4===ids[i])
   if(friend&&s.doing)continue
   add(i,x,y,walk?(next[0]>prev[0]?2:-2):next[2],'guestParty',walk,dance||talk?'reach':'',walk?'':talk?'talk':'smile',ids[i]??1+i%3)
  }
 }
 if(v===3){
  if(s.free)for(let o of people){
   let pos=(s.floorPos??={})[o.i]??={x:o.x,y:o.y}
   let length=dist(pos,o),ratio=Math.min(1,95*(s.delta??.016)/(length||1))
   pos.x+=(o.x-pos.x)*ratio;pos.y+=(o.y-pos.y)*ratio
   o.x=pos.x;o.y=pos.y
   if(length>5)o.walk=true
  }
  positionCircle(s,people)
  if(s.free)for(let o of people){
   s.floorPos[o.i]={x:o.x,y:o.y}
   let friend=s.friends.find(f=>f.j+4===o.id)
   if(friend){friend.x=o.x;friend.y=o.y}
  }
 }
 if(v===3&&s.move&&!s.circle&&!s.host&&!s.doing&&!s.moving&&s.bubble){
  let cycle=Math.floor(clock/7),phase=clock%7
  if(phase>5.9&&s.heard!==cycle){
   let lead=people.find(o=>o.mood==='talk'&&o.x>80&&o.x<275)
   let mate=lead&&people.find(o=>o!==lead&&Math.abs(o.x-lead.x)<40&&Math.abs(o.y-lead.y)<12)
   if(mate){
    s.heard=cycle
    let pair=[['刚才谁在跟着哼？','我！我只会这一句。'],['最后一颗草莓呢？','我藏在奶油底下了。'],['你拍的时候我眨眼了。','那再来一张，快！'],['彩灯好像少亮一颗。','别动，拍出来像星星。'],['纸鹤是你折的？','嗯，翅膀有点歪。']][cycle%5]
    if(visitData72()?.group&&lead.id>=4&&mate.id>=4){let talk=floorTalk72(lead.id-4,mate.id-4);if(talk)pair=talk}
    s.bubble(pair[0],lead)
    s.reply={at:clock+1.45,id:mate.i,line:pair[1]}
   }
  }
  if(s.reply&&clock>=s.reply.at){
   let o=people.find(x=>x.i===s.reply.id);if(o&&!o.walk){o.mood='talk';s.bubble(s.reply.line,o)}
   s.reply=null
  }
 }else s.reply=null
 return people
}
function drawLocal(o){
 let {x,y,i,id,dir,role,act,walk,mood}=o
 g.save();g.translate(round(x),round(y))
 if(role==='dining'){
  slab(-17,-14,34,15,wood,dark,'#e3956a',4);R(-16,-16,32,5,'#d19878')
  for(let j of [-9,9]){oval(j,-17,7,3,paperC);oval(j,-18,5,2,'#ac5036');R(j,-19,3,1,mint)}
  R(-2,-23,4,7,edge);glow(0,-24,12,'#ffc35566');R(-1,-26,2,4,gold)
 }else{
  let sc=role==='server'?1.05:.92+.045*(i%3)
  g.scale(sc,sc)
  person(0,0,id,dir,+walk,t*7+i,act,.72+.28*sin(t*5+i),mood,id>=4?null:role==='server'?'#f4dfc2':streetCoats[i])
  if(role==='rain'){
   let h=-45+sin(t*3+i);R(8,h,1,30,ink);oval(0,h,18,8,streetCoats[(i+3)%8]);R(-18,h,36,3,ink);R(-1,h-10,2,3,ink)
   for(let j of [-12,0,12])line(0,h-8,j,h,'#ffedcf88')
  }
  if(role==='server'){
   R(-6,-16,12,8,'#f5dec6');R(-6,-16,12,2,'#914834');R(-3,-13,6,3,'#ceae8d');R(-6,-21,12,3,'#922f33')
   let a=Math.sign(dir)*13,h=act==='bend'?-15:-21
   R(a-10,h,20,2,ink);oval(a,h-2,8,3,paperC);oval(a,h-3,6,2,'#cb5033');R(a,h-4,2,1,mint)
  }
  if(mood==='talk')for(let k=0;k<2;k++)line(dir*10,-29+k*4,dir*(12+2*sin(t*8)),-31+k*6,gold)
 }
 g.restore()
}
function backgroundLife(s,v){
 if(v<0||v===2)return
 if(!v){g.save();g.translate(0,-103);motorLane();g.restore()}
 for(let o of crowd(s,v)){
  g.save();g.translate(round(o.x),round(106+(o.y-150)*.36));g.scale(.75,.75);drawLocal({...o,x:0,y:0});g.restore()
 }
}
