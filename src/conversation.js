// Offline dialogue: the byline and actual audience are fixed when a post is written.
// Each row runs from Sam through Tibo. A second speaker reads the public exchange.
const firstRead={
 food:['七点。谁先说随便谁订桌。','给我四分钟。烤箱上那个 4 是分钟吧？','如果你只想吃一口，为什么要看整本菜单？','我刚点了两份。对，我本来打算一个人吃。','楼下那家。靠里面坐，音箱坏了一边。','你说饿的意思是，现在，还是等我也点完再说你只喝水？','面包，黄油，平底锅。今天从最简单的版本开始。','午休提醒先关了。本人现在亲自来催。'],
 tired:['我删了一个会。谁都没问删的是哪个。','还在亮的那块屏是我的。你别陪它。','睡着以前那几分钟，你会想白天没想完的事吗？','别回消息。坏了，这条也会震。','有副耳机没接线。戴上以后，世界安静多了。','我也是。打了个哈欠，隔壁跟了三个。','决定今晚什么都不干。刚查了半小时怎么做到。','帮你把状态改成月亮了。你自己别又改回去。'],
 photo:['发第二张。第一张我在看第一张拍得怎么样。','三脚架左腿短一点。等我垫本书。','照片里有个空位。拍照的人打算坐哪儿？','给我看一眼原图好吗？最边上有人被切掉了。','窗子里有倒影。拍照的人也在里面。','连拍了十一张。眨眼的那几个能不能商量一下？','可以拼出一张所有人都睁眼的。代价是我有三只手。','相册认出两张脸。一张是墙上的钟。'],
 tune:['发链接。等我进电梯就听。','刚修好左声道。原来这首里还有把吉他。','停下来以后，下一小节还在脑子里响。你听见哪一句？','我能点一首短的吗？到站了。','把前奏留着。歌手开口前那口气我等了半天。','听了四遍，还是不知道该在哪儿拍手。','把速度调成一半，终于跟上鼓了。','开会静音那个键管不到音箱。刚知道。'],
 weather:['我有车。门口。还能坐两个。','门口那排伞我都试过了。挑第三把。','站台上大家突然往同一边挪了一步。','我走有屋檐那边。多两个路口，少换一双袜子。','窗外全是红尾灯。今天走着回去可能快一点。','我赌下一班先到的是对面的车。','我有条近路。先说好，没走过。','公交软件刚跟我道歉了。'],
 tinkering:['有能点的吗？发我。我保证先不问什么时候能用。','把出错前最后一下再按一次。我录屏开着。','如果它明天突然好了，你怎么知道是哪一步起了作用？','先把昨天那份留着。真的，先别覆盖。','想看第一次用的人卡在哪儿。给我两分钟，别提示。','我试十遍。刚才那遍算热身。','开个空文件吧。先让它只做一件事。','关掉再开一下。等下，先让我存个档。'],
 leak:['这句话谁亲口说过？我打给他。','别转那张图。右边还有半行，裁掉了。','你写的是一个问题。传到我这里，问号已经没了。','我接到两个电话。两边都说是对方先讲的。','先别发人名。他家里人也刷得到。','我往前翻了六次，六个人都写着「朋友说」。','我把两张图叠了一下。时间那一行对不上。','群里有人把这条当通知了。'],
 other:['给我留五分钟。刚才那句我想当面问。','我开着输入框从工位走到门口了。你在哪儿？','你发出去之前，删掉的那半句是什么？','我刚按了喜欢，又觉得不妥。两条提醒都收到了吗？','这句我念出声了。听起来跟在屏幕上读到的不一样。','你们都看懂了吗？我先不举手。','我给这句画了张图。画到一半发现主语搞错了。','工位隔了半米。我们居然还在这儿打字。']
}
const banter={
 food:['我把人数报给店里了。你别再往群里喊人。','迟了。老板问我们这次带不带自己的椅子。'],
 tired:['你自己头像也还亮着。','……能不能当没看见？我已经躺下了。'],
 tune:['上回你说只放一首。下一首响的时候天都亮了。','那是同一首的现场版。'],
 photo:['上次就是你说拍好了。结果相册里只有一段你往回跑的视频。','九秒。中间有两秒大家笑得特别好。'],
 weather:['你还记得上回带路，最后走到了哪儿吗？','记得。那家轮胎店的狗也还认得我。'],
 tinkering:['等等，你上次也说马上就好。后来我回了趟老家。','你回来那天就好了啊。'],
 leak:['先别在这里问了。你每回一句，下面就有人截一张。','可我不回，他们就说我默认了。你教我怎么办？'],
 other:['在一层楼里打什么哑谜，转过身来。','我转了。你倒是从显示器后头出来啊。']
}
const oldJokes={
 seat:[1,5,'你要给人留座，先看看椅子下面。','那颗螺丝还在糖包里。我写了「极硬」。','我有小票。零美元那件配菜，终身保修。'],
 route:[6,5,'你带路？我先问一句，今天能翻墙吗？','那堵墙现在地图上可以打分了。','今天叫车。我量过后备箱了，气球也塞得下。'],
 party:[2,0,'上回聚会那个节目，能不能再来一遍？','鸭子今天请假。它去学游泳了。','六点半。你迟到一分钟我就得换动作。'],
 lp:[4,1,'你把票收好，这回别给我两张去程。','这次我把回程画在手背上了。','我听得见隧道里少的那一拍。你呢？'],
 seatmate:[3,2,'我订桌的时候，他又问多的那张椅子留给谁。','帮我给那个面包人也留个位置。','别收那双筷子。我走得慢。']
}
function threadBook(){
 return netState().table??={pairs:{},memories:[]}
}
const pairOf=(x,y)=>[x,y].sort().join('/')
function closeness(j){
 let r=rel(j)
 return r.space||r.discreet||r.miss>r.help+1?-1:r.them>=3||r.help>=2||r.kept.length?1:0
}
function teamTie(x,y){
 let k=pairOf(x,y),n=threadBook().pairs[k]||0
 return n<0?n:n+(reunion().pairs[k]||0)
}
const tenseWeek=()=>['fri','sat','sun','mon','tue'].includes(pageKey())
function threadPlan(p,parent){
 let cast=company().map(c=>c.j),text=p.text,lower=text.toLowerCase()
 if(cast.length<2||correction(text,parent)||/火星|火箭|SpaceX/i.test(text)||parent?.by===8)return
 let base=parent?.voices,tag=cast.find(j=>lower.includes('@'+netAuthor(j)[1].toLowerCase())||lower.includes(shortName(j).toLowerCase()))
 let subject=text.replace(/@[a-z0-9_]+/ig,'').trim()
 let topic=threads.leak[0].test(subject)?'leak':Object.keys(threads).find(k=>threads[k][0].test(subject))||'other'
 if(topic==='other')topic=base?.topic||(['board','terms','letter'].includes(parent?.id)?'leak':'other')
 let z=subplot(),book=threadBook(),prior=netState().mine.findLast(q=>q.voices&&q.text===text)
 let old=({food:z.seatmate?'seatmate':'seat',photo:'party',tune:'lp',weather:'route'})[topic]
 let joke=z[old]&&oldJokes[old]
 let j=tag??(cast.includes(parent?.by)?parent.by:undefined)??(base&&cast.includes(base.b)?base.b:undefined)??(joke&&cast.includes(joke[0])?joke[0]:undefined)??threads[topic][1].find(n=>cast.includes(n))??cast[0]
 let options=cast.filter(n=>n!==j)
 function score(n){
  return (n===base?.j||n===base?.b?15:0)+(joke&&joke[1]===n?6:0)+Math.min(4,Math.abs(teamTie(j,n)))*3+(n===prior?.voices.b?-3:0)+(n===({0:1,1:5,2:0,3:2,4:5,5:1,6:5})[j]?2:0)+(tenseWeek()&&[2,4,5].includes(n)?1:0)
 }
 let b=options.sort((x,y)=>score(y)-score(x))[0],key=pairOf(j,b)
 let tie=teamTie(j,b),close=closeness(j),party=reunion().log.findLast(m=>m.pair===key)
 let crisis=tenseWeek(),act=readBetween(subject,j,b,close),rift=afterRift(j,b)
 let angry=topic==='leak'||tie<0||close<0||crisis&&['fri','mon','tue'].includes(pageKey())
 let voice
 let first=firstRead[topic][j],pair=banter[topic],source='daily'
 let desk=Object.values(state.days.desk||{}).findLast(m=>m.pair===key)
 if(desk&&topic==='tinkering'){
  first=desk.owner===j?'上回「'+desk.title+'」你交给我了。今天我想听听另一种办法。':'「'+desk.title+'」那次我没说完。趁现在还有人在，能试一下我那份吗？'
  pair=desk.owner===j?['我以为你早把我那份扔了。','没扔。压在键盘底下，都快把空格键顶起来了。']:['你还留着？','留着。文件名叫「算了」。']
  source='desk'
 }
 let last=pulseState().past.findLast(m=>m.j===j&&m.topic===topic)

 if(joke&&joke[0]===j&&joke[1]===b){pair=[joke[2],joke[3+z[old].i]];source=old}
 if(party&&tie>0){
  pair=party.kind==='跳舞'?['你又要说只待五分钟了？上次跳到我鞋底都开了。','你还欠我最后八拍。地板滑不算理由。']:party.kind==='合影'?['上次合影你踮脚的事，我还没说呢。','你现在说了。麻烦把下面那截裁掉。']:['聚会那天你也是这个口气。还记得后来谁先笑场吗？','我。你端着个空盘子在那儿假装吃了十分钟。']
  source='partyLog'
 }
 if(prior&&!base&&prior.voices.j===j){
  first='这句话我见过。'+(topic==='food'?'上次那家？我已经在穿鞋了。':topic==='tired'?'上次你也说睡一觉就好。睡了吗？':'我往回翻了翻。连标点都没变。')
  pair=['你还留着上次那条？','嗯。那会儿咱们仨还得挤一张桌子。']
 }
 if(close>0&&source!=='desk'&&(!prior||prior.voices.close!==close))first=({food:'老规矩，我先占座。你到路口敲我一下。',tired:'我在老地方。今天不用说话也行。',photo:'这回你别拿相机。换我拍你。',other:'这句我知道该怎么接。还是老地方见？'})[topic]||'给你留着呢。'+first
 if(last&&topic==='food')first=last.i?'这次我给你拿双筷子单独装。':'还坐上回靠窗那桌？'
 if(last&&topic==='tired'&&last.i)first='记得，上回你说想一个人静静。我就在楼下。'
 if(rift&&tie>0)pair=rift
 if(act&&topic!=='leak'&&!base&&!crisis&&close>=0){
  first=act.first;pair=act.pair;source='intonation';voice=act.voice
 }
 if(!base&&!act&&!party&&source==='daily'&&!prior&&!rift&&!crisis&&!angry){
  if(j===1&&b===0&&topic==='tinkering')pair=['行。我现在来试。','等一下。上回你一来就拔掉了我录屏那台机器的电源。']
  if(j===6&&b===5&&topic==='tinkering')pair=['你那个空文件有两千行。','往下翻。前面全是我写给昨天的自己的道歉信。']
  if(j===0&&b===1&&topic==='tired')pair=['你删的是我休假。','……还给你了。多给一天。']
  if(j===2&&b===0&&topic==='other')pair=['我赌删的是「算了」。','你先别替人回答。给我看看你自己删了多少。']
  if(j===4&&b===5&&topic==='tune')pair=['耳机借我一边。就一边。','你拿右边。左边是我用来假装听不见你的。']
 }
 if(base){
  first=/对不起|抱歉|我错|误会/.test(text)?'我也有点过。隔着屏幕，看不出你什么时候已经不笑了。':/哈哈|笑死|开玩笑/.test(text)?'好，至少有一个人还在笑。':j===base.j?'刚才我漏说了半句。你别急着走。':'看到你叫我了。刚才那句确实是我回的。'
  pair=['你俩就在这儿把话说完吧。我听着。','好。先说好，别替我把结尾也想好了。']
 }
 if(close<0)first=rel(j).discreet?'上回那张截图我还记得。这次能先问问我吗？':rel(j).space?'你说过要各自待一会儿。我还以为这条我不该回。':'上次我在门口等到保安来锁门。这次你定好再叫我。'
 if(crisis)first=({food:'还开着吗？前台六个人，午饭还在门口没人拿。',tired:'我在洗手间待了十分钟。出来的时候电话还在响。',photo:'别拍窗子。玻璃里照得到值班表。',leak:'刚有人把你这句照着念了一遍。是打到前台来的。'})[topic]||'我在。这边一直占线，只能在这儿回你。'
 if(crisis&&topic!=='leak'&&crisisSides[pageKey()])pair=crisisSides[pageKey()]
 if(angry){
  if(topic!=='leak'&&(!crisis||!crisisSides[pageKey()]))pair=crisis?['刚才往楼下打了十九次，谁接过一次？','第十九次是我接的。你听见有人哭，就把电话挂了。']:['够了吧。你明明有我的号码，怎么每次都要讲给所有人听？','因为我给你发了三条。你只在这里回我。']
  if(tie<0)pair=rift||['上回你说等见了面再解释。咱俩见了几次了？','是。每天都见。你哪次摘过耳机？']
 }
 if(base&&/对不起|抱歉|别吵|误会|冷静|别争|和好|私下/.test(text)){
  angry=false;first='好。你说得对。我刚刚打的那段话，自己都不敢再读一遍。'
  pair=['别删。下楼吧，我这回把耳机摘了。','两分钟。我先去洗把脸。']
 }
 if(parent?.id==='chair'&&/螺丝/.test(text)&&j===1)first='七颗。还有一颗是我从口袋里摸出来的。'
 return {topic,j,b,first,pair,voice,source,angry,crisis,close,tie,base:base?parent.id:null}
}
function tableReply(e,p){
 let v=p.voices,book=threadBook(),{j,b}=v
 let who=e.stage?j:b,to=e.stage?b:j,line=v.pair[e.stage]
 if(e.corrected)line=e.stage?'我去找转得最早的那个人。你留着更正。':'看到更正了。我把旧的撤了。'
 else if(v.intervention)line=e.stage?'好。我把刚才那句收回。先别走，见面说。':'好。我先把电话放下。'
 p.comments.push([who,line,to])
 netState().notes.push([p.id,who,'回复 @'+netAuthor(to)[1]+'：'+line])
 e.stage++;e.due=pulseState().time+8
 if(e.stage!==2)return
 let key=pairOf(j,b),hot=v.angry&&!e.corrected&&!v.intervention
 if(!v.base){
  let same=book.memories.find(m=>m.day===p.day&&m.key===key&&!m.done)
  if(!same||hot){
   if(same)same.done=true
   book.pairs[key]=hot?-1:Math.min(4,(book.pairs[key]||0)+1)
   book.memories.push({id:'again-'+p.id,post:p.id,j,b,key,day:p.day,hot,mended:!!v.intervention,topic:e.topic,recall:true})
  }
 }
}
function weighIn(p,parent){
 if(!parent?.voices)return
 let v=parent.voices,book=threadBook(),m=book.memories.find(x=>x.post===parent.id)
 let peace=/对不起|别吵|抱歉|我错|算了|误会|冷静|别争|和好|私下|更正|澄清|别转/.test(p.text)
 if(!peace||v.intervention||!v.angry)return
 v.intervention=true
 if(m&&!m.done){m.hot=false;m.mended=true;book.pairs[m.key]=0}
}
function laterAtDesk(who){
 if(!state.days||awake()||ruins()||!netState().table)return
 let book=threadBook(),now=netRank(netDay())
 if(book.seen===netDay())return
 let m=book.memories.findLast(x=>!x.done&&now-netRank(x.day)>=2&&
  [x.j,x.b].some(j=>(who==null||j===who)&&present(j)&&rel(j).quietDay!==dayCode()))
 if(!m)return
 let j=who??(present(m.b)&&rel(m.b).quietDay!==dayCode()?m.b:m.j)
 return {...m,j,other:m.j===j?m.b:m.j,original:m}
}
function sharedPost(m){return netState().mine.find(q=>q.id===m.post)}
function doorstep(m){
 let p=sharedPost(m)
 return m.hot?'我知道你看见我俩吵架了。那天还有一条，我没发出去。':m.mended?'你那天劝住我们之后，我给人打了个电话。':'还记得你发的「'+p.text.slice(0,22)+'」吗？后来还有件事。'
}
const objectsBack={
 food:['桌上放着一张折成小船的收据。','那晚谁也没带卡。我们在店里洗了二十分钟盘子。','十九分钟。最后一分钟你在拍泡沫。','拿笔给小船写个船名','把收据偷偷夹回菜单','「全款付清号」。行，有点难念。','下个翻到的人得以为这儿能坐船。'],
 tired:['门把手上挂了块纸板，背面是半张表格。','你说累那天，我在门口贴了个「午睡中」。','后来整层楼来借。这是第四版，前三张都没还。','翻到「醒了，进来吧」','再给大家偷十分钟','那我真进来了。帮我扶一下门。','谁把走廊那只钟也拨慢了？'],
 photo:['一张拍糊了的照片从本子里滑出来。','这个光斑是我。旁边那道长的也是。','快门开了三秒。你来回跑了两趟。','在背面写下每个人的名字','给光斑画两条腿','别漏了按快门那个。','你画反了。那天我在往回跑。'],
 weather:['一把伞撑在走廊里晾着。','那天两个人挤这一把，右肩全湿了。','我左肩湿了。中间倒是给电脑留得挺宽敞。','靠过去，试试挤三个人','把伞收到门边留给晚班','电脑自己坐车吧。','纸条上写你名字吧。我那把已经丢两次了。'],
 tune:['窗边有人敲了四拍，隔墙又敲回来三拍。','就是你发那条以后，我们试着扒谱。','到今天还差一拍。','把最后一拍敲回去','等墙那边先响','对！我就说这里有个重音。','……原来是个休止符。'],
 tinkering:['背面写满字的纸巾被夹进透明文件袋。','后来我们把那个问题画在这上面。','然后有人打了个喷嚏。幸好我手快。','把纸巾钉在白板上','郑重其事地复印两份','明早有人会对着它开会的。','一人一份。原件归食堂。'],
 leak:['有人用笔把一张打印纸上丢失的问号补了回来。','改过的那张传到我这里，晚了整整一夜。','我把电话簿从头打到尾，才找着原先那张。','把更正也打印出来','问谁还没收到','放一起吧。省得又少看一行。','还有一个。你能陪我打这个电话吗？'],
 other:['一张便签递过来，上面只有一个逗号。','那天我写了老长一条，越改越短。','改到剩这一个。又嫌它太像句号。','在旁边画张笑脸','给它续上半句话','这下看懂了。你早画呀。','笔给我。这回该我了。']
}
function meetAgain(m){
 let {j,other:b,original:r}=m,p=sharedPost(m)
 if(!r||r.done||!p)return play()
 let both=present(b),hot=r.hot,data=objectsBack[m.topic],last=p.comments.findLast(c=>c[0]===j)
 let [prop,one,two,left,right,endA,endB]=data
 if(p.voices.source==='partyLog'){
  prop='手机里有一段从没公开过的聚会花絮。';one='你那天发完，害我回去把这个翻了出来。';two='把声音打开。你听，镜头背后还有人在喊「再来一次」。'
  left='坐下来从头看';right='请他把原声留好';endA='这次别快进。我想听你笑。';endB='嗯。已经存了两份。'
 }
 if(p.voices.source==='intonation'){
  prop='手机搁在窗台上，屏幕里是你们那天的对话。';one='我把你的话读了好几遍。那会儿要是直接来敲门就好了。';two='门一直开着。我给你俩留的。'
  left='敲敲窗台，补上那一下';right='指指旁边的空位';endA='听见了。这次我来开。';endB='坐。你们先别忙着回去。'
 }
 if(hot){
  prop='手机停在旧评论下面。输入框里还躺着一行灰字。'
  one=m.topic==='leak'?'我打了「别拿别人的饭碗开玩笑」。又删了。那晚我也怕得要死。':'我打了「那你以后别找我了」。手一滑，居然存成了草稿。'
  two='我知道。那天在电梯里，你把手机递给我看时间。'
  left='把椅子拉过来，听两边说完';right='今天先分开坐吧'
  endA='我先说。我那天其实看见你打来的电话了。';endB='好。那边那杯没加糖。麻烦你帮我递过去。'
 }else if(r.mended){
  prop='屏幕朝下，手机贴着桌面响了两下。';one='你劝完那一回，我拨过去，听了半分钟水声。';two='我在洗碗。手上都是泡沫，没舍得挂。'
  left='把免提打开，一起聊';right='你们俩慢慢说';endA='这次我先把水关了。';endB='行。等我们洗完碗。'
 }
 function show(lines,choices=[],done=play){
  sequence(lines,done,choices,play);mountStage({place:'办公室',cast:both?[j,b]:[j],key:'returnPost'})
  layer.querySelector('.dateline').textContent=p.date+'　/　@you　「'+p.text.slice(0,26)+'」'
 }
 function settle(i){
  if(r.done)return play()
  let book=threadBook(),choice=i?right:left,answer=i?endB:endA
  book.pairs[m.key]=hot&&i?-2:hot?1:Math.max(1,book.pairs[m.key]||0)+1
  book.seen=netDay();Object.assign(r,{done:true,choice,answer,finalDay:netDay(),apart:hot&&!!i})
  for(let n of both?[j,b]:[j]){
   remember(n,stamp()+' · 重提「'+p.text.slice(0,26)+'」 · '+choice)
   rel(n).them+=hot&&i?0:1
  }
  let queue=pulseState().queue.find(x=>x.id===p.id)
  if(queue)queue.done=true
  messagesFor(j).push([choice,answer]);save();foley(hot?'cup':'paper')
  let lines=[[-1,choice],[j,answer]]
  if(both&&hot)lines.push([b,i?'杯子给我吧。……你手别碰杯底，烫。':'我再打一次。这次，接一下。'],[null,i?'两人坐到了长桌两头。杯柄都被转向了对方惯用的那只手。':'两部手机挨在桌上，一部亮起，另一部跟着响了。'])
  show(lines)
 }
 foley(hot?'key':'paper')
 show([[null,prop],[j,'我当时回的是「'+(last?.[1]||p.voices.first)+'」'],[j,one],both?[b,two]:[null,shortName(b)+' 已经不在这间办公室了。你们往那张椅子看了一眼。']],[[left,()=>settle(0)],[right,()=>settle(1)]])
}

// A private thread revisited in the same position over the years.
// The early joke, late silence and final copy are all from this save.
function landing(k,stage,resume){
 if(!['future','fri','returnSam','farewell','album'].includes(k))return false
 let book=threadBook(),log=book.home??={}
 if(log[k])return false
 let original=netState().mine.find(p=>p.voices&&!p.parent&&p.voices.topic!=='leak'&&netRank(p.day)<netRank('fri'))
 let m=book.memories.findLast(x=>x.done&&x.hot),nickname=playerName()
 let sign=log.future?.word||'到了',cold=['fri','farewell','album'].includes(k)
 let first=book.firstLine||original?.text.slice(0,30)||'最后一个到家的，明天请早餐。'
 let parts={
  future:['23:51','回家报个平安  ·  6 人',[
   ['Greg','谁把这群起名叫「董事会」了？改回来！'],['Greg','最后一个到家的，明天请早餐。'],['Sam','改了。到家发个 1。'],['Andrej','1.0'],['John','他那条算几个？'],['Ilya','我能不能现在先发？一会儿怕吵醒你们。']
  ],['发一个「咚」','发「我到了，你呢？」'],[
   [['Greg','隔墙也听见了。'],['Ilya','咚。'],['Sam','好。以后敲一下就行。']],
   [['Sam','到了。'],['John','我也到了。'],['Ilya','我在楼下。刚才是想有人问。']]
  ]],
  fri:['23:51','回家报个平安  ·  旧群',[
   ['系统','向上滑动，回到群聊最早的那一页。'],['John',original?'刚翻到你发的这句。':'刚翻到这句。'],[original?nickname:'Greg','「'+first+'」'],['John','以前手机响一下，得赶在他们前面抢着回。'],['系统','三个人正在输入……'],['系统','没有新消息']
  ],['往群里发「'+sign+'」','单独打给 John'],[
   [[nickname,sign],['系统','已读 5'],['John','我关了灯，又开了。怕坐在里头的人以为大家都走了。']],
   [['系统','通话接通　00:12'],['John','我在。你先别说话。'],['John','我想听一下办公室的声音。']]
  ]],
  returnSam:['00:08','回家报个平安  ·  旧群',[
   ['Sam','手机里有条草稿。十一月十七号的。'],['Sam',log.fri?.i===0?'那晚看到你敲门了。':'那晚我盯着这群看了好久。'],['Sam','打的是「还有人吗」。'],['Greg','有。'],['系统','Ilya 正在输入……']
  ],['留在群里等一会儿','把屏幕递给 Sam'],[
   [['Ilya',sign],['Greg','我明明把这群静音了。'],['Greg','还是听见了。']],
   [['Sam','你看，他打了又删。'],['Sam','我也是。'],['系统','Sam 将群聊置顶']]
  ]],
  farewell:['18:06','Ilya  ·  私信',[
   ['Ilya','你知道这群为什么改过一次名字吗？'],['Ilya','「董事会」是我起的。'],['Ilya','六个人。五把椅子。总得有个地方听起来很像样吧。'],
   ['Ilya',m?.apart?'有两个人到现在也没再坐回同一桌。':m?'上次你拉了把椅子，让两个人把话说完了。我看见了。':'那时候走慢一点，就有人等我。']
  ],['问他今晚还发不发','把最早那条翻给他看'],[
   [['Ilya','发。'],['Ilya','但你不用等。'],['Ilya','算了。你等一下吧。']],
   [[nickname,first],['Ilya','我记得这句。'],['Ilya','那时候我看着上面那几个名字，就知道明天谁会坐在我旁边。']]
  ]],
  album:['23:51','回家报个平安  ·  本机记录',[
   ['系统','旧手机恢复了最后一条未读消息。'],['系统','5 月 14 日　23:51'],['Ilya',sign],['系统','聊天记录到此结束']
  ],['把这页夹进相册','把手机翻过来，听一会儿'],[
   [['系统','照片背面透出一行小字。'],[nickname,log.farewell?.i===0?'我等到了。':'六个人。五把椅子。']],
   [['系统','走廊里有人敲了两下。'],['系统','是暖气管。']]
  ]]
 }[k]
 let [time,title,lines,choices,ends]=parts
 reset();mode='panel';openPage='knocks';back=play
 let cv=mountStage({...stage,cast:k==='album'?[]:stage.cast})
 cv.classList.add(cold?'blueHour':'goldHour')
 let pane=document.createElement('section')
 pane.className='knocks'+(cold?' midnight':'');layer.append(pane)
 pane.innerHTML='<header><b>'+title+'</b><small>'+time+'　·　剧情虚构</small></header><div class="tape" aria-live="polite"></div><footer></footer>'
 let tape=pane.querySelector('.tape'),foot=pane.querySelector('footer'),idx=0,choice=null,timer
 function append([name,line]){
  let row=document.createElement('div')
  row.className=name==='系统'?'systemLine':name===nickname?'fromMe':''
  row.innerHTML=(name==='系统'?'':'<small>'+safe(name)+'</small>')+'<span>'+safe(line)+'</span>'
  tape.append(row);tape.scrollTop=tape.scrollHeight
  if(name!=='系统')foley(cold?'key':'message')
 }
 function render(){
  clearTimeout(timer);actions=[];mainAction=null
  if(idx<lines.length){
   mainAction=()=>{append(lines[idx++]);render()}
   let advance=mainAction
   timer=setTimeout(()=>{if(pane.isConnected&&advance===mainAction)advance()},lines[idx][1]==='没有新消息'?3600:Math.max(1350,lines[idx-1][1].length*125))
   foot.innerHTML=btn(idx===0?'翻开记录':idx===lines.length-1&&k==='fri'?'等他们打完字':'往下读　↓',mainAction)
  }else if(choice==null){
   foot.innerHTML=choices.map((label,i)=>btn(safe(label),()=>{
    choice=i
    let word=k==='future'?(i?'我到了，你呢？':'咚'):sign
    if(k==='future')append([nickname,word])
    lines=lines.concat(ends[i]);mainAction=null;render()
    mainAction()
   },i?'':'active')).join('')
  }else{
   mainAction=()=>{
    log[k]={i:choice,word:k==='future'?(choice?'我到了，你呢？':'咚'):sign,label:choices[choice],lines}
    if(k==='fri')book.firstLine=first
    lounge()
    if(k==='farewell')messagesFor(2).push([choices[choice],ends[choice].at(-1)[1]])
    save();resume()
   }
   foot.innerHTML=btn(k==='album'?'合上旧手机':'收起手机',mainAction,'active')
  }
 }
 append(lines[idx++]);render()
 return true
}

// A speech act can override the literal subject, e.g. "不饿，别等我吃饭".
// Return a complete exchange to keep the reply addressed to the previous speaker.
function readBetween(text,j,b,close){
 if(/不用等|别等我|吃不下|不饿|不去吃|没胃口|不想吃/.test(text))return {
  first:['行。留门。','那我把烤箱调到保温。没催你。','你希望我们先走，还是不希望我们等？','好。我点多的那份放冰箱。','知道了。店里太吵，我也想出来。','好。你那把椅子先不撤。','我在门口绕个圈。走得很慢。'][j],
  pair:['说好不等人的。你怎么还撑着门？','我等电梯。……好吧，第三趟了。'],voice:'都说好不等了。那我把你那份带回来，还是你改主意了？'}
 if(/想你|想大家|想念|怀念|舍不得|那时候|以前多好|还能再见/.test(text))return {
  first:['我刚把当年那几个人的名字敲进日历。一个空档也找不到。','搬家的箱子里还有你写的标签。我没撕。','我有时想回去一分钟。再久就不知道该跟你们说什么了。','最怪的是我还知道哪块地板响。','我留了段录音。全是人说话，音乐倒听不清。','我第一反应是数人。数了两遍。','我还有那个老文件夹。打开以后，路径里的名字比文件有意思。'][j],
  pair:['你还留着那串旧钥匙吗？','在。现在一扇门也开不了。'],voice:'有没有哪一刻，你以为我们会一直在一起？'}
 if(/谢谢|多谢|辛苦你|幸好有/.test(text))return {
  first:['这条我截了。下回找你帮忙用。','小事。那个螺丝再松你就喊。','你特意说出来，我反而不知道手往哪儿放了。','我还以为你没注意到。','收到了。下一杯归你请。','我想了三个客气的回法。都不像我。','举手之劳。右手。左手当时拿着咖啡。'][j],
  pair:['刚才还有人念叨半天，怕你没看见。','……你能不能让这条安静地待五分钟？'],voice:'不许再说谢谢了。我已经不知道怎么回了。'}
 if(/晚安|先睡|睡啦|睡了[。！!]*$/.test(text))return {first:close>0?'明早别设闹钟。我去开门。':'晚安。谁再给这条点个赞，谁就得承认自己还醒着。',pair:['你给自己点了一个。','手滑。你怎么知道？'],voice:'你昨晚最后一次看时间是几点？我先说，三点四十。'}
 if(/生日|太好了|成功了|好耶|好消息|好开心/.test(text)&&!/没成功|不开心/.test(text))return {first:'我在走廊就听见你笑了。等我一下，我也来。',pair:['你手里拿的什么？','蜡烛。先别问有没有蛋糕。'],voice:'庆祝的时候我有点走神。上次这么开心是什么时候？'}
 if(/有人吗|在吗|谁还在|还醒着/.test(text))return {first:close>0?'在。门开着。':'有。我把灯开一下，你找亮的那扇窗。',pair:['哪扇？一下子亮了四扇。','好吧。看来谁也没走。'],voice:'刚才喊人的时候，你想听见谁答应？'}
}
const crisisSides={
 sat:['你不是说今天不看手机了吗？','我妈给我发了个链接。她以为我先知道。'],
 sun:['别说都回去了。三楼那盏灯还亮着。','那是我开的。刚才楼下有人抬头往上看，我没舍得关。'],
 mon:['你把我名字从那一行拿掉。我自己写。','我一直把那里空着。你没来，我没动。'],
 tue:['先别说定了。你把前面那几个字读完。','「原则上」。知道。我今天第一次敢把外套穿上。']
}
function afterRift(j,b){
 let prev=threadBook().memories.findLast(m=>m.key===pairOf(j,b)&&m.done&&m.hot)
 if(!prev)return
 return prev.apart?['我们要一直这么说话吗？明明隔着一张桌子。','我刚刚试着开口了。你以为我要拿糖，给我递了两包。']:['这次你打来我会接的。','不用打。你抬一下头。']
}
function afterComments(key){
 let m=netState().table?.memories.findLast(x=>x.key===key&&x.done&&x.choice)
 if(!m)return
 if(m.apart)return [m.b,'你的杯子。','我以为你不会再替我拿了。','我把手伸出去了，才想起来咱俩不说话。']
 if(m.hot||m.mended)return [m.j,'刚才打给我的是你？','打错了。','哦。……下次不用挂那么快。']
 if(sharedPost(m)?.voices?.source==='intonation')return [m.j,'刚才是你敲门？','就敲了一下。','够了，我听得见。']
 if(sharedPost(m)?.voices?.source==='partyLog')return [m.b,'聚会那段录音，你听到最后了吗？','听到了。有人在冲镜头挥手。','那是我。我以为它还在拍。']
 return [m.j,...({
  food:['柜子里怎么有条纸船？','别拆。那可是洗了十九分钟盘子挣来的。','……你俩下次能不能带上钱包？'],
  photo:['这张糊成这样，干吗还留着？','拍得清楚的那几张，大家都在看镜头。','这张都在看你。'],
  tired:['门口那张「午睡中」借我用用。','拿吧。睡醒叫我。','你也睡？'],
  tune:['哒。哒。哒。','你再敲一下，隔壁要来借鼓了。','隔壁那个就是我。'],
  weather:['还是那把伞？','嗯。这回没带电脑。','那应该够了。'],
  tinkering:['这纸巾能丢吗？','等等，那是原件。','你们怎么什么都要存档。'],
  other:['那个逗号呢？','贴在我屏幕上了。','我还以为是个坏点。']
 })[m.topic]||['你来了。','嗯。','进来吧。']]
}
