// Party memories persist separately from the short personal conversation buffer.
function reunion(){return leisure().reunion??={log:[],pairs:{},invites:{}}}
function lastParty(j){return state.days&&reunion().log.findLast(m=>m.people.includes(j))}
const extraGuests=['小乔','阿沅','林禾','阿澈','小程','文文','阿岑','小夏']
const guestName=o=>o.id>=4?shortName(o.id-4):extraGuests[o.i]
const guestKey=o=>o.id>=4?o.id-4:'g'+o.i
function partyTopic(){
 let k=pageKey(),desk=state.days.desk||{}
 if(awake())return ['午饭又有人没离开屏幕。','不如我们把电脑都合上？','一起去楼下吃','给值班的人留一份','我去占那张长桌。','那我去借个保温盒。']
 if(['fri','sat','sun','mon','tue'].includes(k))return ['今晚谁还有心情跳舞？群里每分钟都是新消息。','刚才又有人把转发的截图当成公告。要叫大家停下来吗？','一起核对出处','陪值班的人透气','我把有日期的原文找出来。','好，我先替他们接十分钟电话。']
 if(['pack','lastmeal','empty','letter','revisit','farewell','album'].includes(k))return ['收拾桌子时找到一张没有署名的草图。','谁都舍不得扔。可留着它，下个人知道从哪儿接吗？','请画图的人留句话','把没做完的那半张挂出来','我去拿支笔，别让它只剩下日期。','那就把空白也留下，明天我来接着画。']
 if(desk.preview||state.chapter>=4)return ['你们试过请它替自己写封信吗？','它把我没去过的地方写得跟真的一样。哪一句最难改？','删掉编出来的细节','保留我说话的口气','对。收信的人记得那天到底下没下雨。','我妈说，看到第一句就知道不是我写的。']
 if(state.chapter>=2)return ['白板上只剩一格机时，两个人都没敢填。','再让一次，失败的那组实验就再也没机会重跑了。','先重跑那次例外','两边各跑一小段','好，明早我带原记录来。','我去把两个起点对齐，不然还是没法比。']
 if(state.chapter===1)return ['刚才看小车录像，大家都笑了，你们看的是哪一段？','它绕开了水坑，却把乘客晃得够呛。怎么算开得好？','让乘客选一次','让两段录像并排放','我想听听后排怎么说。','别先说哪条快，这回我想自己选。']
 return ['第一天搭桌子，还记得谁把桌腿装反了吗？','我记得有人蹲在地上扶了十分钟，自己的位子都没挑。','我来认领那条桌腿','明天一起修好它','那我认领装反的抽屉。谁也别笑谁。','好，明早我带螺丝刀，你带早饭。']
}
function partyRoom(s,cv,walkTo){
 let card=layer.querySelector('.purpose'),panel=document.createElement('div'),book=reunion()
 panel.className='purpose circlePanel';panel.hidden=true;card.after(panel)
 let active=null,offer=null,next=9,round=book.invites[dayCode()]||0,near=null
 const guests=()=>s.locals.filter(o=>o.role==='guestParty')
 function show(label,line,options){
  panel.hidden=false;card.hidden=true;panel.replaceChildren()
  let by=document.createElement('small'),p=document.createElement('p')
  by.textContent=label;p.textContent=line;panel.append(by,p)
  for(let [name,fn] of options){let b=document.createElement('button');b.textContent=name;b.onclick=fn;panel.append(b)}
  s.reply=null
 }
 function close(){
  cv.parentNode.classList.remove('inCircle');active=offer=s.circle=null;s.host=null;panel.hidden=true;card.hidden=false;next=s.clock+17
  s.talking=false;s.partnerDance=false;s.groupPhoto=false
  clearTimeout(s.fade);cv.parentNode.querySelector('.overhead').hidden=true
 }
 s.leaveGroup=close
 function say(o,text,options){
  active.speaker=o.i;s.talking=o===s.p;show(o===s.p?playerName():guestName(o),text,options)
  s.bubble(text,o)
 }
 function record(kind,choice,response,url){
  let {a,b}=active,people=[guestKey(a),guestKey(b)],pair=people.slice().sort().join('/')
  let names=[guestName(a),guestName(b)].join('、'),note='在聚会上和'+names+'一起'+kind+'。'+choice
  if(choice==='把空椅子拉回两人中间'){
   let m=threadBook().memories.findLast(x=>x.key===pair&&x.apart)
   if(m){m.apart=false;m.partyPeace=true;threadBook().pairs[pair]=1}
  }
  if(choice==='把手机放到桌上，屏幕朝下')for(let key of people)if(typeof key==='number')rel(key).discreet=false
  let prior=book.log.some(m=>m.day===dayCode()&&m.pair===pair&&m.kind===kind)
  let m={day:dayCode(),date:stamp(),people,pair,names,kind,choice,response,note}
  book.log.push(m)
  if(!prior)book.pairs[pair]=(book.pairs[pair]||0)+1
  for(let j of people.filter(x=>typeof x==='number')){
   let r=rel(j);if(!prior){r.you++;r.them++}
   remember(j,stamp()+' · '+note);r.talk.push(['@me',choice],[shortName(j),response])
   messagesFor(j).push([choice,response])
  }
  if(url){
   let list=hist().photos

   list.unshift([stamp(),'聚会 · '+playerName()+'、'+names,url,'outing-'+dayCode()+'-circle'])
   Object.assign(printInfo(list[0]),{people:people.filter(j=>typeof j==='number'),day:netDay(),self:true,camera72:{v:3,px:s.p.x,py:s.p.y}})
  }
  save();s.partnerDance=s.groupPhoto=false
  say(b,response,[['再聊聊',()=>menu()],['回到聚会',close]])
 }
 function menu(){show('已加入 · '+guestName(active.a)+'、'+guestName(active.b),'一起做点什么？',[['接着聊',chat],['跳舞',dance],['合影',photo],['先走开',close]])}
 function chat(){
  let {a,b}=active,pair=[guestKey(a),guestKey(b)].sort().join('/'),last=book.log.findLast(m=>m.pair===pair)
  let [q,reply,one,two,end1,end2]=tableVoices(a,b)
  let j=guestKey(a),r=typeof j==='number'?rel(j):null
  let other=guestKey(b),colleague=typeof other==='number'?rel(other):null
  let work=Object.values(state.days.desk||{}).findLast(m=>m.pair===pair)
  let intro=r?.space?'别担心，今晚不追问你。':r?.miss?'上次等你没等到，这回别悄悄溜走。':r?.them>=3?'正想听听你的意见。':'给你腾个位置。'
  if(r?.discreet||colleague?.discreet){
   intro='先把手机收一下。上回那张截图，我到现在还在跟人解释。'
   q='能不能答应我，今晚的事留在这张桌上？'
   reply='当时有人把半句话当成了整段。你还记得吧？'
   one='把手机放到桌上，屏幕朝下';two='我先走，你们聊'
   end1='好。刚才我说到哪儿了？';end2='谢谢。下次我单独找你。'
  }else if(!last&&work){
   intro='我们还在说「'+work.title+'」那天的事。'
   reply=(other===work.owner?'当时你把这件事交给我，你还专门回来帮了一次。':'当时我没同意你们的办法。现在想想，也许我太急了。')+reply
  }else if(!last&&colleague?.them>2)reply='我知道你会听我说完。'+reply
  if(last&&!r?.discreet&&!colleague?.discreet){intro='上次我们一起'+last.kind+'，你说「'+last.choice+'」。';reply='你又抢着先问了。这回让我说完。'+reply}
  if(!r?.discreet&&!colleague?.discreet&&last?.day===dayCode()&&last.kind==='聊天'){
   q='我们光顾着说了。你最近最想把时间留给谁？';reply='上次你说「'+last.choice+'」。可你自己的事呢？'
   one='给家里打个电话';two='今晚就和你们待着';end1='那就现在打，我们给你留位置。';end2='好，手机都放桌上，谁也别先走。'
  }
  if(last?.kind==='跳舞'&&last.day===dayCode())reply='刚才跟你跳的时候，我差点踩到旁边那双鞋。'+reply
  let apart=netState().table?.memories.findLast(x=>x.key===pair&&x.done&&x.choice)?.apart
  if(apart&&!r?.discreet&&!colleague?.discreet){
   intro='上回在评论里闹完，我俩就没单独坐过。';q='你要坐当中吗？';reply='中间那张椅子我一直给你留着。'
   one='把空椅子拉回两人中间';two='让他们各待一会儿';end1='好。我先跟你说声对不起。别隔着人传话了。';end2='那麻烦把那盘他爱吃的递过去。'
  }
  let oldTable=visitData72()&&floorTalk72(j,other)
  if(oldTable&&!apart){intro='';[q,reply,one,two,end1,end2]=oldTable}
  let lead=()=>say(a,intro+q,[['听 '+guestName(b)+' 接话',()=>say(b,reply,[[one,()=>answer(one,end1)],[two,()=>answer(two,end2)]])],['先听别的',menu]])
  function answer(choice,end){say(s.p,choice,[['听听大家怎么说',()=>say(a,oldTable&&!apart?'等会儿，听听他怎么说。':apart?'有件事一直想当面说。那天我也不该把话说那么重。':last?.choice===choice?'我就知道你还会这么选。'+guestName(b)+'，这次你呢？':work&&work.owner!==j?'那次分工我有点不服气。可这次，你说的我听进去了。':(book.pairs[pair]||0)>1?'咱们三个越来越有默契了。':[
   '我先记下来，明天别让我把它排到最后。','等一下，我找张纸，别让我们散场就忘了。','要是换个人来选，会不会完全相反？','我想听听桌子另一边怎么说。','等散了场我陪你走一段，再聊聊这个。','我本来想插一句，听完又改了主意。','下次我带块小白板来，光比划不够。','那我先把电脑合上。'
  ][j]||'我刚刚还在犹豫。听你这么说，我想试试。',[['听 '+guestName(b)+' 回应',()=>record('聊天',choice,end)]])]])}
  lead()
 }
 function dance(){
  s.partnerDance=true;active.beat=0;active.speaker=null;s.talking=false
  let step=()=>{
   let n=active.beat
   if(n===4){foley('chord');return record('跳舞','最后一拍一起转了身。','我数快了一拍，幸好你等了我。下回还跳这首吧。')}
   show(guestName(active.a)+' · '+(n+1)+' / 4','跟着舞伴，点画面'+(n%2?'右':'左')+'半边，或按 '+(n%2?'D →':'A ←')+'。',[['停下来',menuStop]])
  }
  active.step=right=>{if(right!==!!(active.beat%2))return;active.beat++;active.kick=s.clock;foley('step');step()}
  step()
 }
 function menuStop(){s.partnerDance=s.groupPhoto=false;active.shot=null;menu()}
 function photo(){
  active.speaker=null;s.groupPhoto=true;active.shot=s.clock+3;s.talking=false
  show('合影 · 看镜头','大家靠拢了。点画面提前拍，或等三秒。',[['取消',menuStop]])
 }
 function snap(){
  if(!s.groupPhoto)return
  active.shot=null;foley('key');record('合影','这回我们都在镜头里。','照片我收到了。放大看，后排那个人还在挥手！',cv.toDataURL())
 }
 function join(o,kind=0){
  close();s.cancel()
  let b=guests().filter(x=>x.i!==o.i).sort((a,b)=>dist(a,o)-dist(b,o))[0]
  let x=Math.max(48,Math.min(336,o.x)),y=o.y<184?173:204
  if(y>180&&Math.abs(x-98)<30)x=62
  if(y>180&&Math.abs(x-271)<32)x=310
  cv.parentNode.classList.add('inCircle');active=s.circle={a:{...o},b:{...b},x,y,kind,going:true}
  walkTo(x,y+13)
  show('正在走近',guestName(o)+' 和 '+guestName(b)+' 给你让了个位置。',[['停下',()=>{walkTo(s.p.x,s.p.y);close()}]])
 }
 s.groupPoint=(x,y)=>{
  if(s.partnerDance){active.step(x>=192);return true}
  if(s.groupPhoto){snap();return true}
  if(active){if(active.going)return true;panel.querySelector('button:only-of-type')?.click();return true}
  let o=guests().find(o=>Math.abs(x-o.x)<12&&y>=o.y-35&&y<=o.y)
  if(!o)return false
  join(o,o.i===offer?.i?offer.kind:0);return true
 }
 s.groupUse=()=>{
  if(s.partnerDance){active.step(!!(active.beat%2));return true}
  if(s.groupPhoto){snap();return true}
  if(active?.going)return true
  if(active||offer){panel.querySelector('button')?.click();return true}
  let closest=guests().filter(o=>dist(o,s.p)<39).sort((a,b)=>dist(a,s.p)-dist(b,s.p))[0]
  if(closest&&!s.doing){join(closest);return true}
  return false
 }
 s.groupChoice=i=>{if(!active&&!offer)return false;panel.querySelectorAll('button')[i]?.click();return true}
 s.danceKey=right=>active?.step?.(right)
 s.partyTick=(moving,arrived)=>{
  if(active){
   if(moving){close();return}
   if(active.going&&arrived){
    active.going=false;s.p.dir=0
    ;[chat,dance,photo][active.kind]()
   }
   if(active?.shot&&s.clock>=active.shot)snap()
   return
  }
  near=guests().find(o=>dist(o,s.p)<35)
  if(offer){if(s.clock>offer.expire||s.doing)close();return}
  if(s.doing||s.moving||!arrived||s.clock<next)return
  let list=guests().filter(o=>o.id<4||!rel(o.id-4).space).sort((a,b)=>(b.id>=4)-(a.id>=4))
  let named=list.filter(x=>x.id>=4)
  if(named.length)list=named
  let o=list[round%list.length],kind=round%3
  offer=s.host={...o,kind,expire:s.clock+15};book.invites[dayCode()]=++round
  let ask=['我们刚提到你。过来一起聊聊？','这首我会跳，来陪我走四拍？','一起照一张吧？这回你也得入镜。'][kind]
  show(guestName(o)+' 正在招手',ask,[[['过去聊','一起跳','一起拍'][kind],()=>join(o,kind)],['晚点再说',close]])
  s.bubble(ask,o);foley('message')
 }
 s.nearParty=()=>near&&!active&&!s.doing?guestName(near)+' · 加入 E':''
}
function positionCircle(s,people){
 let c=s.circle
 for(let o of people){
  let a=c?.a.i===o.i?c.a:c?.b.i===o.i?c.b:s.host?.i===o.i?s.host:null
  if(!a){
   if(c&&Math.abs(o.x-c.x)<46&&Math.abs(o.y-c.y)<40)o.y+=Math.sign(o.y-c.y||1)*Math.min(3,40-Math.abs(o.y-c.y))
   continue
  }
  let sign=c?.a===a?-1:1,dx=c?c.x+sign*25-a.x:Math.max(25,Math.min(360,s.p.x+32))-a.x,dy=c?c.y-a.y:Math.max(160,s.p.y-9)-a.y
  let len=Math.hypot(dx,dy),step=Math.min(1,(s.delta||.016)*94/(len||1))
  a.x+=dx*step;a.y+=dy*step
  o.x=a.x;o.y=a.y;o.walk=len>2;o.dir=s.groupPhoto?0:-sign
  o.mood=c?.speaker===o.i?'talk':'smile';o.act=o.walk?'':o.mood==='talk'||!c||s.partnerDance?'reach':''
  if(!c&&s.host&&!o.walk&&!s.host.called){s.host.called=true;s.bubble(guestName(o)+'　'+['聊聊？','跳支舞？','一起拍？'][s.host.kind],o)}
  if(s.partnerDance){o.x+=6*sin(t*6)+sign*(c.beat%2?5:-5);o.y-=Math.abs(5*sin(t*6))}
 }
}
