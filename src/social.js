// A page is complete before its date changes. The office and the neighbourhood
// share the same date, invitations and relationship memories.
const venues=['夜街','餐馆','天台','聚会']
const venueNames=['街道','餐馆','天台','聚会厅']
const outingsAllowed=()=>!!state.days&&flag('power')&&!ruins()&&pageKey()!=='boot'
const afterStory=()=>!!todayPage()&&!!played(pageKey())
const looseDays={
 seat:[['入职第二天',1,1,'昨天光顾着搬箱子了，连你午饭吃了什么都不知道。今天补一顿？']],
 future:[['2016.01',0,0,'拐角的面包店在招试吃员，来当第一批客人吗？'],['2016.03',6,2,'有风，带上你那张草稿纸。想试试它能飞多远。']],
 route:[['2016.04 · 周五',5,3,'今晚有人带了唱片，能帮我挑一首开场曲吗？']],
 supper:[['2016.08',6,0,'书店留了最后一本画册，我在门口等你。'],['2016.12',2,1,'有人在菜单背面留了一道谜语。先吃饭，别管答案。'],['2017.03',5,2,'今天的云像不像上次那碗汤？上来看一眼。']],
 rain:[['2017.08',3,1,'上回下雨那天都没吃好。我请客，选一家有屋檐的。'],['2017.10',2,2,'有人把一盆薄荷忘在楼顶了，一起来看看？']],
 gift:[['2018.02',3,0,'街角换了一批明信片，想挑两张寄出去。'],['2018.04',2,1,'我占了一张小桌，带上你没读完的那本书吧。']],
 sentence:[['2018.09',2,0,'还记得那半句话吗？旧书店在征集只有一句话的故事。'],['2018.12',0,3,'年底没安排发言，大家各带一道菜。你也来吧。']],
 lp:[['2019.05',4,0,'我是 Mira。来这儿还没认全附近的路，你能带我走走吗？']],
 toast:[['2019.07 · 周末',1,2,'借到一副望远镜，今天应该能看见月亮。']],
 seatmate:[['2019.11',3,3,'今晚把桌子拼在一起吧。谁先来，谁挑音乐。'],['2020.02',5,1,'店里多了几道菜。我怕一个人点不完。']],
 postcard:[['2020.08',3,2,'带上明信片，我想从楼顶找找上面画的那条街。'],['2020.10',3,0,'陪我去一趟邮筒吧，信写好了，一直没寄。']],
 empty:[['2021.02',2,1,'多拿的那双筷子，今天我用吧。']],
 letter:[['2021.09',4,2,'想找个安静的地方读书，要来吗？'],['2022.02',1,0,'以前那家咖啡店重新开张了。'],['2022.07',5,3,'今晚不聊工作。有人带了很多空白卡片。'],['2022.10',4,1,'下个月可能很忙，先一起吃顿晚饭吧。']],
 after:[['2023.01',0,2,'想听听你家里人最近怎么用它。带杯热的上楼？']],
 marchLight:[['2023.05',6,0,'以前我们画的那辆小车，我又找到了。去书店翻翻从前的本子？'],['2023.08',4,1,'这次我来选书，你来选菜。'],['2023.10',2,3,'帮我把灯串重新挂起来好吗？冬天快到了。']],
 tue:[['2023.11.24',5,1,'这几晚都睡得太晚了。要不要一起吃顿迟到的早饭？']],
 returnSam:[['2023.12',1,3,'今年的最后一首歌让你挑。'],['2024.03',2,2,'天暖了，楼顶那盆薄荷又长出来了。']],
 farewell:[['2024.06 · 月初',4,0,'下班了。走一条跟平时不一样的路吧。']]
}
function leisure(){
 return state.days.leisure??={index:-1,history:[],visits:{},spots:{},post:null,declined:false,positions:{},party:[],notes:{},elapsed:0}
}
const breakDay=()=>state.days&&looseDays[pageKey()]?.[state.days.leisure?.index??-1]
const dayCode=()=>awake()?'modern':pageKey()+'-'+leisure().index
const tomorrow=()=>days[state.chapter]?.[hist().pos+1]||days[state.chapter+1]?.[0]
const company=()=>crew.filter(c=>present(c.j))
function messagesFor(j){return hist().answers[j]??=[]}
function sendOffer(j,v,text){
 let l=leisure()
 if(l.declined||l.post||!present(j))return
 l.post={j,v,text};messagesFor(j).push([stamp()+' · 邀请',text]);save()
}
function spontaneous(){
 if(!outingsAllowed())return
 let l=leisure()
 if(l.post||l.declined||l.party.length||l.sent===dayCode())return
 l.elapsed+=1/60
 if(l.elapsed<12)return
 let group=company().filter(c=>!rel(c.j).space&&rel(c.j).quietDay!==dayCode())
 if(!group.length)return
 let recent=l.history.at(-1),j=group.find(c=>c.j===recent?.j)?.j??group[hist().log.length%group.length].j
 let v=(hist().log.length+j+1)%4
 sendOffer(j,v,(recent?.j===j?'上次在'+venueNames[recent.v]+'的事我还记得。':'')+['去街口买个热面包吗？','我在餐馆订了两个座位，一起来吗？','楼上能看见晚霞，想上来透透气吗？','有人带了唱片，要一起去听吗？'][v])
 foley('message');bar()
}
function markNewDay(){
 let l=leisure()
 Object.assign(l,{meet72:null,repeat72:null,declined:false,post:null,elapsed:0,party:[],positions:{},out:null,story:false})
 dayData().elapsed=Math.ceil(dayData().elapsed/(shiftSpan*6))*shiftSpan*6
 lastShift=-1;exchange=null;nextChat=dayData().elapsed+5
}
function sunset(){
 if(!afterStory())return
 let l=leisure(),n=tomorrow(),day=looseDays[pageKey()]?.[l.index+1],next=day?.[0]||n[0]
 let entries=l.history.filter(x=>x.day===dayCode())
 let text=l.notes['finish'+dayCode()]||l.notes['chanceNote'+dayCode()]||(breakDay()?breakDay()[3]:played(pageKey()).note)
 dialog(stamp()+' · 今天的日记',safe(text)+(subplot()[pageKey()]&&!breakDay()?'<br>'+subplot()[pageKey()].name+' · '+subplot()[pageKey()].choice:'')+reunion().log.filter(m=>m.day===dayCode()).map(m=>'<br>'+safe(m.note)).join('')+(entries.length?'<br><br>'+entries.map(x=>shortName(x.j)+'　'+safe(x.note)).join('<br>'):'')+'<br><br>接下来　<b>'+next+'</b>　'+(day?'自由日':n[3])+'<br>结束今天后，当天未赴的邀请会过期。',[
  ...(sideNow()?[['✦ '+sideNow()[0],()=>extraNight()]]:[]),
  ...(l.post?[[ '回复 '+shortName(l.post.j)+' 的邀请',()=>outings()]]:[]),['继续留在今天',play],['外出或约人',()=>outings()],['结束今天 · '+next,()=>{
   markNewDay()
   if(day){
    l.index++;let [,j,v,text]=day
    sendOffer(j,v,text);sendHeadline();save()
    dialog(stamp()+' · 自由日','<b>'+shortName(j)+'</b>　'+text+'<br><br>今天没有必须完成的事。你可以改约其他人，或一个人出去。',[
     ['一起去'+venueNames[v],acceptOffer],['晚点回复',play],['今天不去',declineOffer]],play,'收到邀请')
   }else{l.index=-1;turnPage(played(pageKey()).note)}
  }]
 ],play,'由你决定什么时候翻页')
}
function acceptOffer(){
 let l=leisure(),p=l.post
 if(!p||!present(p.j))return play()
 messagesFor(p.j).push(['好，我们在'+venueNames[p.v]+'见。','好，等你。'])
 l.post=null;l.sent=dayCode();leaveOffice(p.v,[p.j])
}
function declineOffer(){
 let l=leisure()
 if(l.post)messagesFor(l.post.j).push(['今天想自己待会儿。','没问题，下次再约。'])
 l.post=null;l.declined=true;save();play()
}
function outings(j=null,close=play){
 let l=leisure(),p=l.post
 deskUI(j==null?'附近 · '+stamp():'邀请 '+shortName(j),()=>{
  let head=p&&j==null?'<section><b>'+shortName(p.j)+' 邀你去'+venueNames[p.v]+'</b><p>'+p.text+'</p>'+btn('接受邀请',acceptOffer,'active')+btn('今天不去',declineOffer)+'</section>':''
  return head+'<p>'+(j==null?'一个人逛逛，或在下面选择同伴。':'想和 '+shortName(j)+' 一起去哪儿？')+'</p><div class="venues">'+venueNames.map((v,i)=>btn(['☂ ','☕ ','☾ ','♫ '][i]+v,()=>j==null?leaveOffice(i,[]):askOut(j,i))).join('')+'</div>'+
  (j!=null?'<p>'+bond(j)+'</p>':oldLinks72()+'<h3>约同事出去</h3>'+company().map(c=>btn('约 '+shortName(c.j),()=>outings(c.j,()=>outings()))).join('')+
   (afterStory()?'<hr>'+btn('今天的日记 · 结束今天',sunset):'')+
   '<details><summary>共同的日子</summary>'+l.history.slice().reverse().map(x=>'<p>'+x.date+'　'+shortName(x.j)+' · '+safe(x.note)+'</p>').join('')+'</details>')
 },close,'自由时间 · 不会推进主线')
}
function askOut(j,v){
 if(!present(j))return play()
 let l=leisure(),prior=l.history.filter(x=>x.j===j),last=prior.at(-1)
 let msg=last?'上次在'+venueNames[last.v]+'，你选了「'+last.choice+'」。这次听你的。':['我拿上外套。','行，我把工具收起来。','可以。路上我们慢慢说。','好，我带上伞。','等我把这页书夹好。','那我来带路。','好，带纸笔吗？','好，我先把电脑合上。'][j]
 dialog('发给 '+shortName(j),'一起去'+venueNames[v]+'吗？<br><br>'+msg,[['现在出发',()=>{
  messagesFor(j).push(['一起去'+venueNames[v]+'吗？',msg]);l.sent=dayCode();if(l.post?.j===j)l.post=null
  leaveOffice(v,[j])
 }],['换个地方',()=>outings(j)]],()=>outings(j),'私人消息')
}
const privateTalk=[
 [['我每次来这里，都不太确定大家是想问问题，还是想歇会儿。','请他坐下慢慢说','今天就不聊工作','好，下次我们就约在门外，省得人敲门。'],['上回散场以后，你有后悔没说出口的话吗？','有，我怕说错','没有，安静也很好','我也会把话在心里改好多遍。下次先听你说完。'],['有人问我，怎么知道一件事值不值得做好几年。你会怎么答？','还有人愿意等','明早还想再试','我想把这句话记下来。几年后再来问你一次。']],
 [['我裁桌牌的时候写坏了三张。你发现边角长短不一样了吗？','我很喜欢手写的','下次一起裁','那给你留一张空白的，哪天搬桌子还能用。'],['不是每样东西坏了都得我修。可我总忍不住去看。','今天我帮你看','留到明天吧','谢谢。今晚终于能把手从口袋里拿出来了。']],
 [['你小时候也会给云取名字吗？','像一条船','像翻开的书','你一说，我就再也看不回原来的样子了。'],['你有没有发现，我们已经可以很久都不说话了？','就这样坐着吧','讲一件小时候的事','我以前以为每次见面都要带一个问题。今天没有。'],['有一天我们不在同一个地方了，还能接着聊吗？','给彼此寄张卡片','留一句没说完的话','那就这么说定了。下次见面不用从头讲起。']],
 [['我每到一家新店，都会先找靠门的座位。','我喜欢靠窗','我替你留门边','早说就好了，原来咱们都不用让座。'],['有时聊到一半，发现自己一直在替别人猜答案。','问问我就好','我也会这样','那我问一句，你今天是真的想出来，还是怕我一个人？'],['要是我们不再顺路，你还会来这附近吗？','会，提前告诉你','也许换我带路','好，我把你的号码单独存了。别等节日才联系。']],
 [['书读到一半，别人问我结局，我就把书藏起来。','不问，等你读完','我也带本书来','好，那我们下回各带一本，读完交换。'],['有一页我折了角。想念给你听，又怕你觉得太普通。','读吧，我在听','写在书签上吧','是写一个人下班回家，门口放着一双晒暖了的鞋。']],
 [['小时候我会数从学校走回家要踩几块地砖。','现在也数一遍','换条路试试','数到路口我就忘了。原来有人一起走会分心。'],['你发现没有？我最近已经不数地砖了。','因为有人聊天吗','因为路熟了吧','都算吧。谢谢你总愿意陪我绕路。']],
 [['教别人画小车的时候，我总忘了画车里的人。','画上自己','让听众来画','说得好，我先把笔让出来。'],['上次那张图，我把角落空出来了。','画条回家的路','添一棵树','我知道怎么讲最后一段了。就从这里开始。']],
 [['你睡着的时候，我差点把你叫醒。','谢谢你等我','下次直接叫我','好。下回你靠着键盘睡着，我给你垫本书。'],['你说起旧办公室的时候，像刚从那儿回来。','我想再讲一个人','先聊聊今天吧','我有空。回去还有一整壶热茶。']]
]
function talkOutside(j,backToWalk){
 if(visitData72()?.cast.includes(j))return talk72(j)
 const speak=(...args)=>{sequence(...args);keepScenery()}
 let l=leisure(),list=l.history.filter(x=>x.j===j),last=list.at(-1),v=l.out
 if(last?.day===dayCode())return speak([[j,'你刚才说「'+last.choice+'」。我记住了。'],[j,['去看看书摊吧，也许还有旧画册。','要不要再点一杯热的？','到栏杆边看看，风小多了。','想换首歌吗？唱机在那边。'][v]]],backToWalk,[],backToWalk)
 let stories=privateTalk[j],a=stories[list.filter(x=>!x.special).length]

 let lines=last?[[j,'上次你说「'+last.choice+'」。后来每次经过'+venueNames[last.v]+'，我都会想起来。']]:[]
 let party=lastParty(j)
 let recent=pulseState().past.findLast(m=>m.j===j)
 if(recent)lines.push([j,recent.reply])
 if(party)lines.unshift([j,'还记得我们一起'+party.kind+'吗？你说「'+party.choice+'」'])
 if(!a)a=[['要把今晚的路记在地图上吗？','你来给这道新菜起个名字吧。','如果能送一颗星星，你想送给谁？','今天最后一首曲子，想献给谁？'][v],'留给今天的我们','留给以后的我们','那我收好了。']
 let [line,one,two,reply]=a
 lines.push([j,line])
 speak(lines,backToWalk,[one,two].map(choice=>[choice,()=>{
  let note=venueNames[v]+' · '+choice
  l.history.push({day:dayCode(),j,v,choice,note,date:stamp()})
  let a=rel(j);a.talk.push(['@me',choice],[shortName(j),reply]);a.them++;a.you++;remember(j,stamp()+' · '+note)
  messagesFor(j).push([choice,reply]);save()
  speak([[-1,choice],[j,reply]],backToWalk,[],backToWalk)
 }]),backToWalk)
}
function sharedLine(j){
 let a=state.days?.leisure?.history.filter(x=>x.j===j)
 return a?.length?[j,'还记得在'+venueNames[a.at(-1).v]+'，你说「'+a.at(-1).choice+'」吗？那天能和你单独说说话，我一直很感激。']:null
}
