// All dialogue, jobs, habits and relationships are fiction. Historical dates are separate.
const crew=[
['Sam Altman',1,335,185,'2015','写清单 翻日历 取可乐 找靠垫 整背包 划掉一项','我把下午的会往后挪了。|你们先去，我给前台留一份。|小车认错的那段能留着吗？|你梦里办公室也这么挤吗？|我包里还塞着一叠没签名的卡片。|我先把要做的事写给同事看。|今天就别放生日歌了。|走一圈吧，我正想看看庭院那张椅子修好没有。|阿岑想安安静静过生日。|上次我把会排到了午饭时间。|窗边那张沙发是我搬来的。|明天我得早点到。',
'沙发创业/杯子放在膝盖上，稍一打字就要洒。/做个杯架/换把椅子/杯架卡进扶手，我们试用了整整一下午。/我把沙发搬回去了，地板上留了一圈水印。|第十一项/清单写满了。该删掉哪件事去看海？/删掉重抄清单/取消散步/今天唯一准时完成的是看海。/我等到退潮，最后一格还空着。|蓝背包/失物盒里有两只蓝包，怎么认？/找里边的小包/看肩带颜色/你拎出一个更小的蓝包，连拉链都一样。/前台替我保管了一夜。'],
['Greg Brockman',7,338,303,'2015','核对插头 整理线束 试话筒 清点转接头 记录故障 合上机柜','我在查哪根线连着前台。|我把汤分成了两份。|我负责让演示小车从后排也能看清。|你说梦里只剩终端亮着？|我身上总带着纸胶带。|我会把报错前的操作也存下来。|听见钢琴声了吗？|等我把门口的线收好。|我帮阿岑把彩灯收起来了。|排练那天我讲了五分钟才知道话筒没开。|机房里靠墙的终端还能用。|明早我要还投影仪。',
'最后一根线/线横在门口，车轮要过来。/沿墙收线/在中间打结/推车无声地从门口滑过去了。/我举着线让每辆车过去。|无声彩排/最后一排听不见，先检查什么？/看话筒指示灯/把稿子写长/插好线，最后一排比了个大拇指。/彩排全靠手势。|借来的名字/六个转接头长得一样。/给纸带写名字/按重量分/六个转接头都回到主人桌上。/有人拿回了两只。'],
['Ilya Sutskever',5,284,184,'2015','揉手腕 读书 记和弦 倚窗 叠谱页 慢跑','我在找夹进乐谱的那张照片。|今天想吃面。你呢？|你把水壶的耳朵遮住试试。|梦见旧办公室了？哪件东西最清楚？|书里夹的是浇水值班表。|我习惯先写下自己猜的结果。|我在旧钢琴上练一段四手联弹。|我常从档案室走到庭院透透气。|给阿岑弹一小段怎么样？|我有次弹错了开头，还好搭档没停。|档案室里有面窗户对着钢琴。|明天你来翻谱吗？',
'第四个音/我弹了三个音，接下来呢？/接一个低音/合上琴盖/低音有点意外，正好接成新旋律。/第四个音被我留到了晚上。|空白曲谱/楼里哪个声音适合做开头？/售货机的落币声/一张静音照片/我们把硬币声记在了第一小节。/纸上只剩杯底印。|湖边一圈/怎么防止一边跑一边看时间？/把表留在抽屉/多带一个闹钟/没看时间，竟然聊着跑了三圈。/我留了瓶水在桥头。'],
['Dario Amodei',6,334,290,'2020','看云 改摘要 擦车座 喂鸟 读长信 收手柄','我在把最后几封信装进箱子。|我带了两份三明治。|演示里猜错的那段，我建议保留。|你梦到我们搬走的那天了？|这张车票是我第一天来这里时留下的。|我会故意给程序一个填错的日期。|走廊尽头还能听到钢琴声。|陪我绕一圈庭院吧。|那天我最后一个到，蛋糕还有一块。|我写过一份比报告还长的摘要。|庭院那张长椅是我们最常开小会的地方。|明天我要去新地方报到。',
'三行摘要/只剩三行，先保留什么？/保留结论和例外/保留全部脚注/三行贴好了，脚注另占一块板。/我又补了一篇解释。|慢速赛/比谁最后到顶，中途饿了怎么办？/半山野餐/扔下三明治/我们在半山坐到日落，算平局。/两份三明治都带回家了。|存档点/两个开关离得太远。/一起试门把手/继续原地等/门一推就开了。二号手柄还在震。/第二个手柄一直没亮。'],
['Mira Murati',3,300,181,'2023','调亮度 翻样张 改图标 问反馈 画动线 收画稿','我在改周五演示的图片。|窗边留给你，阿岑挨着你。|先把说明遮住，看看孩子们会猜什么。|你还记得梦里的门怎么开吗？|这是三种纸的样张。|我在改程序的报错提示。|琴声一起，后排就听不清我说话了。|陪我从门口走到后排试试。|我把贺卡背面空出来了。|我做过一扇谁也不知道怎么开的门。|会议区最后一排看不清浅色字。|明天我想请没看过演示的人来试试。',
'门的两面/大家都在拉一扇推门。/把手换成平板/多装一个把手/第一次来的访客顺手就推开了门。/门上又多了一张说明。|后排/投影的浅字看不清。/换深色底/缩小字号/最后一排终于读到了笑话。/大家往前挤了两排。|留白/最后来的实习生没地方签名。/展开背页/贴满正面/背面变成了另一张贺卡。/那支笔还留在门口。'],
['John Schulman',2,205,296,'2015','标样本 抄分数 整卡片 检查标尺 数轮次 比对答案','我在对照三张卡片上的记录。|午饭我都行，别又漏了前台那份。|我们正教小车区分猫和水壶。|梦里你也在摆那三张卡？|这把尺子缺了一格。|我把能重现错误的例子存成测试。|练琴打分的时候，我只算了节拍。|我想去庭院试试小车。|我给阿岑那份蛋糕画了张小卡。|小车有一次停在起点就拿了满分。|研究区的白板可以直接拖动圆点。|明天我要把两张照片左右对调。',
'起点满分/机器人不走也有奖励。/到终点才计分/每秒加一分/它第一次绕完了全程。/它原地等到电量耗尽。|换边/大家总选左边。/随机交换左右/删掉右边/换边后两种答案平分秋色。/左边毫无悬念地赢了。|缺口/直尺缺了零刻度。/从一开始再减一/当它完好/两张卡片终于量出同样的宽度。/盒盖还是合不上。'],
['Andrej Karpathy',8,286,187,'2015','拆纸模 写黑板 拍草图 贴标签 画网格 收粉笔','我在画一份小车的拆装图。|汤我先替你放窗边了。|我拍了两张水壶的照片。|梦里那只猫是不是有条特别长的尾巴？|这张纸能展开成八幅小图。|我会把程序每一步都画出来。|我想给小车加个到站的声音。|去窗边看看吧，刚才雨把玻璃弄花了。|我给生日卡画了一只猫。|上次讲到一半，黑板笔没墨了。|储藏区那堆箱子里装的是演示道具。|明天我打算带孩子们自己画演示卡。',
'猫与面包/照片里的猫没有耳朵。/换个角度拍/把所有面包改名/侧面露出一根尾巴。/早餐开始有了名字。|八格课/怎样在一张纸上讲完整个过程？/对折三次/把字缩成点/八格里刚好放下八张草图。/只剩放大镜能读懂。|空笔/最后一支笔干了。/用纸箱拼示意图/在空中写公式/大家拆开箱子，拼出了自己的答案。/最后一排只看见我挥手。'],
['Thibault Sottiaux · Tibo',9,229,267,'今日','口述备忘 读变更 查工单 试键盘 喝咖啡 约午餐','刚才在等测试跑完，回头发现你睡着了。|饭刚送到，想一起去吗？|我在试工具写出来的循环。|你睡着的时候提到了旧楼。|我的手机里有段没整理的语音备忘。|程序把编号 8 也算进去了。|你刚才在桌上敲的曲子挺耳熟的。|外面雨停了，饭后要下楼走走吗？|阿岑不喜欢大家围着他唱歌。|那封报错邮件我看过了。|工位边的咖啡是我刚放的。|明天别再趴桌上睡了。',
'鸽子字幕/口述里混入了三声咕。/标注背景声/全当作命令/字幕终于干净了，我给鸽子画了工牌。/备忘里留下了三百个咕。|余额重置/街机里只剩一枚币。/留给双人局/投入空机器/我们共用一枚币玩完了两局。/机台黑着屏等了一下午。|匿名工单/信里只写着坏了，先查哪里？/看看投信的信箱/重写整栋楼/你扶住信箱，我把螺丝拧好了。/第二天信箱上写着还坏着。']
].map(([name,r,x,y,era,s,lines,stories],j)=>({j,name,r,x,y,era,s:s.split(' '),lines:lines.split('|'),jobs:stories.split('|').map(z=>z.split('/'))}))
const subjects=['今天','午餐','实验','梦境','随身物','编程工具','音乐','散步','生日','失败','办公室','明天']
const intents=[/今天|你好|最近|在做|hello|today|hi\b/i,/午餐|吃|饭|饿|lunch/i,/实验|研究|模型|research|experiment/i,/梦|旧楼|dream/i,/东西|口袋|背包|物品|bag/i,/工具|编程|代码|程序|调试|bug|codex|code/i,/琴|歌|音乐|music/i,/散步|雨|窗外|walk/i,/生日|蛋糕|birthday/i,/错|失败|故障|fail/i,/工位|办公室|房间|office/i,/明天|明早|tomorrow/i]
function extendWorld(){
 function extraItem(i,r,x,y,name,en,k,j=-1){
 let [a,b]=point(r),o={i,r,x:x+a,y:y+b,homeX:x+a,homeY:y+b,a:[name,en,'','',k],k,w:j>=0?27:50,h:0,j}
 rooms[r].list.push(o);objects.push(o)
 }
 crew.forEach(c=>extraItem(165+c.j,c.r,c.x,c.y,c.name,c.name,'guest',c.j))
 extraItem(173,5,322,286,'旧钢琴','Piano','piano')
 extraItem(174,4,311,299,'售货机','Vending','soda')
 extraItem(175,9,482,220,'咖啡机','Coffee bar','coffee')
 extraItem(176,9,48,150,'讨论板','Whiteboard','board')
 extraItem(177,9,337,323,'钢琴','Piano','piano')
 extraItem(178,9,61,340,'售货机','Vending','soda')
 extraItem(179,9,287,389,'下班出口','Leave','door')
}
extendWorld()
function life(){
 return state.life??={coins:5,turn:0,folk:{},bag:[],mem:[],pieces:[],assistant:[],sketch:[],done:{},lights:{}}
}
function rel(j){return life().folk[j]??={you:0,them:0,help:0,miss:0,kept:[],events:[],talk:[],asked:[],promised:null,last:-1}}
function remember(j,msg){let a=rel(j);a.events.push(msg);if(a.events.length>16)a.events.shift()}
function stepLife(msg){
 let l=life();l.turn++;l.mem.unshift(msg);l.mem.length=Math.min(36,l.mem.length)
 for(let c of crew){let a=rel(c.j);if(a.promised&&l.turn>a.promised.due)miss(c.j)}
 save()
}
function miss(j){
 let a=rel(j);if(!a.promised)return
 let job=crew[j].jobs[a.promised.id];a.miss++;a.them=Math.max(-4,a.them-2);a.promised=null;remember(j,'失约 · '+job[0]+'　'+job[5]);save()
}
function safe(s){return String(s).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';')}
function deskUI(title,content,leave=play,tag='FIELD NOTES　 /　 虚构互动'){
 reset();openPage='device'
 panel('<small>'+tag+'</small><br>'+title,content()+'<div class="foot">'+btn(L('返回','Back')+'　Esc',leave)+'</div>',leave,'device')
}
function bindText(fn,placeholder='可以自由输入，按回车发送'){
 let form=$('lineForm');if(!form)return;form.querySelector('input').placeholder=placeholder
 form.onsubmit=e=>{e.preventDefault();let v=form.querySelector('input').value.trim();if(v){fn(v);if(innerWidth>750&&$('lineForm'))$('lineForm').querySelector('input').focus({preventScroll:true})}}
}
const field=()=>'<form id="lineForm"><input maxlength="160" autocomplete="off" aria-label="输入"><button>发送 ↵</button></form>'
function period(j){return (life().turn+j)%6}
function roster(){
 if(hist())return peopleHere()
 deskUI(awake()?'今日值班 · '+clockLabel():'历史残响 · '+clockLabel(),()=>teamPlanner()+crew.filter(c=>awake()===(c.j===7)).map(c=>{
 let j=c.j,a=rel(j);return '<section>'+btn('↗ '+c.name,()=>navigate(165+c.j))+'　'+(j===7?'':c.era+' · ')+pair(names[obj(165+c.j).r])+'　'+formatShift(obj(165+j))+planView(obj(165+j))+'<br>'+bond(j)+(a.promised?'　<b>约定 '+c.jobs[a.promised.id][0]+'　剩余 '+(a.promised.due-life().turn)+' 格</b>':'')+'</section>'
 }).join('')+'<hr>'+btn('活动与设施',facilities)+(!awake()?btn('切换历史时期',timeline,'active'):'')+btn('下一时段',()=>{stepLife('时间推移');dayData().elapsed=(Math.floor(dayData().elapsed/shiftSpan)+1)*shiftSpan;save();roster()})+btn('回忆相册',album)+btn('公开史料',historyPanel))
}
function album(){deskUI('回忆相册',()=>life().mem.map(s=>'<p>✦ '+safe(s)+'</p>').join('')||'记录会在完成活动后出现。',roster)}
function historyPanel(){deskUI('公开资料 · 非剧情',()=>'<p>2015　OpenAI 成立公告列出 Sam、Greg、Ilya、John 与 Andrej。<br>2020　组织公告宣布研究副总裁 Dario 离任。<br>2023　领导层公告称 Mira 彼时为 CTO。<br>Codex　Tibo 的公开活动见 OpenAI Build Week。<br><br>人物出场、行动、对白、友谊全为虚构，不代表当事人观点或当前任职。来源及年代详见随附索引。</p>',roster,'SOURCES')}
function clockLabel(){return daySlots[slotNow()]}
function portrait(j){
 let cv=$('photo');if(!cv)return
 let old=g;g=cv.getContext('2d');R(0,0,48,48,'#193337');glow(24,22,32,'#d7c08a55');resident(24,47,j,0,0,0,'');g=old
}
function talk(j,answer='',question=''){
 if(hist())return chatScene(j,answer,question)
 let c=crew[j],a=rel(j),l=life(),n=shortName(j),p=storyThread(j),s=currentStep()
 if(a.scope!==state.chapter){a.scope=state.chapter;a.opening='';a.sceneOpening='';a.threadStart=a.talk.length;a.topicMode='';a.storyIndex=0;a.last=-1}
 if(question&&j<7){
  a.consulted??=[]
  if(!a.consulted.includes(state.chapter))a.consulted.push(state.chapter)
 }
 if(answer){
  if(question)a.talk.push(['@me',question])
  a.talk.push([n,answer])
  a.threadStart=Math.max(0,a.threadStart-Math.max(0,a.talk.length-32))
  a.talk=a.talk.slice(-32)
 }
 let history=a.talk.slice(a.threadStart).map(([w,t])=>[w==='林'?'@me':w,t]),prior=a.threadKey===p[0]?a.storyIndex:0
 let hello=(a.them<0?'上次没等到你。还好今天碰上了。':a.promised?'我还记着咱们约的「'+c.jobs[a.promised.id][0]+'」。':a.them>=4?playerName()+'，正想找你。':'')+p[0]
 if(!history.length||a.sceneOpening!==p[0]||a.displayName!==playerName()){
  if(answer&&a.opening)hello=a.opening
  else{a.displayName=playerName();a.sceneOpening=p[0];a.opening=hello;if(!answer){a.threadStart=a.talk.length;history=[]}}
 }else if(a.opening)hello=a.opening
 if(answer)save()
 let rows=history.slice(-6).map(([who,text])=>'<p class="'+(who==='@me'?'mine':'')+'"><b>'+safe(who==='@me'?playerName():who)+'</b>　'+safe(text)+'</p>').join('')
 let picks=()=>a.dream?btn('愿意分享',()=>shareDream(j,'愿意分享'),'active')+btn('留给自己',()=>shareDream(j,'留给自己')):(prior===3?btn('再聊聊刚才的事',()=>storyReply(j,1)):btn(p[prior===1?3:1],()=>storyReply(j,prior===1?3:1),'active'))+btn('下一步去哪？',()=>chatInput(j,'下一步去哪？'))
 let extras=()=>j===7?'<div class="choices">'+[['讲梦',dream,'dreamTalk'],['聊编程工具',()=>chatInput(j,'编程工具'),'toolTalk'],['共同调试',()=>debugGame(7),'tiboFix'],['邀请午餐',()=>inviteLunch(7),'tiboMeal']].map(([title,f,k],i)=>btn(title,f,l.done[k]?'done':steps().findIndex(x=>!x.done)===i?'active':'')).join('')+'</div>':(j===0&&state.chapter===1&&!flag('party')?btn('一起分蛋糕',()=>{if(!seen(17))state.seen.push(17);birthday()}):'')+btn('前往 · '+s.title,()=>navigate(s.id))
 deskUI(c.name,()=>'<canvas id="photo" width="48" height="48"></canvas><div class="who">'+(j===7?'':c.era+' · ')+pair(names[obj(165+c.j).r])+'　'+formatShift(obj(165+j))+'</div><div class="thread" aria-live="polite"><p><b>'+n+'</b>　'+safe(hello)+'</p>'+rows+'</div><div class="choices">'+picks()+'</div>'+field()+extras()+'<details><summary>更多话题和互动</summary>'+btn('追问',()=>chatInput(j,'后来呢'))+btn('还记得上次吗？',()=>chatInput(j,'还记得上次吗？'))+btn('换话题',()=>chatInput(j,'换话题'))+btn('邀约与约定',()=>jobs(j))+btn('送礼 '+l.bag.length,()=>gifts(j))+btn('关系记录',()=>logPerson(j))+'<hr>'+subjects.map((s,i)=>btn((a.asked.includes(i)?'✓ ':'')+s,()=>chatInput(j,s))).join('')+'</details>',play,'同事对话 · 虚构剧情')
 layer.querySelector('.sheet').classList.add('chat')
 portrait(j);bindText(v=>chatInput(j,v),'输入想说的话')
 let box=layer.querySelector('.thread');box.scrollTop=box.scrollHeight
}
function chatInput(j,v){
 let a=rel(j),c=crew[j],reply=s=>talk(j,s,v),p=storyThread(j),s=currentStep()
 if(/^(再见|结束|拜拜|bye)[！。! ]*$/i.test(v))return play()
 if(a.dream)return shareDream(j,v)
 let norm=t=>t.replace(/[？。！?!，,　 ]/g,'')
 for(let i of [1,3])if(norm(v)===norm(p[i]))return storyReply(j,i)
 if(/哪里|在哪|去哪找|怎么去/.test(v)){
  let dest=objects.find(o=>(o.r===9)===awake()&&v.includes(o.a[0]))||(!awake()&&/白板|蛋糕|生日|水壶|杯子|合照|纪念册|终端|服务器|时钟/.test(v)?obj(/白板/.test(v)?37:/蛋糕|生日/.test(v)?17:/水壶/.test(v)?34:/杯子/.test(v)?73:/合照|纪念册/.test(v)?87:/时钟/.test(v)?1:/服务器/.test(v)||state.chapter>=4?125:153):null)
  if(dest)return reply('「'+label(dest.i)+'」在'+pair(names[dest.r])+'。打开地图，选这个房间，再点它的名字就能过去。')
 }
 if(/下一步|接下来|怎么走|去哪|哪里|在哪|干什么|做什么|怎么过|任务怎么办|现在的任务|^任务$|线索|卡住|指路|提示|怎么办|怎么做|where|help/i.test(v)){
  a.topicMode='guide'
  return reply(j===7?s.id===179?'今天的事忙完了。南门可以下班，想再坐会儿也行。':'我就在这儿。'+s.tip:'去'+s.room+'找「'+label(s.id)+'」。'+s.tip)
 }
 if(/谁.*(写|留|任务)|任务.*谁/.test(v))return reply(flag('restored')?'档案恢复以后，署名栏写的是“'+playerName()+'”。你看看，和你的工牌一样。':'署名那一栏还看不清。等机房的档案恢复了，咱们再看一眼。')
 if(/你是谁|叫什么|自我介绍|who are you/i.test(v))return reply('我是 '+shortName(j)+'。'+p[0])
 if(/我是谁|我的名字/.test(v))return reply('当然是'+playerName()+'呀。'+(j===7?'你今天睡得真沉。':'你工牌上还写着呢。'))
 if(/^(嗨|你好|在吗|哈喽|hello|hi)[啊呀吗！!？?。 ]*$/i.test(v))return reply('你好，'+playerName()+'。'+p[0])
 if(/谢谢|多谢|thank/i.test(v))return reply(a.them>1?'别客气。你也帮过我不少忙。':'不客气。有事再来找我。')
 if(/拒绝|算了|不去|下次再|取消|no thanks/i.test(v)){if(a.promised){remember(j,'提前取消 · '+c.jobs[a.promised.id][0]);a.promised=null;return reply('好，这次就先取消。等你方便再约。')}return reply('行，那我们改天再聊。')}
 if(j===7&&/^(好呀?|行|可以|一起改|好啊|来吧)[。！!]*$/.test(v)&&life().done.toolTalk&&!life().done.tiboFix)return debugGame(7)
 if(j===0&&state.chapter===1&&!flag('party')&&/我来帮|^好[啊呀的]?|分蛋糕|帮你分/.test(v))return navigate(17)
 if(/约定|帮忙|支线|邀请|一起|promise|invite/i.test(v)){
  if(/午餐|吃饭|lunch/.test(v))return inviteLunch(j)
  if(j===7&&/调试|bug/.test(v))return debugGame(7)
  if(j===0&&state.chapter===1&&/蛋糕|生日/.test(v))return navigate(17)
  return jobs(j)
 }
 if(/记得|上次|关系|remember/i.test(v))return reply(a.events.length?(a.events.at(-1).startsWith('我们')?'记得。'+a.events.at(-1):'上次的事我记着呢。「'+a.events.at(-1)+'」'):a.talk.length?'刚才我们说到的是「'+a.talk.at(-1)[1]+'」':'我们还没一起做过什么。要先聊聊吗？')
 const follow=/^(追问|后来呢?|为什么呢?|然后呢?|继续|详细点?|还有呢?|怎么说|再说说|why|then)[?？。！ ]*$/i.test(v)
 if(follow&&a.topicMode==='guide')return reply(s.tip+' 你可以直接点「'+(j===7?(['讲梦','聊编程工具','共同调试','邀请午餐','返回'][steps().findIndex(x=>!x.done)]):'前往 · '+s.title)+'」。')
 if(follow&&(a.topicMode==='story'||a.last<0)){
  if(a.threadKey===p[0]&&a.storyIndex===3)return reply('这件事我知道的就这么多。'+(j===7?s.tip:'你要接着查的话，可以去'+s.room+'看看「'+label(s.id)+'」。'))
  return storyReply(j,a.threadKey===p[0]&&a.storyIndex===1?3:1)
 }
 if(!subjects.includes(v)){
  if(/第九格|下标|越界|循环/.test(v)&&j===7){lore('toolTalk');return reply('八个位置从 0 数到 7。条件要是写成小于等于 8，就会多画一格。我们一起跑遍测试吧。')}
  if(/为什么|怎么|谁|哪|什么|几|吗/.test(v)&&[/蛋糕|阿岑|生日|这么多趟|分开送/,/电路|开关|签名|署名|服务器|档案/,/杯子|浇水|绿萝|合照/,/时钟|告别|写信|纪念册/,/座位|小禾|演示|意见/,/白板|演示|水壶|小车/,/尾巴|演示|猫/,/睡|报错|第九格|窗边/][j].test(v)){
   a.topicMode='story';a.threadKey=p[0];a.storyIndex=/顺序|怎么排|谁负责|怎么分|提示|去哪|怎么办/.test(v)?3:1
   return reply(p[a.storyIndex+1])
  }
 }
 let k=intents.findIndex(r=>r.test(v))
 if(subjects.includes(v))k=subjects.indexOf(v)
 if(/换话题|别的|another/i.test(v))k=(a.last+1)%12
 if(follow&&a.last>=0){
  a.depth=(a.depth||0)+1
  return reply(a.depth===1?followups[j][a.last]:'这就是我知道的了。你还有别的事想问吗？')
 }
 if(k<0)return reply('这句话我没听明白。你是想问「'+s.title+'」，还是想聊聊「'+(a.last<0?'今天':subjects[a.last])+'」？')
 a.last=k;a.depth=0;a.topicMode='topic'
 if(!a.asked.includes(k)){a.asked.push(k);if(a.asked.length%3===0)a.them++}
 if(j===7&&k===1&&life().done.tiboMeal)return reply('我们刚吃过呀。你还饿吗？茶水间有台售货机。')
 if(j===7&&k===3){lore('dreamTalk');return reply('原来你梦到了旧楼。'+(state.favorite>=0?'你说的那页「'+label(state.favorite)+'」，醒来还记得上面写了什么吗？':'你还记得最后见到了谁吗？'))}
 if(j===7&&k===5){lore('toolTalk');return reply(life().done.tiboFix?'刚才那段循环已经修好了。现在工具每次改完代码，我们都能用这八格检查一遍。':'我让工具帮忙画八格，结果它从 0 数到 8。多出来的一格就是这封报错邮件的来历。你要和我一起改吗？')}
 if(k===0)return reply(c.lines[0])
 if(j===0&&k===8||j===5&&k===2||j===4&&k===1&&state.chapter===3||j===6&&k===2){a.topicMode='story';a.threadKey=p[0];a.storyIndex=1;return reply(p[2])}
 reply(c.lines[k])
}

function lore(k){life().done[k]=true;save()}
function logPerson(j){let a=rel(j);deskUI('共同记录',()=>'<p>'+bond(j)+'</p><p>'+workPlans[165+j].map(x=>x[1]).join(' → ')+'</p>'+a.events.map(s=>'<p>'+safe(s)+'</p>').join('')+'<hr>'+a.talk.map(x=>safe((['林','@me'].includes(x[0])?playerName():x[0])+'　'+x[1])).join('<br>'),()=>talk(j))}
function jobs(j){
 let a=rel(j),c=crew[j]
 deskUI('一起做点事',()=>'<p>'+(a.them>=3?'「我替你留了位置。挑一个吧。」':'「选个我们都有空的时段吧。」')+'</p>'+c.jobs.map((b,i)=>'<section>'+btn((a.kept.includes(i)?'✓ ':a.promised?.id===i?'赴约 · ':'')+b[0],()=>appointment(j,i))+'　'+b[1]+'</section>').join('')+btn('邀请午餐',()=>inviteLunch(j))+(a.them>=3?btn('对方邀请 · 双人街机',()=>arcade(j)):'')+(a.promised?btn('爽约',()=>{miss(j);talk(j,'那我先回去了。')}):''),()=>talk(j))
}
function appointment(j,i){
 let c=crew[j],a=rel(j),b=c.jobs[i],back=()=>jobs(j)
 if(a.kept.includes(i))return dialog(b[0],b[4],[],back,'✓　共同经历')
 if(!a.promised)return dialog(b[0],b[1]+'\n我们约在这里见。六次活动内回来就好。',[[ '答应',()=>{a.promised={id:i,due:life().turn+6};remember(j,'约好 · '+b[0]);save();back()}],['婉拒',()=>{remember(j,'婉拒 · '+b[0]);talk(j,'没问题，等你方便。')}]],back,'虚构 · '+c.name)
 if(a.promised.id!==i)return dialog('先前的约定','先赴约或在对话中取消「'+c.jobs[a.promised.id][0]+'」。',[],back)
 const solve=()=>{a.kept.push(i);a.promised=null;a.help++;a.them+=2;a.you++;life().coins++;remember(j,'赴约 · '+b[0]);stepLife(c.name+' · '+b[4]);bell();dialog(b[0],b[4],[[ '谢谢你也来帮我',()=>{a.you++;remember(j,'互助 · '+b[0]);talk(j,'下次我也来。')}],['聊点别的',()=>talk(j)]],back,'✦　共同经历')}
 let options=[[b[2],solve],[b[3],()=>dialog('再试一次','这样好像不行。要不我们换个办法？',[],()=>appointment(j,i))]]
 dialog(b[0],b[1],(i+j)%2?options.reverse():options,back,'约定 · '+c.name)
}
function gifts(j){
 let l=life();deskUI('随身物品',()=>l.bag.length?l.bag.map((item,k)=>btn(item,()=>{l.bag.splice(k,1);let a=rel(j);a.them++;a.you++;a.help++;remember(j,'收到 · '+item);stepLife('分享了'+item);bell();talk(j,'谢谢！'+item+'刚好够我撑到下一次休息。')})).join(''):'在咖啡机配一杯饮料，或者去售货机买点吃的。',()=>talk(j))
}
function inviteLunch(j){
 if(state.days&&j===7){
  let s={place:'餐馆',cast:[7],key:'todayMeal'}
  return tableScene(s,(seat,food)=>{
   remember(7,'午饭一起吃了'+food+' · '+seat);lore('tiboMeal');stepLife('和 Tibo 一起吃了'+food)
   sequence([[7,'你刚才那句「'+life().letter+'」，我记住了。'],[-1,'我点了'+food+'。上一次也有人替我留过位置。'],[7,'明天还坐这儿吗？'],[-1,'好。明天见。']],()=>talk(7));mountStage(s)
  })
 }
 let a=rel(j);if(a.them<0)return dialog('重新约时间','上回等你没等到，这次能一起走吗？',[['抱歉，我们现在就去',()=>{a.them=0;remember(j,'为失约道歉');inviteLunch(j)}],['下次再约',()=>talk(j)]],()=>talk(j),crew[j].name)
 dialog('一起午餐','「要现在去吗？吃完还可以回来。」',[[ '靠窗坐',()=>{if(!a.events.includes('一起吃过午餐')){a.you++;a.them++}remember(j,'一起吃过午餐');if(j===7)lore('tiboMeal');stepLife('与 '+crew[j].name+' 分享午餐');scene('echo','玻璃起了一层白雾。我们轮流在窗上画了一张笑脸。',()=>talk(j,'下午见。你留的座位很好。'))}],['再等等',()=>talk(j)]],()=>talk(j))
}
function dream(){
 let a=rel(7)
 dialog('讲起刚才的梦','Tibo　「你说那栋楼还有电？最后你带回来了什么？」',[...[...(hist()?[hist().results.keepsake]:[]),'一张卡片','一段琴声','一句明天见'].map(s=>[s,()=>{remember(7,'梦里带回了'+s);lore('dreamTalk');a.last=3;a.topicMode='topic';a.dream=true;talk(7,'那就把它写下来吧。你愿意让我看，还是只想留给自己？',s)}])],()=>talk(7),'今日 · 虚构对话')
}

const outfits=[
 ['#476d88','#90abc0','#263951','#52352b','#90674c'],
 ['#243336','#577171','#121e25','#352922','#604940'],
 ['#818482','#b9bec2','#444c57','#392a28','#705043'],
 ['#353651','#747493','#24263e','#352329','#644038'],
 ['#e8e2d1','#fff8ea','#a9a2a1','#332126','#764537'],
 ['#26886b','#73b997','#165645','#35282a','#735248'],
 ['#32577c','#94bbcc','#1b3051','#49342e','#86604b'],
 ['#232d39','#516173','#141923','#392722','#73543b']]
function resident(x,y,j,dir,walk,phase,act){

 g.save();g.translate(round(x),round(y));g.scale(1,[1.04,1,1.14,1.07,1,1,1,1.09][j])
 person(0,0,j+4,dir,walk,phase,act,.87);g.restore()
}
function residentProp(o){
 let {x,y,j}=o
 if(o.k==='guest'){
 let act=['type','reach','bend','sit','reach',''][period(j)]
 if(mode!=='home')colleagueSprite(o,j+4);else resident(x,y,j,o.dir||0,o.walk||0,t*6,o.walk?'':act)
 let name=crew[j].name.split(' ')[0];if(j===7)name='Tibo'
 if(!duet?.part||!duet.pair.includes(o))employeeTag(x,y,name)
 if(j!==7)glow(x,y-24,32,'#ffd68824')
 return
 }
 if(o.k==='piano'){
 slab(x-26,y-40,52,39,'#432d2d',ink,'#986848',5);R(x-23,y-37,46,16,'#603e30')
 R(x-22,y-22,44,1,gold);sheet(x-10,y-35,12,13);sheet(x+1,y-35,11,13)
 slab(x-26,y-10,52,6,dark,ink,wood,9)
 for(let k=0;k<16;k++){R(x-24+k*3,y-19,2,8,paperC);if(![2,6].includes(k%7))R(x-22+k*3,y-19,2,5,ink)}
 R(x-14,y-5,28,1,gold)
 }else{
 slab(x-18,y-53,36,53,'#884139',dark,'#d0885c');R(x-15,y-50,29,30,ink)
 for(let k=0;k<12;k++){let a=x-13+k%4*7,b=y-48+Math.floor(k/4)*9;R(a,b,5,7,[gold,mint,'#b95541'][k%3]);R(a,b+2,5,2,paperC)}
 R(x-11,y-13,22,8,ink);R(x+10,y-18,3,3,mint);glow(x,y-30,26,'#61d5df40')
 }
}
function activeEra(){if(hist())return awake()||!flag('power')?'':stamp();return awake()?'':state.life?.era||''}
function visibleEra(o){if(hist())return o.k!=='guest'||present(o.j);return o.k!=='guest'||!activeEra()||crew[o.j].era===activeEra()}
function epochDecor(room){
 if(hist())return yearArt(room)
 let {ox,oy}=room,e=activeEra()
 g.save();g.translate(ox,oy);seed=room.r+45
 if(e==='2015'){
 for(let j=0;j<20;j++){let x=32+27*j,y=12+Math.abs(sin(j*.35))*19;line(x,y,x+27,12+Math.abs(sin((j+1)*.35))*19,dark);for(let n=0;n<8;n++)R(x-5+n/2,y+n,10-n,1,[gold,'#dc7e5d',mint][j%3])}
 for(let k=0;k<33;k++)R(rand()*510+26,168+rand()*127,2,2,pick([gold,mint,'#ce8061']))
 }else if(e==='2020'){
 for(let x of [18,480])for(let n=0;n<3;n++){slab(x+n*18,78-n*5,25,17,wood,dark,'#c69061');R(x+n*18+10,73-n*5,5,12,paperC)}
 }else{
 for(let x of [30,500]){plant(x,96,39,true);glow(x,94,83,'#ffec9065')}
 }
 for(let x of [71,368]){glow(x,65,90,'#ffd48442');txt(x,64,e,paperC,10)}
 if(room.r===({'2015':1,'2020':5,'2023':4})[e]){
 for(let [x,j] of [[83,2],[429,3]])person(x,292,j,j===2?1:-1,0,0,'reach',.45+.4*sin(t*2))
 }
 g.restore()
}
function memorySlides(x,y,w,h){
 let sel=[state.favorite,17,69,87,...sides.filter((_,r)=>sideDone(r)).map(s=>s[2])].filter(i=>i>=0&&i<153)
 if(creditTime<9||!sel.length)return
 let q=(creditTime-9)/6,o=obj(sel[Math.floor(q)%sel.length])
 g.save();g.globalAlpha=Math.min(1,(q%1)*5,(1-q%1)*5);g.translate(round(x+w*.8),round(y+h*.48))
 R(-49,-42,98,89,'#101d29dd');R(-47,-40,94,85,paperC);R(-44,-37,88,68,'#244048');glow(0,-4,40,'#ffbc725e')
 if(project70(Math.floor(q))){g.restore();return}
 prop({...o,x:0,y:26});txt(0,40,playerName().slice(0,5)+' / '+serial(o.i),dark,8);g.restore()
}
function timeline(){
 deskUI('历史残响',()=>'<p>走进旧楼的不同年份。旧楼物品与存档进度共享，人物按所选时期出现。通过日程可以随时返回。</p>'+[['2015','庆生与实验',1],['2020','临别的信',5],['2023','拼桌午餐',4]].map(([era,title,r])=>btn(era+' · '+title,()=>{
 life().era=era;locate(r,285,282);save();scene('echo',era+'　'+title+'　/　虚构场景')
 })).join('')+btn('回到雨夜',()=>{life().era='';save();play()}),roster)
}
function shareDream(j,v){
 let a=rel(j)
 if(/自己|不想|秘密|私密|保密|不愿意|不要|不给/.test(v)){a.dream=false;return talk(j,'那就锁在你自己的备忘录里。连标题也不用告诉我。',v)}
 if(/分享|愿意|可以|给你|一起|好啊/.test(v)){
 a.dream=false;a.you++;a.them++;remember(j,'共享了梦的结尾');life().note=(a.events.slice().reverse().find(x=>x.startsWith('梦里'))||'一场旧楼的梦')+'。明天见。';return talk(j,'我把最后一句抄在了你的备忘录里。去工作台看看？',v)
 }
 a.dream=false;return chatInput(j,v)
}
