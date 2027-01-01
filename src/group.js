// Saved message data only. Pictures are redrawn locally, so saves contain no image blobs.
function lounge(){
 let a=state.days.roomChat??={log:[],queue:[],read:0,private:{},draft:{},seq:0,time:0,next:8,used:[],imported:{}}
 let home=state.days.network?.table?.home
 if(home)for(let [k,h] of Object.entries(home)){
  if(a.imported[k])continue
  a.imported[k]=true
  let date=days.flat().find(d=>d[2]===k)?.[0]
  if(k==='farewell')continue
  let archive=h.lines.slice()
  if(k==='future'&&!archive.some(([n])=>n===playerName()))archive.splice(Math.max(0,archive.length-3),0,[playerName(),h.word])
  for(let [name,text] of archive){
   let j=name==='系统'?-2:name===playerName()?-1:crew.find(c=>shortName(c.j)===name)?.j??-2
   a.log.push({id:++a.seq,j,text,date,day:k,archive:true,name})
  }
 }
 return a
}
function groupUnread(){
 let a=state.days?.roomChat
 return a&&(a.log.length>a.read||Object.values(a.private).some(Boolean))
}
const roomChatter=[
 [1,5,'谁把抽屉里那把卷尺拿走了？','你左手。','……我需要另一把。','tools'],
 [5,1,'我数了一下，今天说先不吃的有四个。','算上我。','好，五个人。已经订了六个座，给最后一个改主意的。','meal',1],
 [6,2,'我画了一下今天回家的路线。','那条蓝色的线是河。','我知道。虚线那段是我犹豫的地方。','map'],
 [0,1,'给今晚想早走的人一个建议。现在就走。','你先从门口让一下。','哦。对。'],
 [2,5,'刚有人在走廊里吹口哨，一直没吹完最后一个音。','我。进电梯了。','出来请补上。我没法看书。'],
 [6,1,'对着这个东西看了五分钟。','这是我给椅子配的零件。','好，我差点给它取名字了。','tools'],
 [3,2,'今天谁最后收的伞？','在我这里。你那半边还是湿的。','晚上把它搁门口吧。别等我。','rain',0],
 [4,5,'冰箱里的蛋糕，谁切了正中间那一块？','你怎么知道那是正中间？','因为还剩一整个圆环，John。','cake'],
 [1,0,'有人想听好消息吗？','想。','那我再试一次。'],
 [5,2,'超市的自助结账机问我有没有带袋子。','嗯？','我跟它聊完天，忘了拿袋子。'],
 [0,2,'天台。十分钟。什么都不用带。','这听起来很像一个会。','连我都不用带。','sky',2],
 [4,1,'音箱后面的电线谁固定的？','我。还贴了颜色。','我只是想把它搬去隔壁。你把桌子也固定了。','tools'],
 [2,1,'我拍的是窗外那只鸟。','漂亮。鸟呢？','它赶在快门前做了个决定。','sky'],
 [3,5,'有人看见我那本黑皮笔记本吗？','首页写着千万别丢的那本？','嗯。翻到最后一页，有今晚的订位电话。','meal',1],
 [4,6,'你们要的唱片带来了。','转速是多少？','你只需要负责跳舞。','record',3],
 [1,2,'今晚放电影。投影装好了。','放什么？','目前在放笔记本的桌面。','record',3],
 [5,6,'站台往西走。别信他刚才发的定位。','你先说那个定位准不准。','准。精确到你站在马路对面。','map',0],
 [4,2,'天台今天颜色特别好。','照片比看到的浅一点。','所以叫你们自己上来。','sky',2],
 [7,7,'午休铃修好了。','等一下。','我给自己设了两遍。你也去吃点东西？','meal',1]
]
const roomScenes={
 pack:[3,2,'空纸箱还有吗？小一点的。','你桌子底下。胶带我放里面了。','你剪好了好几条。谢谢。','box'],
 empty:[2,5,'别把这张桌子拖走。','我把椅子推进去了。','不用推那么靠里。他腿长。','box'],
 preview:[4,5,'先给大家看下窗外排的队。','排什么的？','隔壁开了家面馆。你们想什么呢。','meal',1],
 fri:[4,5,'接过电话的，告诉我一声。','我在一楼。','别发来电人的名字。下楼找你。','phone'],
 sat:[5,4,'六份饭在门口。','袋子上有七个名字。','我把一个名字写了两遍。没注意。','meal',1],
 sun:[4,6,'三楼还有人吗？','有。把门顶住了。','好。别让它再摔上。','rain'],
 mon:[2,4,'刚刚那条我撤了。','我看见了。','我知道。你能不能上来一趟？','sky'],
 tue:[5,4,'楼下还有一辆车。','等等。还有人没下来。','师傅说他知道。他把表停了。','rain'],
 returnSam:[1,0,'进门要刷两次。','我刷了三次。','第三次是我从里面给你开的。','tools'],
 farewell:[2,5,'靠窗那本书，夹书签的那本，留给你。','我还没看完。','嗯。所以留给你。','box'],
 album:[4,5,'这张我没舍得删。','我也有。','你那张拍得清楚一些，晚点发给我吧。','sky']
}
let groupRefresh=null
function roomPost(j,text,more={}){
 let a=lounge(),row={id:++a.seq,j,text,day:netDay(),date:stamp(),...more}
 a.log.push(row)
 if(j!==-1&&openPage!=='group'){
  let b=[...hud.querySelectorAll('button')].find(x=>x.textContent.startsWith('手机'))
  if(b)b.textContent='手机 ●'
 }
 if(openPage==='group')groupRefresh?.()
 return row
}
function whisperRoom(j,text,about){
 let a=lounge()
 messagesFor(j).push(['群聊后 · '+stamp(),text])
 a.private[j]=(a.private[j]||0)+1
 a.whispers??={};a.whispers[j]={day:netDay(),text}
 a.lastWhisper={j,text,about}
 let badge=[...hud.querySelectorAll('button')].find(el=>el.textContent.startsWith('手机'))
 if(badge)badge.textContent='手机 ●'
 if(openPage==='group')groupRefresh?.()
 else if(mode==='play')foley('message')
}
function roomTick(dt){
 if(!state.days||!flag('power')||pageKey()==='boot'||ruins()||!(mode==='play'||['group','stroll','phone','timeline'].includes(openPage)))return
 let a=lounge(),day=netDay()
 a.time+=dt
 oldClock70(a,day);mail71(a,day);inviteClock72(a,day)
 sceneAftermath(a)
 if(a.day!==day){
  a.day=day;a.next=a.time+(roomScenes[day]?3:8)
  a.queue=a.queue.filter(q=>q.day===day)
 }
 let n=a.queue.findIndex(q=>q.at<=a.time)
 if(n>=0){
  let q=a.queue.splice(n,1)[0]
  if(present(q.j)){
   if(q.dm)whisperRoom(q.j,q.text,q.reply)
   else roomPost(q.j,q.text,q.meta)
   save()
  }
  return
 }
 if(a.time<a.next||a.queue.length)return
 a.next=a.time+38
 let scene=roomScenes[day],special=scene&&!a.used.includes(day)
 let idx=roomChatter.findIndex(([x,y],i)=>!a.used.includes(i)&&present(x)&&present(y))
 if(!special&&(tenseWeek()||idx<0))return
 let [j,b,start,answer,finish,pic,v]=special?scene:roomChatter[idx]
 if(!present(j)||!present(b))return
 a.used.push(special?day:idx)
 let root=roomPost(j,start,{pic})
 let meta={reply:root.id}
 if(v!=null)Object.assign(meta,{venue:v,cast:[...new Set([j,b])]})
 a.queue.push({at:a.time+2.8,day,j:b,text:answer,meta:{reply:root.id}},{at:a.time+5.8,day,j,text:finish,meta})
 if(special||idx===1||idx===4||idx===7){
  let note=({pack:'刚才没好意思问。你能来陪我封最后一箱吗？',empty:'我把他桌上的东西都收好了。抽屉里还有一张你们的合照。',fri:'别在群里回。我知道你也接了不少电话。你还好吗？',mon:'那句没发出来的话，我还想再跟你说一次。',farewell:'其实还有一本。给你的。你走的时候记得拿。'})[day]|| (v===1?'群里人多我没问。你今天是不是又没好好吃饭？':'别告诉他们。我把那张照片洗出来了，准备贴到相册里。')
  a.queue.push({at:a.time+9,day,j,text:note,dm:true,reply:root.id})
 }
 save()
}
function sendRoom(text,reply){
 let a=lounge(),day=netDay(),parent=a.log.find(x=>x.id===reply),cast=company().map(c=>c.j)
 let tag=cast.find(j=>text.toLowerCase().includes('@'+netAuthor(j)[1].toLowerCase())||text.toLowerCase().includes(shortName(j).toLowerCase()))
 let voices=threadPlan({text},parent?{by:parent.j}:null)
 let j=tag??(cast.includes(parent?.j)?parent.j:voices?.j??cast[0])
 let row=roomPost(-1,text,{reply})
 if(j==null){save();return}
 let b=voices?.j===j?voices.b:cast.find(x=>x!==j)
 let invitation=/约饭|去吃|一起吃|夜宵|饿了|午饭|晚饭|聚餐|吃饭|餐馆/.test(text)&&!/不吃|不饿|不用|别等|不想|不去/.test(text)
 let sensitive=/私聊|悄悄|别告诉|难过|撑不住|害怕|担心|失眠|离职|辞退|传言|别在群/.test(text)||voices?.topic==='leak'
 let first=voices?.first||'我在。刚才去接了杯水。',second=voices?.pair[0],third=voices?.pair[1]
 if(parent?.pic&&!tag){
  first='你说那张？我还留着一张没发，拍糊了。';second='糊的那张才像我们。';third='那我留着，不删了。'
 }else if(voices?.topic==='other'&&!voices.voice){
  first=['在。先说要几分钟，我好找个借口溜出来。','刚钻到桌子底下。等一下，我能听见。','我在想你刚才那句。能再多说一点吗？','等一下，我找个安静点的地方。','我把耳机摘了。你说。','我在。这次真没开小窗。','我在看。要画给你看吗？','我在。午休还有十分钟。'][j]
  second='你刚才还说不看手机了。';third='你不也没放下吗？'
 }
 if(invitation){
  first=['我订桌。你负责把人从楼上叫下来。','行，插头都拔了。谁也别想回去。','我可以只喝汤吗？','给我留靠过道的位置。','去里面那桌吧，今天想安静点。','先说好，这回谁也别拿面包当正餐。','走。我有条近路。','我拿外套。'][j]
  second='我也去。千万别又只报两个人。';third='好，算上你。门口碰头。'
 }
 if(sensitive){first='看见了。等一下，我单独发你。';second=null}
 let wait=Math.max(a.time,...a.queue.filter(q=>!q.dm).map(q=>q.at))
 let meta={reply:row.id}
 if(invitation&&!sensitive)Object.assign(meta,{venue:1,cast:[j,b].filter(Number.isInteger)})
 a.queue.push({day,at:wait+1.3,j,text:first,meta})
 if(second&&b!=null)a.queue.push({day,at:wait+3.7,j:b,text:second,meta:{reply:row.id}},{day,at:wait+6,j,text:third,meta:{reply:row.id}})
 if(sensitive||closeness(j)>0&&!a.private[j]&&voices?.topic==='tired')a.queue.push({day,at:wait+3.2,j,dm:true,reply:row.id,text:tenseWeek()?'我不想让整群人看见你在硬撑。我替你接下一通电话。':rel(j).discreet?'这段别转出去。上回的事，我还没跟你说完。':voices?.topic==='leak'?'这事我也只听到一半。先别往外传，等我问清楚就找你。':'刚才没敢在群里追问。想让我过来陪你，还是只想找个人听你讲？'})
 a.next=wait+18;save()
}
function roomPhoto(c,key,people){
 c.width=192;c.height=104
 let prev=g;g=c.getContext('2d')
 try{
  let night=['rain','sky','phone'].includes(key)
  for(let i=0;i<104;i++)R(0,i,192,1,night?'rgb('+(28+i)+','+(51+i)+',104)':'rgb('+(162+i*.4)+','+(97+i*.4)+',62)')
  if(night){
   oval(146,22,12,12,'#ffd8a0');glow(146,22,25,'#ffc67b88')
   for(let i=0;i<16;i++){
    let y=34+i*23%35;R(i*13,y,12,66,'#19293b')
    for(let x of [2,7])for(let n=y+4;n<91;n+=7)R(i*13+x,n,3,4,(i+n)%3?'#cd9d56':'#38536d')
   }
   if(key==='rain')for(let i=0;i<96;i++)line(i*37%192,i*13%91,i*37%192-2,i*13%91+7,'#bcdcf29c')
   R(0,80,192,24,'#14232f');R(0,80,192,3,'#90a5ac')
   if(key==='phone'){slab(75,25,43,71,'#192530',ink,paperC,5);R(79,31,35,56,'#538599');oval(96,48,6,6,paperC);for(let x of [88,104])oval(x,77,5,5,x<90?'#df704e':mint)}
   else if(key==='sky')for(let x of [34,42,64]){line(x,27,x+3,30,ink);line(x+3,30,x+7,26,ink)}
   else {oval(54,59,30,17,'#b44634');R(24,59,61,17,'#26384a');line(54,59,54,86,wood,2)}
  }else{
   for(let x=5;x<210;x+=24){R(x,0,1,104,'#80492f');R(x+2,0,2,104,'#e4a75e')}
   oval(96,66,68,27,'#53292675')
   if(key==='friends'){
    R(0,0,192,70,'#374452');for(let i=0;i<12;i++){R(i*16,0,2,79,'#182b39');oval(7+i*16,13+sin(i)*4,3,3,gold);glow(7+i*16,13,18,'#ffc157aa')}
    for(let i=0;i<2;i++){g.save();g.translate(74+i*44,98);g.scale(2.1,2.1);person(0,0,people[i]+4,i?-1:1,0,0,'reach',.84,'smile');g.restore()}
    R(0,94,192,10,'#623c27')
   }else if(key==='meal'||key==='cake'){
    oval(95,54,52,34,paperC);oval(95,54,42,26,key==='meal'?'#b94826':'#984831')
    if(key==='meal'){
     oval(95,52,39,23,'#e66b2b')
     for(let x=0;x<12;x++)oval(67+x*17%52,40+x*13%24,4,2,x%2?'#648046':'#f6bf70')
     line(109,51,159,17,'#aabdc2',4);oval(109,51,9,5,'#eef0e7')
    }else{oval(95,44,41,24,'#fff0ce');for(let x=0;x<9;x++)oval(94+31*cos(x*.7),43+16*sin(x*.7),5,4,'#b92635')}
    line(22,30,31,85,paperC,3);R(16,26,11,9,paperC)
   }else if(key==='map'){
    slab(28,12,132,79,paperC,wood,gold,3)
    for(let x=40;x<160;x+=17)R(x,14,2,75,'#d1bea3')
    for(let y=20;y<90;y+=16)R(30,y,128,2,'#d1bea3')
    for(let y=14;y<90;y++)R(93+sin(y*.1)*7,y,12,1,'#5497b1')
    line(48,66,69,66,ink,2);line(69,66,69,38,ink,2);line(69,38,122,38,ink,2);oval(122,38,4,4,'#c44938')
   }else if(key==='record'){
    slab(42,7,109,90,'#365556',ink,paperC,3);for(let r=39;r>1;r-=2)oval(90,52,r,r,r<14?'#df7641':r%4===1?'#222438':'#151629')
    oval(90,52,2,2,paperC);line(138,18,125,58,paperC,3)
   }else if(key==='box'){
    R(36,26,115,58,'#825035');R(42,32,103,44,'#46352a');R(53,18,31,45,mint);R(89,23,42,43,paperC);R(34,48,121,42,'#e1ae72');R(74,55,45,23,paperC);txt(96,71,'04',ink,12)
   }else{
    line(45,81,103,27,'#afc9cd',11);oval(105,25,12,12,'#d3dbd6');oval(109,20,7,7,wood)
    for(let i=0;i<7;i++){let x=99+i*27%62,y=46+i*17%36;R(x,y,14,4,ink);R(x,y,12,2,'#acb9c4');R(x,y-2,3,8,paperC)}
   }
  }
  for(let i=0;i<300;i++)R(i*53%192,i*37%104,1,1,'#ffeecc29')
 }finally{g=prev}
}
function roomLink(){
 let a=lounge(),n=a.log.length-a.read
 return btn('群聊 · 回家报个平安'+(n?'　'+n:'')+'　H',()=>openRoom(mobile),'roomEntry')+
 Object.keys(a.private).filter(j=>a.private[j]).map(j=>btn('私信 · '+shortName(+j)+'　'+a.private[j],()=>mobile('chat',+j))).join('')
}
function openRoom(close=play,photoId){
 if(!state.days)return
 let a=lounge()
 reset();mode='panel';openPage='group';back=close;route=[];target=null;speed=0
 let archive=ruins(),cast=company().map(c=>c.j),date=netDay()
 layer.innerHTML='<section class="commons"><header><button id="roomExit">‹ 返回</button><div><strong>'+(awake()?'午休之后':'回家报个平安')+'</strong><small>'+stamp()+' · '+(archive?'旧手机 · 仅存记录':cast.length+' 人在线 · 剧情虚构')+'</small></div><button id="lastRoom">最新 ↓</button></header><div id="roomPeers"></div><div id="roomScroll" role="log"></div><div id="roomNotes"></div><form id="roomForm"><input autocomplete="off" maxlength="240" id="roomInput" aria-label="群消息" placeholder="说点什么，或点头像 @ 同事"><button class="active">发送</button></form></section>'
 let list=$('roomScroll'),form=$('roomForm'),input=$('roomInput'),notes=$('roomNotes'),quote=null,shown=0,previous=''
 input.value=a.draft[date]||''
 input.oninput=()=>{a.draft[date]=input.value}
 let attachment=photoInput(form,photoId)
 if(archive)form.hidden=true
 function button(host,s,fn){let el=document.createElement('button');el.type='button';el.textContent=s;el.onclick=fn;host.append(el);return el}
 function name(row){return row.name||(row.j<0?playerName():shortName(row.j))}
 for(let j of cast){
  let el=button($('roomPeers'),shortName(j),()=>{input.value='@'+netAuthor(j)[1]+' '+input.value.replace(/^@\S+ /,'');input.focus();input.oninput()})
  let cv=document.createElement('canvas');cv.width=32;cv.height=34;let old=g;g=cv.getContext('2d');person(16,40,j+4,0,0,0,'',0,tenseWeek()?'worry':'smile');g=old;el.prepend(cv)
 }
 function bottom(){list.scrollTop=list.scrollHeight;a.read=a.log.length}
 $('roomExit').onclick=()=>{save();close()}
 $('lastRoom').onclick=()=>{bottom();refresh()}
 function display(row){
  if(previous!==row.date){let h=document.createElement('small');h.textContent=previous=row.date;list.append(h)}
  let card=document.createElement('article');card.className=row.j===-2?'sys':row.j===-1?'me':''
  let src=row.reply&&a.log.find(x=>x.id===row.reply)
  card.innerHTML=(row.j===-2?'':'<b>'+safe(name(row))+'</b>')+'<div>'+(src?'<small>↳ '+safe(name(src)+'　'+src.text.slice(0,28))+'</small>':'')+safe(row.text)+'</div>'
  if(row.frame)card.insertAdjacentHTML('beforeend',picture(row.frame))
  if(row.pic){
   let cv=document.createElement('canvas');roomPhoto(cv,row.pic,row.people);cv.setAttribute('aria-label','查看照片');cv.tabIndex=0
   cv.onclick=()=>cv.classList.toggle('large');cv.onkeydown=e=>{if(e.key==='Enter')cv.click()}
   card.append(cv)
  }
  if(!archive&&row.j>=0&&present(row.j))button(card,'回复',()=>{quote=row;refresh();input.focus()})
  if(row.cast){
   let party=row.cast.filter(present),can=party.length&&row.day===date&&outingsAllowed()&&!leisure().story
   if(row.accepted||!can||row.skip)card.append(document.createTextNode(row.accepted?' ✓ 已赴约':row.skip?' 已婉拒':row.day===date?' 暂时无法赴约':' 邀约已结束'))
   else{
    button(card,'一起去'+venueNames[row.venue],()=>{
     row.accepted=true
     roomPost(-1,'等我，门口见。',{reply:row.id})
     for(let j of party){remember(j,stamp()+' · 在群里约好一起去'+venueNames[row.venue]);rel(j).you++}
     leaveOffice(row.venue,party)
    }).className='joinRoom'
    button(card,'这次不去',()=>{row.skip=true;card.querySelectorAll('button').forEach(el=>el.remove());roomPost(-1,'这回你们先去吧。',{reply:row.id});save()})
   }
  }
  list.append(card)
 }
 function refresh(){
  if(!list.isConnected)return
  let follow=!shown||list.scrollHeight-list.clientHeight-list.scrollTop<48
  while(shown<a.log.length)display(a.log[shown++])
  notes.replaceChildren()
  if(quote)button(notes,'↳ '+name(quote)+'　取消引用 ×',()=>{quote=null;refresh()})
  for(let key of Object.keys(a.private))if(a.private[key])button(notes,shortName(+key)+' 私信了你 ↗',()=>mobile('chat',+key,()=>openRoom(close)))
  if(follow)bottom()
  $('lastRoom').textContent=a.read<a.log.length?'新消息 ↓':'最新 ↓'
 }
 list.onscroll=()=>{if(!list.isConnected)return;if(list.scrollHeight-list.clientHeight-list.scrollTop<20){a.read=shown;$('lastRoom').textContent='最新 ↓'}}
 form.onsubmit=e=>{e.preventDefault();let text=input.value.trim();if(!text&&!attachment.value||archive)return
  let id=quote?.id;quote=null;input.value='';input.oninput()
  if(attachment.value){groupPrint(attachment.value,text||'分享了一张照片',id);attachment.value='';attachment.onchange()}else sendRoom(text,id)
  bottom();input.focus()
 }
 groupRefresh=refresh;refresh();save()
}
function answerAside(j,q){
 let a=lounge(),dm=a.whispers?.[j]
 if(!dm||dm.day!==netDay()||dm.closed)return
 if(/一个人|不用来|别来|自己待|安静一下/.test(q)){
  dm.closed=true;rel(j).quietDay=dayCode()
  if(a.visit?.j===j)a.visit.done=true
  return '好。我不去敲门。想说话就给我发个句号。'
 }
 if(/来陪|过来|来找|陪我|见一面|^。$/.test(q)&&present(j)){
  dm.closed=true;rel(j).quietDay=null
  a.visit={j,day:dayCode(),id:'room-dm-'+(++a.seq),fromRoom:true}
  return ['行。五分钟的事我先挪到后面。','来了。我把工具箱放下就来。','好。我过去，你不用想好怎么开口。','我带两杯热水过去。','我拿上外套，等我。','好，等我把这通电话挂了。','出发。我这次不抄近路。','我把午休铃关了，马上到。'][j]
 }
 if(/谢谢|没事|还好|好的|嗯|好啊/.test(q)){
  return '嗯。手机我会留着声音。你要我过来，就跟我说一声。'
 }
}
function asideMeeting(e){
 let j=e.j
 function seat(lines,choices=[]){
  sequence(lines,play,choices,play)
  mountStage({place:'办公室',key:'aside',cast:[j]})
 }
 const decide=i=>{
  e.done=true
  let choice=i?'想说两句，先别替我想办法':'就这样陪我坐会儿'
  let note=i?'你把刚才没在群里说完的话讲完了。':'你们在窗边坐到杯子里的水不再冒气。'
  let line=i?['好。今天我不列清单。','好。我把笔也放下。','我等你说完再问。','嗯。水放你手边。','我听着。','那我把刚想说的「其实」收回去。','我保证不画图。','我把提醒全关了。'][j]:'嗯。'
  rel(j).them++;remember(j,stamp()+' · '+note);messagesFor(j).push([choice,line]);save()
  seat([[-1,choice],[j,line],[null,note]])
 }
 seat([[j,'我来了。'],[null,'对方把手机翻过来，屏幕贴着桌面。']],[['陪我坐会儿',()=>decide(0)],['听我说一会儿',()=>decide(1)]])
}
