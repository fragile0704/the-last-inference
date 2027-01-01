const doorway={
 seat:'走，趁老板还没关火。你那把椅子先别坐，我有件事得跟你说。',
 future:'你明天早饭一般……算了，我还是发给你吧。',
 route:'先别回去。车站那块牌子有点不对劲。',
 supper:'面包先别咬！我跟 Andrej 缺一个裁判。',
 rain:'复印机停了。隔着门，终于听清两个人在争什么。',
 party:'第二场就三个人。别声张。你有票吗？',
 sentence:'你听。那两下敲管子的声音，我们猜了一下午。',
 lp:'你帮我看一眼这两张票。我可能坐不回去了。',
 seatmate:'服务员问下次订几个人。Dario 突然不说话了。',
 pack:'我得再进去一趟。你……能陪我走到门口吗？',
 preview:'我发誓我已经回家了。好吧，先别转头。你后面排队的是 John。',
 marchLight:'戴耳机。只听十秒。你猜那是什么？',
 sat:'刚才说不要咖啡的是谁？我怎么拎了两杯。',
 returnSam:'门口的脚步停了。有人敲了两下。'
}
let visit66=null
function stopVisitor(){
 if(!visit66)return
 routesByActor.delete(visit66.o);visit66.o.walk=0;visit66=null
 $('visitor')?.remove()
}
function visitOffice(dt){
 if(!state.days||!flag('power')||ruins()||pageKey()==='boot')return
 let a=pulseState(),day=dayCode(),k=pageKey()
 if(a.walkDay!==day){a.walkDay=day;a.walked=0;a.since=a.time;a.lastX=state.x;a.lastY=state.y}
 a.walked+=Math.min(5,Math.hypot(state.x-a.lastX,state.y-a.lastY));a.lastX=state.x;a.lastY=state.y
 if(route.length||target){stopVisitor();return}
 if(!visit66){
  if(a.time<(a.seek||0))return
  a.seek=a.time+.4
  let memory=laterAtDesk()
  let request=state.days.roomChat?.visit
  let post=(request&&!request.done&&request.day===day&&request.id!==a.snoozed?request:null)??(memory&&memory.id!==a.snoozed?memory:null)??offlinePost(a.snoozed),side=sideNow(),id=post?.id||day
  if(a.snoozed===id){post=null;id=day}
  if(!post&&(!side||a.snoozed===id||a.walked<48&&a.time-a.since<8))return
  if(a.time<(a.pauseUntil||0))return
  let j=post?.j??side[2][0],o=obj(165+j)
  if(!present(j)||!isWorking(o)||rel(j).quietDay===day)return
  if(exchange?.pair.includes(o)){exchange=null;hall.hidden=true}
  visit66={o,post,id,k,day,replan:0,started:a.time}
 }
 let v=visit66,o=v.o
 if(v.day!==day||!isWorking(o)||v.post?.done||!v.post&&!sideNow()){stopVisitor();return}
 if(a.time-v.started>38){a.snoozed=v.id;stopVisitor();return}
 if(o.r===state.room&&dist(o,state)<53&&free((o.x+state.x)/2,(o.y+state.y)/2)){
  routesByActor.set(o,[]);o.dir=round(Math.atan2(state.x-o.x,state.y-o.y)*4/Math.PI);o.walk=0;o.activity='talk'
  if(!$('visitor')){
   let who=shortName(o.j),line=v.post?postVoice(v.post):doorway[k]
   let el=document.createElement('div');el.id='visitor'
   el.innerHTML='<small>'+(!v.post&&['rain','returnSam'].includes(k)?'走廊里':who+' 走了过来')+'</small><div>'+safe(line)+'</div><button class="active">接话 · E</button><button>晚点吧</button>'
   document.body.append(el);let [yes,no]=el.querySelectorAll('button')
   yes.onclick=()=>{stopVisitor();if(v.post)postMeeting(v.post);else extraNight(v.k)}
   no.onclick=()=>{a.snoozed=v.id;a.pauseUntil=a.time+10;stopVisitor();save()}
   foley('step')
  }
 }else{
  $('visitor')?.remove()
  if(a.time>=v.replan||!routesByActor.has(o)){
   routesByActor.set(o,routeFor(o,{x:state.x,y:state.y,r:state.room}));v.replan=a.time+.85
  }
 }
}
function justHere(s,steps){
 if(!sideNow()||s.doing||s.circle||s.host||s.moving||s.story||s.invited||s.clock<3||steps<52)return
 let k=pageKey(),[title,place,cast]=sideNow()
 if(place!==s.place&&!(place==='车站'&&s.v===0))return
 if(!s.cast.includes(cast[0])&&s.v!==3)return
 s.invited=true
 let who=cast[0],actor=s.friends.find(f=>f.j===who)||s.locals?.find(o=>o.id===who+4)
 if(actor)s.bubble(doorway[k],actor)
 let el=document.createElement('div');el.className='impulse'
 el.innerHTML='<b>'+shortName(who)+'</b>　'+doorway[k]+'<br><button>接话</button><button>一会儿再说</button>'
 layer.querySelector('.outingCard')?.prepend(el)
 let [yes,no]=el.querySelectorAll('button');yes.onclick=()=>extraNight(k);no.onclick=()=>el.remove()
}
function nearbyMeal(s){
 if(!sideNow()||s.v!==1||sideNow()[1]!=='餐馆'||!s.cast.includes(sideNow()[2][0]))return false
 return true
}
function afterWork(k,resume){
 if(!subplot()[k]&&['route','lp','pack','supper','seatmate'].includes(k)&&pageKey()===k&&!breakDay()){
  extraNight(k,resume);return
 }
 resume()
}
