// Local story time only. No requests leave the browser.
const streetWire=[
 [10,'今日例汤：番茄。明日例汤取决于今天还剩多少番茄。',11,'我点的那份里有半个明天。'],
 [11,'刚才下车有人追着喊「你的画！」。是一张我不要了的车票。背面确实画了只猫。',10,'那只猫早上来店里吃过。'],
 [1,'拿标签机给标签机贴了个「标签机」。有人问是哪个型号。',0,'打印第二行。'],
 [6,'手画了一张从办公室到车站的图。跟着它走了一遍。现在我在码头。',11,'你把地图转过来。海应该在另一边。'],
 [0,'今天先把纸对折了。能写的事少了一半。',1,'他还有背面。'],
 [10,'有人把雨伞落在店里。来取的时候麻烦顺便还一下我的。',11,'什么颜色？',],
 [11,'末班车的司机今天没开收音机。我才发现他会把站名唱出来。',10,'他来点单也是这个调。'],
 [1,'那个插座是好的。墙上那个开关管的是隔壁的灯。抱歉，隔壁。',11,'能再开一下吗？'],
 [10,'从今天起，菜单上「随便」这道菜，按两个人的量做。',0,'解决了一个挺大的问题。'],
 [0,'最想知道十年前的我看到现在会问什么。',11,'大概是「我的密码还是那个吗」。'],
 [6,'从头做了个倒计时器。没有暂停。做饭时才知道暂停有多重要。',10,'你确定是计时器的问题？'],
 [11,'在自助洗衣店看到有人对着滚筒记笔记。看了一会儿，我也想知道那只袜子去哪了。',1,'橡胶圈里。别问我怎么知道的。'],
 [10,'常坐窗边的几位，桌脚修好了。不用再带书来垫了。',11,'书能拿走吗？我还剩两章。'],
 [1,'把演示录下来以后才听见，我每次说「很简单」之前都会叹气。',6,'可以把那一秒剪掉。我试过，能省出八分钟。'],
 [11,'有人在地铁扶手上系了只小纸船。开到第三站，船上多了个火柴人。',10,'第五站了。它有狗了。'],
 [0,'周日清掉了收件箱。现在还欠四个人一句「我刚看到」。',1,'三个。我在你旁边。'],
 [10,'收银台那支笔不卖。你们拿走了九支。我记得。',1,'有两支写不出来。',],
 [11,'今天海边雾很大。照片里什么也没有。还是发给妈妈了。',10,'她说什么？'],
 [6,'找到了小时候写的程序。最有用的一行注释是「晚饭好了」。',11,'至少知道为什么写到一半了。'],
 [1,'刚把借出去的转接头找回来。它现在有两个新名字。',0,'其中一个人的姓拼错了。'],
 [10,'今日打烊时间取决于窗边那桌什么时候把同一个笑话讲完。',11,'他们已经笑了三次，到底哪里好笑？'],
 [11,'公交车最后一排有个纸袋，写着「趁热」。拿起来才知道，里面是围巾。',10,'我知道是谁的了。'],
 [0,'问了三个朋友周末想干什么。三个人都说想取消周末的约。今晚突然有空了。',11,'你们约的是同一场吧。'],
 [10,'店里只剩一片蛋糕。两个人都坚持要对方吃。处理好了。我吃了。',1,'下次直接给我们两把叉子。'],
 [4,'楼下街头乐队少了鼓手。施工队接得很好。',11,'推土机进早了半拍。'],
 [5,'两家店同时写着「全街第二好吃」。有意思。',10,'我们商量过。'],
 [4,'今天坐车没戴耳机。听了四十分钟旁边那位教他爸发照片。最后收到的是我。',11,'他学会了隔空投送。'],
 [5,'用两支笔投票选出一支好写的。另一支没出墨。这样的结果算吗？',1,'拿来。那支是白板笔。'],
 [7,'刚修好一个点两下才会动的按钮。手已经习惯了。现在每次都点开再关上。',11,'我也做了两次才看完你这条。']
]
// Public replies, then a private question with two different consequences.
const threads={
 food:[/饿|吃|饭|汤|面包|夜宵|餐馆|饺|火锅|披萨|拉面|宵夜|早餐|咖啡/i,[5,4,1],11,'我也想去。你们后厨还开着吗？',10,'刚把围裙解了。行吧。几双筷子？','我在电梯里按着开门。来不来？','走，老地方','帮我捎一份','电梯刚要合上，一只手又把门挡住了。','外卖袋上多写了一句「别趴键盘上吃」。','给你留了靠窗的位子。','筷子在袋底，别又扔了。',1],
 tired:[/累|困|睡|熬夜|辛苦|烦|崩溃|加班|撑不住|失眠|压力|难过|孤单|想家|不开心|糟透|没劲/,[0,4,2],10,'你俩手机都搁远点。够不着的那种。',11,'刚放下。又拿起来看你回了什么。','你刚写的那句，我看见了。别在这儿回。','陪我走到街口吧','我想一个人待会儿','你们走了两个路口，谁也没看表。','对方把手机调成静音，替你挡下了来找人的同事。','下回走慢点。我刚想开口，你就拐弯了。','我没跟别人提。',0],
 leak:[/爆料|内幕|传言|截图|听说|辞退|罢免|裁员|开除|离职|董事会|辞职|泄露|谣言|小道消息|跑路|停服/,[4,1,5],11,'这事你在现场听见的？我这边已经有人在引用你了。',10,'先别把名字抄上去。有人跟我同名。','有记者把你这句话发给我，问能不能写进标题。你怎么想？','补一句哪些还没证实','先不解释','你把没核实的部分单独标了出来。','截图还是传开了。对方以后会先问你哪些话可以公开。','更正我看见了。电话少了好几通。','下次我得先问一句，这段话会上网吗？',-1],
 tune:[/歌|唱片|乐队|音乐|Radiohead|钢琴|耳机|跳舞/i,[4,2,1],11,'能告诉我是哪一首吗？我把耳机戴上了。',10,'店里刚放过。那个低音一响，冰箱都跟着哼。','我存了两首，一首适合坐车，一首适合坐过站。','放那首会坐过站的','不放歌，听窗外','你们听完了整面唱片。','有人在楼下练小号，吹到第五次才没跑调。','今天上车前特意定了闹钟。','小号今天没响。居然有点想听。',2],
 photo:[/合影|照片|拍照|相机|自拍|摄影/,[1,6,4],10,'那是我的手。我想把盘子接过来。',11,'你没接住吧。我看见后面那个人的表情了。','你想再拍一张吗？这次我给所有人留位置。','拉上大家去拍','只留给在场的人','大家决定再挤进一次镜头。','相册里贴了一张「不外传」的便签。','好了，这次我也不用跑了。','我把公开那份撤了，原片留着。',3],
 tinkering:[/代码|写程序|演示|bug|电脑|小车|测试|报错|模型|螺丝|椅子|机器|GPU|服务器|编程/i,[6,1,5],11,'我也试了一次，跟你说的一模一样。',10,'等等，你俩试的是同一个版本吗？','说不清。给我一张纸，我画给你看。','我来画，你找毛病','先吃饭，别带电脑','你们在纸背画了第二版。','有人把电脑锁进抽屉，走到门口又折回来确认了一遍。','第二版比我那张少一半。好看。','没带电脑。不过我有笔。',1],
 weather:[/雨|车站|车票|公交|末班|伞|天气|冷|下雪|风大|散步/,[3,5,2],10,'左边那块雨棚不漏了。右边开始漏。',11,'谢谢。怪不得所有人挤在左边。','你今天怎么回去？我手上多一把伞。','一起走到车站','把伞留给下一个人','两个人把伞换了三次手。','门边多了一把不用登记的伞。','我今天带了两把。别问。','有人把伞送回来了，还带了包纸巾。',0],
 other:[/./,[2,0,1],10,'你们认识？我怎么老在这儿看到你俩。',11,'严格来说，我只认识你的午餐菜单。','我读了两遍。最后那句，是说给谁听的？','你啊，现在方便聊吗','随手一写，别转出去','你们在窗边聊到下一班人进门。','对方撤掉了准备转发的草稿。','我回去想了一下。还是当面说得清楚。','放心，就咱俩知道。',2]
}
function pulseState(){
 let a=netState()
 return a.pulse??={time:0,next:13,posts:[],queue:[],past:[],fresh:0,used:[],round:0}
}
function correction(text,parent){
 return parent?.by===-1&&/更正|不属实|未经证实|没核实|未核实|传错|误会|别转|假的|撤回|没有证据|澄清/.test(text)&&pulseState().queue.find(x=>x.id===parent.id&&x.topic==='leak')
}
function topicLines(e){
 if(e.corrected)return [...threads.leak.slice(0,2),11,'我把更正放到第一条了。',10,'那张旧图我也撤了。','你改了？怪不得他们手里有两个版本。走，去前台一趟。','一起去说清楚','帮我贴上更正时间','前台把写着旧消息的便签撕了。','你们给两份截图都标了时间。','总算能把电话挂了。','下回记得把时间也截进去。',-1]
 return threads[e.topic]
}
function tagPost(p,parent){
 let a=pulseState(),topic=Object.keys(threads).find(k=>threads[k][0].test(p.text))||'other'
 let old=correction(p.text,parent)
 if(old){
  if(!old.corrected){
   old.corrected=true
   let r=rel(old.j),record=a.past.find(t=>t.id===old.id)
   if(record?.i){
    record.i=0;record.reply='后来那条我也看见了。谢谢你又跑回来一趟。';record.note='你后来在原帖下补了更正。'
    if(a.past.findLast(t=>t.j===old.j&&t.topic==='leak')===record){r.discreet=false;r.them++}
    remember(old.j,stamp()+' · '+record.note)
   }
   messagesFor(old.j).push([p.text,'看到了。我去找第一个转发的人，你把这条留着。'])
   if(visit66?.post===old)stopVisitor()
  }
  return
 }
 if(threads.leak[0].test(p.text))topic='leak'
 if(parent&&['board','terms','letter'].includes(parent.id)&&topic==='other')topic='leak'
 let cast=company().map(c=>c.j),tag=cast.find(j=>p.text.toLowerCase().includes('@'+netAuthor(j)[1].toLowerCase())||p.text.toLowerCase().includes(shortName(j).toLowerCase()))
 topic=p.voices?.topic??topic
 let j=p.voices?.j??tag??threads[topic][1].find(i=>cast.includes(i))??cast[0]
 if(j==null)return
 let earlier=a.queue.filter(x=>x.topic===topic&&x.j===j&&!x.done).at(-1)
 a.queue.push({id:p.id,topic,j,onlineOnly:!!earlier||!!p.voices?.base,stage:0,due:a.time+6})
}
function netBump(){
 let a=pulseState();a.fresh++
 let b=$('newWire')
 if(b){b.hidden=false;b.textContent='↑ '+a.fresh+' 条新动态或回应'}
 if(mode==='play'&&$('hud')){let el=[...hud.querySelectorAll('button')].find(b=>b.textContent.startsWith('手机'));if(el)el.textContent='手机 ●'}
 save()
}
function postVoice(e){
 if(e.fromRoom)return '收到你的私信了。现在方便坐一会儿吗？'
 if(e.recall)return doorstep(e)
 if(e.corrected)return topicLines(e)[6]
 let thread=netState().mine.find(p=>p.id===e.id)?.voices
 if(thread?.voice)return thread.voice
 let name=['我把明早头一件事划了。你要是也有空，咱俩出去晃一圈。','你先别关电脑。算了，关吧。我刚才已经把自己的也关了。','你想让我坐这儿，还是想让我走开？都行。','我带了两杯热水。太烫，得站一会儿。','耳机给你。别点下一首，下一首是闹钟。','我刚想说我也累。你肯定不缺一个人跟你比这个。','下楼吗？我知道一条近路。好吧，我知道一条路。','我把午休提醒推迟了一刻钟。你可以再坐会儿。']
 if(e.topic==='tired')return name[e.j]
 if(e.topic==='food')return ['两个人。十分钟。你挑店，我去把人拦在电梯外面。','外套穿上。我跟店里说了三遍别关火。','你说饿。是现在就饿，还是等我系完鞋带也行？','上次我先点，点多了。你这回得来。','能走了吗？我把书翻到吃晚饭那一页了。','先确认一下。你说的「随便」，包括那家汤店吗？','我画了张去餐馆的图。你最好也带上手机。','午饭？我已经把电脑合上了。'][e.j]
 if(e.topic==='tune'&&e.j===4)return '我会把 Radiohead 那首放在最后。提前说好，别指望听完心情变好。'
 if(e.topic==='tinkering'&&e.j===6)return '把我刚才发的都删掉吧。从一张白纸开始。你画第一笔？'
 return threads[e.topic][6]
}
// People nearby see the object, never a private conversation.
function streetEcho(action){
 let a=pulseState(),{k,food}=action,id='seen-'+k+(food||'')
 if(a.used.includes(id))return
 let scene={
  meal:{
   '番茄汤':[10,'今天最后一碗番茄汤送出去了。厨房里有人鼓掌。',11,'我隔着玻璃看见了。刚刚还以为有人求婚。'],
   '烤面包':[10,'刚才那份烤面包是新烤箱的第一单。客人吃完了。总算敢把旧的扔了。',11,'别扔！我去拿！'],
   '咖喱饭':[10,'刚送出去一盘咖喱。隔壁桌四个人同时把菜单翻回去了。',11,'我们这桌也改。四份。']
  }[food],
  bread:[11,'等车的时候有人拎着热面包从旁边走过。我现在从队头排到了面包店门口。',10,'再往前走两家。那家没开。'],
  fly:[11,'刚刚天上掉下来一架纸飞机，停在我摊开的书里。',10,'给它折个返程的。'],
  bell:[11,'有人拨了一下街角的风铃。旁边那只狗把牵引绳叼起来了。',10,'那是我们家的。平时这个点我带它下班。'],
  bench:[11,'车站长椅坐满了。有个小孩过来问我们等几路。没人答得上来。',10,'我知道那张椅子。坐那儿能看到海。'],
  cake:[10,'蛋糕切开了。现在可以说了。字写反了是因为客人说要对着镜子拍照。',11,'完了。我刚刚又把照片翻了一遍。'],
  music:[11,'楼上换了首歌。隔壁那位拖地的先生开始转圈了。',10,'麻烦告诉他前门还有一半。'],
  soup:[10,'有位客人刚喝了一勺汤，抬头看了看厨房。我们三个同时开始尝。',11,'所以呢？',],
  camera:[11,'刚才有人倒数三二一。我在窗外，很配合地笑了。',10,'你后面那辆车还闪了两下灯。']
 }[k]
 if(!scene)return
 a.used.push(id);a.queue.push({id,scene,due:a.time+5})
}
function ambientPost(a,id,[by,text,j,msg]){
 a.posts.push({id,day:netDay(),date:stamp(),by,text,comments:[],serial:++netState().serial})
 a.queue.push({id,ambient:true,j,msg,due:a.time+10})
 netBump()
}
function deliverPulse(dt){
 if(!state.days||!flag('power')||ruins()||pageKey()==='boot'||!(mode==='play'||['stroll','timeline'].includes(openPage)))return
 let a=pulseState();a.time+=dt
 if(a.time>=a.next){
  a.next=a.time+24+(a.round++%4)*6
  let i=streetWire.findIndex(([by,,j],i)=>!a.used.includes(i)&&(j>=8||present(j))&&(by>=8||present(by))&&(by!==5||inPast('letter')))
  if(i>=0){
   a.used.push(i)
   ambientPost(a,'street'+i,streetWire[i])
  }
 }
 if(a.check>a.time)return
 a.check=a.time+.35
 let e=a.queue.find(e=>!e.done&&e.stage!==3&&e.due<=a.time)
 if(!e)return
 if(e.scene){e.done=true;if(Array.isArray(e.scene))ambientPost(a,e.id,e.scene);return}
 let net=netState(),p=(e.ambient?a.posts:net.mine).find(p=>p.id===e.id)
 if(!p){e.done=true;return}
 if(e.ambient){p.comments.push([e.j,e.msg]);e.done=true;netBump();return}
 let info=topicLines(e)
 if(e.stage<2&&p.voices){tableReply(e,p);netBump();return}
 if(e.stage<2){
  let who=info[2+e.stage*2],line=info[3+e.stage*2]
  if(p.comments.at(-1)?.[0]===who)who=who===10?11:10
  p.comments.push([who,line]);net.notes.push([p.id,who,'回复了你：'+line]);e.stage++;e.due=a.time+8
 }else{
  if(e.onlineOnly||!present(e.j)){e.done=true;return}
  e.stage=3;e.due=a.time
  messagesFor(e.j).push(['关于「'+p.text.slice(0,42)+'」',postVoice(e)])
  foley('message')
 }
 netBump()
}
function offlinePost(skip){
 return pulseState().queue.find(x=>x.id!==skip&&x.stage===3&&!x.done&&present(x.j))
}
function postMeeting(e){
 if(e?.fromRoom)return asideMeeting(e)
 if(e?.recall)return meetAgain(e)
 if(!e||e.done||!present(e.j))return play()
 let j=e.j,p=netState().mine.find(x=>x.id===e.id),info=topicLines(e)
 if(p.voices?.voice&&e.topic!=='food'&&!e.corrected)info=[...info.slice(0,7),'找个安静的地方慢慢聊','你先说，我听着','你们并排站在窗前。','你把旁边的椅子拉了过来。','我以为就我一个人会这么想。','好。这回别让我说到一半就跑。',2]
 function say(lines,choices=[],done=play){
  sequence(lines,done,choices,play)
  mountStage({cast:[j],place:awake()?'办公室':'办公室',key:'aftertweet'})
 }
 function choose(i){
  if(e.done)return
  e.done=true
  let a=pulseState(),r=rel(j),today=dayCode(),negative=i&&e.topic==='leak'&&!e.corrected
  let prior=a.past.some(t=>t.j===j&&t.topic===e.topic&&t.day===today)
  if(!prior){r.them+=negative?-1:1;r.you++;if(!negative)r.help++}
  let choice=info[7+i],note=info[9+i],reply=info[11+i]
  let record={j,day:today,date:stamp(),topic:e.topic,choice,note,reply,id:e.id,i:e.corrected?0:i}
  a.past.push(record);remember(j,stamp()+' · '+note)
  r.talk.push(['@me',choice],[shortName(j),reply]);messagesFor(j).push([choice,reply])
  if(e.topic==='leak'&&!e.corrected&&!i){weighIn({text:'更正'},p)}
  if(e.topic==='leak'&&!e.corrected&&!i)p.comments.push([-1,'更正：我只说了自己看到的那部分。没核实的请先别转。'])
  if(e.topic==='leak')r.discreet=!!negative
  if(e.topic==='tired')r.quietDay=i?today:null
  save();foley('step')
  let v=info[13]
  if(e.topic==='tinkering'&&!p.voices?.voice)v=i?1:-1
  let leave=()=>{if(v>=0&&(!i||e.topic==='tinkering')&&outingsAllowed()){leaveOffice(v,[j]);if(e.topic==='photo')outsideView.headTo(0)}else play()}
  say([[-1,choice],[null,note],[j,reply]],[],leave)
 }
 let intro=p.voices?[[null,'「'+p.text.slice(0,42)+'」　·　'+shortName(p.voices.b)+' 在评论里回了句「'+p.comments.find(c=>c[0]===p.voices.b)?.[1]+'」'],[j,p.voices.angry&&!e.corrected?'我刚才那句有点冲。等会儿我自己去找'+shortName(p.voices.b)+'。':'我就知道那家伙也在刷手机。']]:[]
 say([...intro,[j,postVoice(e)]],[[info[7],()=>choose(0)],[info[8],()=>choose(1)]])
}
function pulseInbox(j){
 let e=offlinePost()
 if(!e||j!=null&&e.j!==j)return ''
 return '<div class="signal"><b>'+shortName(e.j)+' · 关于你的推文</b><p>'+safe(postVoice(e))+'</p>'+btn('当面聊聊',()=>postMeeting(e))+btn('看看评论',()=>timelineUI('post',e.id,()=>mobile('chat',e.j)))+'</div>'
}
