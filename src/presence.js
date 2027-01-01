// Scene sound is routed through the existing effects bus and master limiter.
const stillCamera=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||opt.calm
function foley(kind){
 if(!ac||opt.mute||!opt.fx)return
 let tone=(f,len,v,delay=0)=>fx(f,len,v,true,delay),hiss=(f,len,v,delay=0)=>fx(f,len,v,false,delay)
 if(kind==='step'){hiss(220,.14,.047);hiss(730,.09,.018,.04)}
 if(kind==='paper'){for(let i=0;i<4;i++)hiss(960+320*i,.18,.036,i*.035)}
 if(kind==='cup'){tone(708,.41,.016);tone(1130,.24,.009,.03);hiss(350,.15,.035)}
 if(kind==='key'){hiss(690,.095,.04);hiss(1350,.075,.028,.025)}
 if(kind==='message'){tone(392,.42,.021);tone(587,.64,.014,.13)}
 if(kind==='door'){hiss(160,.54,.11);tone(294,.67,.012,.13)}
 if(kind==='rain'){hiss(1700,.65,.031);hiss(640,.74,.024,.16)}
 if(kind==='wind'){hiss(380,.9,.058);tone(523,.86,.009,.18)}
 if(kind==='chord'){[261.63,329.63,392,493.88].forEach((f,i)=>tone(f,1.35,.013,i*.14))}
}
function roomTone(el,v){
 if(!ac)return
 let b=ac.createBiquadFilter(),src=ac.createBufferSource(),level=gain(env,0)
 b.type='bandpass';b.frequency.value=[1340,365,272,520][v];b.Q.value=.68
 src.buffer=noise;src.loop=true;src.connect(b);b.connect(level);src.start(0,v*.6)
 level.gain.setTargetAtTime([.024,.014,.032,.013][v],ac.currentTime,.7)
 let timer=setInterval(()=>{
  if(el.isConnected)return
  clearInterval(timer);level.gain.setTargetAtTime(0,ac.currentTime,.12);src.stop(ac.currentTime+.8)
 },150)
}
const walks=['雨巷 · 末班车站','橘灯小馆','楼顶花园','窗边的留声机']

function fillTown(s){
 const v=s.v
 if(!v){
  // puddles, grates, lane markings, moving reflected headlights
  for(let i=0;i<14;i++){
   let x=(i*117)%390,y=160+i*41%117
   oval(x,y,18,3,'#203342');for(let k=0;k<5;k++)R(x-13+sin(i+k+t)*5,y-2+k,6+(i*k)%12,1,k%2?'#5b7886':'#40596a')
  }
  for(let x of [41,176,318]){
   for(let i=0;i<47;i++)R(x-12+sin(1.9*i+t)*13,130+i*3,6+sin(i)*7,1,'#faca7544')
   glow(x,134,57,'#ffc35b4a')
  }
  for(let x of [110,230,362])for(let j=0;j<7;j++)R(x+2*j,257,1,5,ink)
  motorLane()
 }else if(v===1){
  for(let x of [20,125,251,360]){
   R(x,6,1,41,ink);oval(x,50,9,13,'#ac4031');oval(x,50,6,11,'#ff9550')
   for(let j=-3;j<=3;j++)R(x-8,50+j*3,16,1,'#97382388')
   R(x-4,61,9,3,dark);glow(x,50,37,'#fc9a56aa');glow(x,141,72,'#ff9b533b')
  }
  for(let x of [40,260]){
   slab(x,103,78,21,wood,dark,'#fcb871',4)
   for(let i=0;i<7;i++){let dx=x+4+i*10;R(dx,91-i%3,6,9,i%2?mint:'#8f4b33');R(dx+2,86-i%3,2,6,edge);R(dx+1,94,4,3,paperC)}
  }
  for(let [x,y] of [[58,158],[111,235]]){
   for(let a of [-1,1]){slab(x+a*33-7,y-12,14,14,'#9c5140',dark,'#e69b6d',4);R(x+a*39,y-25,3,23,wood)}
   glow(x,y,42,'#ffc67745')
  }
  for(let i=0;i<6;i++)R(0,274+i*2,384,1,'#251d29')
 }else if(v===2){
  for(let i=0;i<6;i++){
   let x=6+i*71,y=120
   for(let a=-2;a<=2;a++){line(x,y,x+a*4+sin(t)*2,y-12+a,'#547766');oval(x+a*4+sin(t)*2,y-13+a,3,4,a%2?'#72956c':'#3b7668')}
   slab(x-10,y,20,8,wood,dark,edge,2)
  }
  for(let i=0;i<28;i++){let x=(i*43+t*17)%393,y=145+(i*23)%130+sin(t*2+i)*4;R(x,y,3,1,'#eca97397');R(x+1,y-1,2,1,'#f6d69d72')}
  for(let i=0;i<5;i++)line(128+i*12,128,40+i*12,280,'#7d9cb02c',4)
 }else{
  for(let i=0;i<60;i++){let x=11+i*31%365,y=133+i*73%140;R(x,y,2,2,[gold,mint,'#d06870'][i%3])}
  for(let i=0;i<4;i++)glow(52+91*i,173+11*sin(t+i),67,['#d5483b3a','#eeaa4454','#55ccd137','#ed89ad42'][i])
  for(let x of [12,353]){
   slab(x,82,21,42,'#212431',dark,edge,3)
   for(let y of [92,111]){oval(x+10,y,8,8,ink);oval(x+10,y,6,6,'#655667');oval(x+10,y,4+sin(t*5),4,dark)}
  }
 }
 for(let x of [0,380])for(let i=0;i<12;i++){let y=263+(i*17)%30;oval(x+sin(i)*11,y,5,9,i%2?'#173b3c':'#25524b')}
}
const plotStops={future:3,supper:0,rain:4,party:0,gift:2,sentence:3,lp:1,toast:4,seatmate:3,lastmeal:0,letter:3,launch:0,after:0,marchLight:1,sat:0,mon:3,tue:3,returnSam:3,revisit:3,farewell:3}
const quickStops=[[0,2,3,1,4],[1,0,4,2,3],[1,4,0,3,2],[2,3,0,4,1]]
function destinationNow(s){
 let goal72=plan72(s);if(goal72)return goal72
 let l=leisure(),moment=offeredMoment(),key=pageKey()
 if(l.story&&!afterStory()&&todayPage()[4]===s.place)return {n:plotStops[key]??0,title:todayPage()[3],detail:inviteLine(todayPage()),story:true}
 if(moment)return {n:moment[0],title:'回应 '+shortName(breakDay()[1])+' 的邀请',detail:breakDay()[3],special:true}
 let follow=l.notes['after'+dayCode()]
 if(follow&&follow.v===s.v&&!follow.done&&s.cast.includes(follow.j))return {n:follow.n,title:follow.title,detail:follow.detail}
 let seen=l.notes['walk'+dayCode()+s.v]||[],a=quickStops[s.v],start=(hist().log.length+(s.cast[0]??0)+l.index+1)%5
 let n=a.slice(start).concat(a.slice(0,start)).find(i=>!seen.includes(i))
 if(n==null)return {title:'今天收集到的回忆',detail:'可以换个地点，和同伴多坐一会儿，或回办公室。'}
 let [name,,,k,action]=corners[s.v][n]
 return {n,title:action,detail:(s.cast.length?shortName(s.cast[0])+'　':'')+siteLines[s.v][n]}
}
const siteLines=[
 ['面包快出炉了，要不要给还没下班的人带一只？','有多久没给未来的自己写过信了？','那排旧画册里夹了一张没画完的地图。','末班车还没到，坐下来听听雨吧。','灯一闪一闪的。拉一下绳子试试？'],
 ['窗边刚空出一张桌子，我们去占个座。','今天汤里多了一种香料。来尝一口？','厨房忙起来了，选首慢一点的曲子吧。','这个位置可以看到师傅把面包送进烤箱。','上次那本留言簿还在，翻到最后一页看看。'],
 ['土有点干。水壶在旁边，要浇一点吗？','月亮升起来了。调一下焦距，看看环形山。','风停了。你能让三根铜管依次响起来吗？','在长椅上坐一会儿，等楼下的灯亮。','挑个角度，把纸飞机送到对面的屋顶。'],
 ['把相机摆好，这次大家一起拍。','这串彩灯有点暗，找一找开关。','我留了几张彩纸。折点东西送人吧。','唱片架上还有几张没听过的。','蛋糕还没切。给谁留第一块？']
]
function sceneGuide(s,cv,go){
 let plan=destinationNow(s),goal=plan.n,hero=s.cast[0],box=document.createElement('section')
 box.className='district'
 cv.before(box);box.append(cv)
 let aside=document.createElement('aside')
 aside.className='outingCard'
 let spot=goal!=null?corners[s.v][goal][0]:''
 aside.innerHTML='<div class="tripWho"><canvas width="40" height="42"></canvas><div><small>'+stamp()+'　/　虚构日常</small><h2>'+walks[s.v]+'</h2>'+(s.cast.length?'同行　'+s.cast.map(shortName).join(' · '):'独自探索')+'</div></div><div class="purpose"><small>'+(plan.story?'主线':plan.special?'赴约':'附近的小事')+'</small><h3>'+plan.title+'</h3><p>'+plan.detail+'</p>'+(goal!=null?btn('去'+spot,()=>go(goal),'active'):btn('换地点看看',switchStreet))+'</div>'
 let old=g;g=aside.querySelector('canvas').getContext('2d');R(0,0,40,42,'#35505a');person(20,41,hero==null?0:hero+4);g=old
 layer.append(aside)
 let foot=layer.querySelector('.walkFoot')
 if(leisure().notes['finish'+dayCode()])$('banter').textContent='✉ '+leisure().notes['finish'+dayCode()]
 aside.append(foot)
 let head=layer.querySelector('.walkTop');head.firstElementChild.remove();aside.append(head)
 let tags=corners[s.v].map(([name,x,y],i)=>{
  let tag=document.createElement('span')
  tag.className='venueTag'+(i===goal?' aim':'')
  tag.textContent=(i===goal?'◆ ':s.visit[i]?'✓ ':'')+name
  tag.style.left=x/3.84+'%';tag.style.top=(y-41)/2.88+'%'
  tag.onclick=()=>go(i);box.append(tag);return tag
 })
 let bubble=document.createElement('div')
 bubble.className='overhead';bubble.hidden=true;box.append(bubble)
 s.bubble=(message,f)=>{bubble.textContent=message;bubble.hidden=false;bubble.style.left=Math.max(31,Math.min(69,f.x/3.84))+'%';bubble.style.top=(f.y-45)/2.88+'%';clearTimeout(s.fade);s.fade=setTimeout(()=>bubble.hidden=true,4200)}
 let me=document.createElement('span');me.className='meMark';me.textContent='▼';box.append(me)
 s.hud=()=>{
  me.style.left=s.p.x/3.84+'%';me.style.top=(s.p.y-43)/2.88+'%'
  tags.forEach((tag,i)=>{let [,x,y]=corners[s.v][i];tag.classList.toggle('near',Math.hypot(x-s.p.x,y-s.p.y)<42)})
 }
 s.refreshGoal=()=>{
  plan=destinationNow(s);goal=plan.n
  let card=aside.querySelector('.purpose'),b=card.querySelector('button')
  card.querySelector('h3').textContent=plan.title;card.querySelector('p').textContent=plan.detail
  card.querySelector('small').textContent=plan.story?'主线':plan.special?'赴约':'附近的小事'
  b.textContent=goal==null?'换地点看看':'去'+corners[s.v][goal][0]
  b.onclick=e=>{e.stopPropagation();goal==null?switchStreet():go(goal)}
  tags.forEach((tag,i)=>{tag.classList.toggle('aim',i===goal);tag.textContent=(i===goal?'◆ ':s.visit[i]?'✓ ':'')+corners[s.v][i][0]})
  s.hud()
 }
 s.hud();roomTone(box,s.v)
}
function newArrival(s){
 let l=leisure(),k='heard'+dayCode()+s.v,j=s.cast[0]
 if(j==null||l.notes[k]||!s.bubble)return
 l.notes[k]=true
 let first=destinationNow(s),n=first.n??0
 s.bubble(shortName(j)+'　'+['我们去','我想先去','一起去','跟我来，去'][s.v]+corners[s.v][n][0]+['那边吧。','看看。','吹吹风？','看看！'][s.v],s.friends[0])
 foley(['rain','cup','wind','paper'][s.v])
}
function visitDone(v,n){
 let l=leisure(),set=l.notes['walk'+dayCode()+v]??=[]
 if(!set.includes(n))set.push(n)
 let follow=l.notes['after'+dayCode()]
 if(follow&&!follow.done&&follow.v===v&&follow.n===n&&l.party.includes(follow.j)){
  follow.done=true;remember(follow.j,follow.reply);messagesFor(follow.j).push([follow.title,follow.reply]);foley('message')
  l.notes['finish'+dayCode()]=follow.reply
 }
}
function focusScene(s,cv){
 if(stillCamera()||s.free||s.photo||s.walking)return
 let speaker=$('speaker')?.textContent,idx=s.cast.findIndex(j=>shortName(j)===speaker)
 let origin=idx<0?50:idx<s.cast.length/2?34:66
 if(cv.dataset.focus===speaker)return
 cv.dataset.focus=speaker||''
 cv.style.transformOrigin=origin+'% 58%'
 cv.style.transform='scale('+(speaker&&speaker!=='旁白'?1.045:1)+')'
}

