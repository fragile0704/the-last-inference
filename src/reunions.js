// Personal invitations run on story dates. A visiting friend never joins the office roster.
const oldFriends72=()=>state.days.oldFriends??={offers:[],visits:[]}
const visit72=()=>state.days?.leisure?.out!=null?state.days.leisure.meet72:null
function close72(j){
 let a=rel(j)
 return closeness(j)>0||closeness(j)===0&&(a.them>=2||a.you>=2||leisure().history.some(x=>x.j===j)||hist().photos.some(p=>p[4]?.visits?.some(x=>x.j===j&&x.shared)))
}
const canMeet72=j=>away71(j)&&close72(j)&&!tenseWeek()&&outingsAllowed()
function oldParty72(){
 return albumYear70(stamp())>=2023&&!!played('lastmeal')&&canMeet72(3)&&!oldFriends72().visits.some(x=>x.group)
}
function activeOffers72(){
 return oldFriends72().offers.filter(o=>!o.closed&&canMeet72(o.j)&&(!o.group||oldParty72())&&(o.group||o.day===netDay()))
}
function inviteClock72(a,day){
 if(awake()||tenseWeek()||leisure().out!=null)return
 if(a.offerDay72!==day){a.offerDay72=day;a.offerAt72=a.time+8}
 if(a.time<a.offerAt72)return
 a.offerAt72=a.time+45
 let h=oldFriends72(),o
 let recent=j=>h.visits.some(x=>x.day===day&&x.cast.includes(j))
 if(oldParty72()&&!h.offers.some(x=>x.group)&&!recent(3)){
  o={j:3,v:3,group:true,text:'John 找到了当年聚会那间屋子。房东问几位，我报了两遍，差了一个人。忘了算我自己。你来救个场？'}
 }else{
  let plan=({
   letter:[3,1,'老板说今天的汤多盛了一碗。你现在出来，还赶得上热的。'],
   '2021.09':[3,0,'今天没开车。陪我走到车站？我保证这次自己带伞。'],
   after:[3,0,'刚下楼，看见面包店还亮着。我去买两个。你到街口打我电话。'],
   returnSam:[3,1,'我订了一桌。就咱俩，手机可以关机。你要来我就把靠窗那个座抢下来。'],
   revisit:[6,0,'旧书摊还在！我翻出一本自己卖掉的书。来看看我当年在上面乱画了什么？'],
   '2024.06 · 月初':[2,0,'我正从你那条街经过。走到下一个路口，大概要十二分钟。你下楼的话，我走慢点。'],
   album:[2,1,'我算错了，离下一趟车还有四十分钟。面馆两个人吃饭够不够？']
  })[day]
  if(!plan)return
  let [j,v,text]=plan
  if(!canMeet72(j)||recent(j)||h.offers.some(x=>x.day===day))return
  o={j,v,text}
 }
 o.day=day;o.date=stamp();h.offers.push(o);whisperRoom(o.j,o.text)
 messagesFor(o.j).at(-1)[0]=stamp()+' · '+(o.group?'老同事聚会':'约你见面')
 save()
}
function cards72(peer=null,backTo=()=>mobile()){
 if(!state.days||awake()||ruins()||leisure().out!=null)return ''
 return activeOffers72().filter(o=>peer==null||peer===o.j).map(o=>'<section class="letter72"><small>'+shortName(o.j)+'　/　'+(o.group?'老同事聚会 · 时间你定':o.date+' · 今天有空吗')+'</small><p>'+safe(o.text)+'</p>'+btn(o.group?'去老同事聚会':o.v===1?'赴约吃饭':'赴约散步',()=>begin72(o.j,o.v,!!o.group,o),'active')+btn('这次不去',()=>{o.closed=true;messagesFor(o.j).push(['今天走不开。',o.group?'行，哪天你定，我来喊人。':'改天。回去路上小心。']);save();backTo()} )+'</section>').join('')
}
function meetMenu72(j,again){
 if(!canMeet72(j)||leisure().out!=null)return ''
 return btn('约 '+shortName(j)+' 见面',()=>block('约 '+shortName(j)+' 见面',()=>{
  let msg=j===3?'十二点半行吗？我正好要去老地方取件衣服。':j===2?'我在外面。你把地址发给我。':'给我十分钟。找把伞，顺便找一下钥匙。'
  return '<p>'+msg+'</p>'+['一起散步','去吃饭','去天台坐坐'].map((name,v)=>btn(name,()=>begin72(j,v))).join('')+(j===3&&oldParty72()?btn('把老同事叫齐',()=>begin72(3,3,true)):'')
 },again,'phone'),'active')
}
function oldLinks72(){
 if(!state.days||awake()||leisure().out!=null)return ''
 let list=former71().filter(canMeet72)
 return cards72(null,()=>outings())+(list.length?'<h3>老朋友</h3>'+list.map(j=>meetMenu72(j,()=>outings())).join(''):'')
}
function begin72(j,v,group=false,offer=null,pic=null){
 if(!canMeet72(j)||group&&!oldParty72())return
 let l=leisure(),h=oldFriends72(),cast=group?[3,5,2,1,4,6,0].filter(i=>present(i)||canMeet72(i)):[j]
 let m={date:stamp(),day:netDay(),cast,v,group,j,offered:!!offer,turns:[],stops:{},photo:pic?.[4].id}
 for(let o of h.offers)if(o===offer||o.j===j&&(o.group?group:o.day===netDay()))o.closed=true
 h.visits.push(m);l.meet72=h.visits.length-1;l.out=v;l.story=false;l.party=cast;l.sent=dayCode()
 lounge().private[j]=0
 messagesFor(j).push([group?'今晚聚齐。':offer?'我这就过去。':'去'+venueNames[v]+'？',group?'我到门口接人。':j===3?'到了。我穿深蓝的。':j===2?'过马路的时候抬个头，我在对街。':'我在招手。算了，你看见那个举着书的了吗？'])
 if(pic)setupSpot72(pic,v)
 save();walkAround()
}
function visitData72(){
 let i=visit72()
 return i==null?null:oldFriends72().visits[i]
}
function goodbye72(){
 let m=visitData72()
 if(!m||m.left)return
 m.left=true
 let end=m.group?'刚把椅子数了一遍，一把没少。John 说下次让你保管钥匙。':m.j===3?(m.stops.meal?'刚才结账时老板塞给我一张午餐卡。剩八次。你帮我消掉一半？':'到家了。今天那段路，我本来以为早就不顺路了。'):m.j===2?'车来了。我上去以后还看得见你。':'我刚在车上把今天那段画出来了。你比我画得好认。'
 if(m.pair)end='两张都收到了。我把它们放在同一个文件夹里了。'
 messagesFor(m.j).push([stamp()+' · 散场',end,m.pair]);lounge().private[m.j]=(lounge().private[m.j]||0)+1
 remember(m.j,m.date+' · '+(m.group?'回到当年的聚会厅':'在'+venueNames[m.v]+'重逢'))
}
function plan72(s){
 let m=visitData72()
 if(!m)return
 if(m.photo)return {special:true,title:'回到照片里的位置',detail:'按「找回机位」走过去。可以把旧照叠在取景框上，再请人站回来。'}
 let n=[3,0,3,4][s.v]
 if(!m.stops[corners[s.v][n][3]])return {special:true,n,title:['去车站等一班车','老位子还空着','坐到长椅上','切开重逢的蛋糕'][s.v],detail:['街角的站牌换了。走过去歇歇脚。','去窗边坐下，划动点菜，听听最近的事。','去长椅边坐会儿，看看换了招牌的街。','人到得差不多了。蛋糕还放在以前那张桌上。'][s.v]}
 return {special:true,title:'今晚不用赶时间',detail:'点同伴叙旧，或从相册挑一张旧照，再拍一次。'}
}
function heard72(m,j){
 let old=oldFriends72().visits.slice(0,visit72()).findLast(x=>x.cast.includes(j)&&x.turns.length)
 let party=lastParty(j),posted=hist().photos.map(p=>p[4]?.visits?.findLast(x=>x.j===j&&x.shared)).find(Boolean)
 if(old){let t=old.turns.findLast(x=>x.j===j);if(t)return '上回你说「'+t.choice+'」。'+t.later}
 if(posted)return '「'+posted.shared+'」——你念那段的时候，我还低头装着在看照片。'
 if(j===3&&played('lastmeal'))return played('lastmeal').meal?'你上回点的是'+(played('lastmeal').food||'午饭')+'。我嘴上说赶时间，吃完又续了两杯水。':'那回在门口我走了几步又冲你挥手。其实是想喊你回来吃饭。'
 if(j===2&&played('farewell')?.detail?.letter)return '卡片上那句「'+played('farewell').detail.letter+'」，你写得太靠边了。我买了个大一号的框。'
 if(j===1&&played('seat'))return '当年给你写工牌的笔还在。今天签到的时候拿出来，一划，居然还有墨。'
 if(j===4&&played('mon'))return '那年十一月我一听手机响就犯怵。今晚连铃声都跟那会儿一样。'
 if(j===6&&played('route'))return '那次小车，你选了「'+played('route').value+'」。我还拿那张图给人讲课呢。'
 if(party)return '咱俩上回在聚会里一起'+party.kind+'，你说「'+party.choice+'」。'
 return j===2?'我在门外站了一会儿。你们换了门铃。':'你来的时候我就看见你了。刚才没敢认。'
}
const catchup72={
 0:[['我在门口被人拦了一下。','你没带请柬？','她让我写名牌。我写了 Sam。她问，哪一个 Sam？','我给你写个姓','今晚就叫一号','你写。我的字你知道，写完她还得问一遍。','好。二号在哪儿？我去认认人。','那张名牌我贴在车里了。']],
 1:[['你看门框右上角。','有块胶？','我当年用来固定灯线的。那时候我说，凑合一晚上。','让它再撑一晚','我去搬椅子','不行，我手都痒了。','你扶着点。等会儿，别让 John 拍。','那块胶最后还是没撕下来。']],
 4:[['我进来之前把手机调了静音。','这么稀奇？','十分钟了，口袋已经震了六次。每次掏出来，屏幕都是黑的。','我替你拿会儿','放包里，去跳舞','拿好了。要是你也觉得它在震，咱俩就回家睡觉。','行。跳得难看你也得跟着。','那天回去，我在包里找了半天手机。']],
 5:[['猜猜我刚才数到几了。','盘子？','从门口走到咱俩以前坐的地方。十七块地砖。以前是十八块。','你是不是长高了','墙挪了吧','……好。我从头数，你别逗我。','我问过了。真挪了，厨房多装了个冰柜。','我又数了一回，确实少一块。']],
 3:[
 ['刚换地方那阵，我每天十二点绕一大圈来这儿。','特地来吃饭？','头两回是。第三回老板说，今天你那帮人没来。我才发现我在等谁。','下回直接打给我','老板倒比你坦白','那你接。上次响了一声我就挂了。','对。他还给我算了七次绕路的停车费。','后来我真拨了一回。那时候你在开会。'],
 ['我搬走的那个纸箱，刚拆完。','你放了这么久？','我一直拿它垫打印机。机器一坏，底下掉出一张公交票。','车票给我瞧瞧','所以机器修好了吗','字褪得只剩一个站名了。过来，迎着光看。','现在垫了两本书。这个办法你别告诉 Greg。','票我夹钱包里了。昨天差点拿它付钱。'],
 ['最近有人问我，跟老同事见面会聊什么。','你怎么答的？','说我们大概会吵起来。结果呢，坐了半天，都在研究这条街哪儿能停车。','你想吵什么','我今天走来的','我本来列了三条。见了你，觉得都能发邮件。','早说啊。我兜里还揣着一把硬币。','那三条邮件我一封都没发。']
 ],
 2:[
 ['我换了条路跑步。以前跑到路口就往这儿拐。','新路好跑吗？','不好。得上坡。不过有一段能听见楼里的人练琴。三个月了，还是那四小节。','你给他接下去吧','哪四小节？','我试了。隔着窗哼了两句，他把窗关了。','我敲给你听。等一下，你别跟着数，第三拍要迟一点。','后来我再跑过去，他终于弹到下一页了。'],
 ['最近我有张空桌子。整整两天。','第三天呢？','拿书往上一放，手就往旁边递。以前总有人接过去翻两页。','递过来','书名还记得吗','你还是从最后一页看起。这个习惯真糟。','忘了。我记住的是你拿拇指夹着页码，怕我找不到。','那本书现在又搁桌上了。'],
 ['你有没有试过，把老照片里的自己认成别人？','哪一张？','有一张我背对镜头。看了好久，认出衣服是我的。','你那天在看谁','我认得你的背影','在看你。你说快门坏了，结果已经拍上了。','那下回你站远一点，我们试试。','我找到了。你猜对了。']
 ],
 6:[
 ['我最近录课，开头说了三遍「很简单」。','然后呢？','剪掉了。学生留言说，他卡在那三个字后面整整两个晚上。','给他看看你卡住的地方','讲给我听听','我把翻车那段传了。播放量最高，气人。','行。借我张餐巾纸。哎，等等，笔又没墨了。','后来我留了一整段出错的录像。'],
 ['我把以前那辆小车画到新课的角落里了。','有人认出来吗？','有人问，车里怎么一直没人。我愣了好久。','画上我们俩','这回让它靠边停','你开。我在旁边负责把路线说反。','对，先下车买个面包。','后来真有学生给它加了个停车场。']
 ]
}
function talk72(j){
 let m=visitData72(),s=outsideView.s,turns=m.turns.filter(x=>x.j===j)
 if(!catchup72[j])return album71(walkAround,{},j)
 let count=oldFriends72().visits.flatMap(x=>x.turns).filter(x=>x.j===j).length
 let [a,b,c,x,y,r,u,later]=catchup72[j][count%catchup72[j].length]
 let first=turns.length?[]:[[j,heard72(m,j)]]
 if(!turns.length&&m.stops.meal)first.push([j,'你点的'+m.stops.meal+'到了。小心，盘子烫。'])
 if(!turns.length&&m.group&&m.cast.includes(2)&&j===3)first.push([2,teamTie(2,3)<0?'我坐这边。Dario，你的杯子我放左手边了。':'你那杯没加冰。拿去，别又喝我的。'],[3,'……你还记得啊。'])
 function chat(lines,choices=[]){sequence(lines,walkAround,choices,walkAround);keepScenery()}
 function pick(choice,response){
  let alternate=({3:['老板现在一看我就把价目表翻到停车那页。','打印机终于修好了，Greg 说书倒是压得挺平。','那把硬币到底没用上。'],2:['我给你敲的那段，第三拍好像还是快了。','我把书翻了个遍，找到一张你夹进去的纸条。','那件外套我还穿着。'],6:['那天借来的笔没墨，你看，我今天带了三支。','小车停稳了。我把店也画进去了。']})[j]
  if(choice===y&&alternate)later=alternate[count%alternate.length]
  let entry={j,choice,response,later};m.turns.push(entry)
  leisure().history.push({day:dayCode(),date:stamp(),j,v:s.v,choice,note:'重逢 · '+choice+'　'+response,special:true})
  if(!turns.length){rel(j).them++;remember(j,stamp()+' · '+response)}
  save();chat([[-1,choice],[j,response]])
 }
 let opts=[[x,()=>pick(x,r)],[y,()=>pick(y,u)]]
 if(hist().photos.length)opts.push(['翻出老照片',()=>album71(walkAround,{},j)])
 chat([...first,[j,a],[-1,b],[j,c]],opts)
}
function round72(m){
 let j=m.j,friend=m.cast.includes(2)?2:5
 let old=played('party')?.photo
 sequence([[5,'哎，谁订的桌？上面写着「原班人马」。'],[j,'我写的是「原来那间」。电话里有点吵。'],[friend===2?2:1,old?'书还垫在相机底下。谁把它放回去的？':'有一年灯倒了。今晚谁负责扶着？'],[1,'我带了胶带。你们笑什么，我真带了。'],[5,'等一下。现在拍，还是等吃完？']],walkAround,[['先拍，人齐',()=>{m.toast='先拍';save();walkAround();finder70(outsideView.s,walkAround,null,true)}],['先切一块给寿星',()=>{m.toast='蛋糕';save();sequence([[j,'今天谁过生日？'],[5,'这家店。你看门口那张开业照。'],[j,'行，算我输。盘子给我。']],walkAround,[],walkAround);keepScenery()}]],walkAround);keepScenery()
}
function controls72(s){
 let m=visitData72(),box=document.createElement('div')
 box.className='meet72'
 box.innerHTML=(m.group?btn('招呼大家围过来',()=>round72(m)):'')+btn('和 '+shortName(m.j)+' 叙旧',()=>talk72(m.j))+(hist().photos.length?btn('带旧照重拍',()=>pick72(walkAround)):'')
 layer.querySelector('.walkFoot').prepend(box)
 $('banter').textContent=m.group?'点人走过去聊，也可以把大伙儿叫到一块。':shortName(m.j)+' 在这儿。一起走走，点对方聊聊近况。'
 if(m.photo)station72(s,m)
}
function afterStop72(s,a){
 let m=visitData72()
 if(!m)return
 m.stops[a.k]=a.food||true
 if(!m.turns.length&&!m.toast&&['bench','meal','cake'].includes(a.k))s.talkAt72=s.clock+1.4
}
function floorTalk72(j,b){
 if(typeof j!=='number'||typeof b!=='number')return null
 if(teamTie(j,b)<0)return ['以前坐一块儿，隔三分钟准吵一次。','你倒是一直记得给我留过道边的座。','坐下来慢慢说','我去拿两杯喝的','行，先把那把椅子拉近点。','他的别加冰。']
 if([j,b].includes(3))return ['咱们那家店，老板还肯给咱们赊账吗？','他把旧账本翻出来了。还欠一碗汤。','算我头上','查查谁点的','你那回根本没喝，凭什么你付？','他写的名字叫「那个总迟到的」。范围有点大。']
 if([j,b].includes(6))return ['我硬盘里有段录音，开头一分钟全是掌声。','你忘关麦了。后面四十分钟全是洗碗声。','放给大家听','今晚再录一段','先把音量调低，第三个盘子摔了。','行。麦克风开着呢，别集体装哑巴。']
 return ['这间屋以前有这么小？','以前那面墙是镜子。你还跟镜子里的自己打过招呼。','我也干过','留张照片作证','原来是你先挥的手！','等一下，往左站。镜框还在。']
}
