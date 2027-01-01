// An optional investigation in the present. References into the album stay by id.
const morning73=()=>state.days.morning??={mail:{},unread:[]}
const places73=[
 [155,'挪开窗边的绿萝杯','杯底露出一角蓝纸。','往右推杯子，看看是谁压在茶碟下面的。','cup'],
 [161,'去午餐桌找牛皮纸袋','寄存联的背面画了张桌子。','翻翻纸袋。挑一张带到窗边。','bag'],
 [163,'把纸袋里的东西对着窗光','纸上有两行字叠在一起。','在雨后的窗前慢慢揭开衬纸。','light'],
 [160,'拆开东边桌上的纸鹤','照片袋上印着一只蓝色的鸟。','展平翅膀，找另一半印章。','bird'],
 [158,'回工位听午休前的录音','纸鹤上有你的笔迹。','拖过录音波形，听听入睡前的最后一分钟。','tape'],
 [164,'在留言板放回第九页','你可以把今天也放进去。','去午餐桌旁。也可以先用手机联系旧号码。','ending']
]
function trail73(){
 let m=morning73(),a=places73.find(x=>!m[x[4]])
 return a&&[a[0],'trace',a[1],a[2],a[3]]
}
function marks73(){
 let m=morning73(),id=trail73()?.[0]
 g.save();g.translate(0,1200)
 if(!m.cup){R(174,139,16,5,'#87cddb');R(175,141,9,1,ink)}
 if(!m.bag){slab(134,330,24,5,'#cf9559',wood,'#ecc288',7);line(136,323,145,329,wood);line(145,329,156,323,wood)}
 
 if(m.bird){R(481,139,19,6,paperC);R(484,141,12,1,'#487f96')}
 if(m.ending){if(m.ending==='lunch'){oval(174,330,7,3,ink);oval(174,329,6,3,paperC);oval(174,329,5,2,'#d56a38')}else glow(257,317,36,'#ffcf7888')}
 if(id&&mode==='play'){
  let o=obj(id),x=o.x,y=o.y-1200-37+round(2*sin(t*3))
  glow(x,y,17,'#ffdc8877');for(let i=-4;i<=4;i++)R(x-4+Math.abs(i),y+i,9-2*Math.abs(i),1,ink)
  line(x-2,y,x,y+2,gold);line(x,y+2,x+2,y,gold)
 }
 g.restore()
}
const past73=()=>hist().photos.filter(p=>p[0]!==eras[7][0]&&p[4]?.day!=='wake')
const fold73=()=>subplot().seat?.i===0?'糖纸里那颗螺丝':subplot().seat?'对折的零元小票':'杯底的蓝色寄存联'
const sentence73=()=>played('sentence')?.value||'回头看了一眼'
const badge73=()=>life().letter||'明天见'
function clue73(k){
 let m=morning73(),p=findPrint(m.pic),gift=played('gift')
 switch(k){
 case 'cup':return fold73()+'压出一道深印。寄存联上是我的名字，旁边潦草地写着「午餐桌底下。别让人当外卖拿走了。」'
 case 'bag':return p?safe(printTitle(p))+'。冲印店把相纸粘在了蓝衬纸上。':'袋里没有照片。只有一页旧稿，末尾是我选的那几个字。'
 case 'light':return (p?'夹在照片背面的':'透过稿纸显出来的')+'是张访客证。'+(p?safe(p[0]):'2018')+'，事由「借阅」。从前我天天从这扇门进去，怎么还要人领？右下角，半只蓝鸟。收起纸，在窗前退几步看看。'
 case 'bird':return (gift&&gift.value!=='没送'?'我送出去的是'+safe(gift.value)+'。这只鹤拆开，里面竟是':'展开两翼，里面是')+'今天的借阅单。蓝鸟刚好拼全。「口述史 · 八份，另附空白页一张」。借阅人是我。背面写着：录完记得关麦。'
 case 'tape':return '午休前，我在替人念旧稿。读到「'+safe(sentence73())+'」就睡着了。八份稿子里，谁也没念过工牌上的「'+safe(badge73())+'」。'
 case 'ending':return m.coda+(m.answer?'<br>'+safe(m.answer):'')
 }
}
function link73(){
 if(!state.days||!awake())return ''
 let m=morning73()
 return btn('旧号码'+(m.unread.length?' · '+m.unread.length+' 条回信':''),()=>inbox73(),m.unread.length?'active':'')+btn('午休 · 找到的东西',()=>journal73())
}
function journal73(){
 let m=morning73(),a=trail73()
 block('午休之后',()=> (a?'<p>'+a[3]+'</p>'+btn(a[2],historyGo,'active'):'')+btn('旧号码',()=>inbox73())+Object.entries(m.asked||{}).map(([id,s])=>'<section><b>'+label(+id)+'</b><p>'+safe(s)+'</p></section>').join('')+places73.filter(x=>m[x[4]]).map(([id,, ,,k])=>'<section><b>'+label(id)+'</b><p>'+clue73(k)+'</p></section>').join(''),()=>mobile(),'trace73')
}
function use73(o){
 let a=places73.find(x=>x[0]===o.i)
 if(!a)return false
 let k=a[4],m=morning73()
 if(k==='bag')bag73(Math.max(0,past73().findIndex(p=>p[4]?.id===m.pic)))
 else if(k==='cup'||k==='bird'||k==='light'&&m.bag||k==='tape'&&m.bird&&m.light||k==='ending'&&m.tape)inspect73(k)
 else return false
 return true
}
function oldUse73(k){let id=places73.find(x=>x[4]===k)[0];return btn(({155:'照料绿萝',161:'坐一会儿',158:'打开电脑'})[id]||'看看周围',()=>historyUse(obj(id),true))}
function proof73(p){
 return p?picture(printInfo(p).id):'<div class="script73">散会后，最后一个人走到门边……<br><b>'+safe(sentence73())+'</b><hr>2018　／　试读稿</div>'
}
function bag73(i=0){
 let m=morning73(),list=past73(),p=list[i]
 block('午餐桌下　/　冲印袋',()=>'<div class="bag73">'+proof73(p)+'</div><p>'+(p?safe(printTitle(p))+'　'+(i+1)+' / '+list.length:'一页折起来的稿纸。')+'</p>'+
 (list.length>1?btn('上一张',()=>bag73((i+list.length-1)%list.length))+btn('下一张',()=>bag73((i+1)%list.length)):'')+
 btn('带到窗边',()=>{m.pic=p?printInfo(p).id:null;m.bag=true;save();foley('paper');navigate(163)},'active')+oldUse73('bag'),play,'trace73')
}
function paper73(k){
 let m=morning73(),p=findPrint(m.pic)
 if(k==='cup')return '<div class="slip73">寄 存　/　09<br>'+safe(playerName())+'<br>↙　午餐桌</div><div class="moving73 pot73"><i></i><i></i><i></i><b>╲<br>╱</b></div>'
 if(k==='bird')return '<div class="slip73">'+stamp73()+'口述史　/　08 + 1<br>今日借阅　'+safe(playerName())+'<br>♩　录完关麦</div><div class="moving73 bird73"><i></i></div>'
 return '<div class="bag73">'+proof73(p)+'</div><div class="pass73">'+stamp73()+'<b>VISITOR</b><br>'+(p?safe(p[0]):'2018')+'　／　借阅<br>'+safe(playerName())+'</div><div class="moving73 backing73">冲印留底　/　向右揭开　→</div>'
}
const sounds73=[
 ['12:03:08','纸页翻动。小禾在左边咳了一声。','paper'],
 ['12:03:17','小禾　「你把采访的人名也念出来呀。八个人的事都让你一个人干啦？」','key'],
 ['12:03:29','我的声音　「行，再来。散会后，最后一个人走到门边……」','wind'],
 ['12:03:37',()=> '我　「'+sentence73()+'。」　杯子磕了一下碟沿。','cup'],
 ['12:03:54','Tibo　「睡着了？嘘，先别收。咱们这桌留个位。」','paper'],
 ['12:04:01','椅子拖远了。录音到此为止。','step']
]
function inspect73(k){
 let m=morning73(),tape=k==='tape',end=k==='ending',v=0,stage=-1,auto=tape,elapsed=0
 if(end)return finish73()
 let [title,tip]=({cup:['裂纹绿萝杯','往右挪开杯子'],bird:['桌上的纸鹤','向右摊开翅膀'],light:['雨后的窗','向右揭开衬纸'],tape:['工位　/　未关闭的录音','左右划过声波，或按 → 逐段听']})[k]
 block(title,()=>'<div id="surface73" tabindex="0" role="slider" aria-label="'+tip+'" aria-valuemin="0" aria-valuemax="100">'+(tape?'<div class="wave73">'+Array.from({length:90},(_,i)=>'<i style="height:'+round(9+Math.abs(sin(i*3)*cos(i/8))*86)+'%"></i>').join('')+'</div><b id="time73"></b>':paper73(k))+'</div>'+(tape?'<div id="index73"></div><small>'+tip+'　·　'+btn('暂停回放',()=>{if(v>=1){elapsed=0;shift(0)}auto=!auto;sync()},'listen73')+'</small>':'')+'<p id="tip73">'+tip+'　·　也可以按 →</p><div id="found73" hidden><p>'+clue73(k)+'</p>'+btn('旧号码',()=>inbox73(null,play))+btn('回办公室',play,'active')+'</div>'+oldUse73(k),play,'trace73')
 let el=$('surface73'),start=null,base=0,done=false
 function shift(x){
  v=Math.max(0,Math.min(1,x));el.style.setProperty('--v',v);el.setAttribute('aria-valuenow',round(v*100))
  if(tape){
   let n=Math.min(5,Math.floor(v*5+.01))
   if(n!==stage){
    stage=n;let [time,line,sound]=sounds73[n]
    $('time73').textContent=time;$('tip73').textContent=typeof line==='function'?line():line;foley(sound)
    $('index73').innerHTML=echo73(n)
   }
  }
  if(v>=.99&&!done){
   done=true;m[k]=true;save();if(!tape){foley(k==='cup'?'cup':'paper');$('tip73').textContent='↓　'+(trail73()?.[2]||'已收好')}
   $('found73').hidden=false
  }
 }
 function sync(){if(tape)layer.querySelector('.listen73').textContent=auto?'暂停回放':v>=1?'重新播放':'继续回放'}
 function scrub(x){auto=false;shift(x);elapsed=v*20;sync()}
 if(tape)el.advance73=dt=>{if(auto){elapsed+=dt;shift(elapsed/20);if(v>=1){auto=false;sync()}}}
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);start=e.clientX;base=v;if(tape)scrub((start-el.getBoundingClientRect().left)/el.clientWidth)}
 el.onpointermove=e=>{if(start!=null&&el.hasPointerCapture(e.pointerId))scrub(tape?(e.clientX-el.getBoundingClientRect().left)/el.clientWidth:base+(e.clientX-start)/(.47*el.clientWidth))}
 el.onlostpointercapture=()=>{start=null}
 el.step73=d=>scrub(tape?(stage+d)/5:v+d*.2);shift(0)
}


const visit73=j=>state.days.oldFriends?.visits?.slice().reverse().find(x=>x.cast.includes(j))
function voice73(j){
 let g=played('gift'),v=visit73(j),letter=played('farewell')?.detail?.letter,turn=v?.turns.find(x=>x.j===j)
 if(turn)return '你那次说「'+turn.choice+'」。我记得。那天散了以后，我又绕回去看了一眼。'
 if(v?.group)return '上回聚餐你也在啊。有人把一桌子的外套全抱走了，说要帮忙找车钥匙。'
 if(g?.who===j)return j===2?'等一下。那本书还在。你夹的'+g.value+'掉出来了。刚好翻到那页。':'你给我的'+g.value+'还在。洗衣店从大衣里掏出来的，特地装了个小袋。'
 return [
 '嗨，'+playerName()+'。有空吃饭吗？等下，这句话我上次是不是也发过？',
 fold73()+'？拍个近照给我。尤其是背面。搬东西那天我把清单写在能找到的每一片纸上了。',
 letter?'「'+letter+'」这几个字我能背出来。卡片在家。':sentence73()==='把灯留下'?'你说留灯。我还跟你争，白天为什么要开灯。然后我们俩在天台坐到了晚上。':'我现在还在想。那个走到门边的人，回头看的是谁？',
 played('rain')?.value==='把伞借给他'?'先说好，伞我真还了。挂在椅背上。你要是一直没找到，那我可能挂错了。':'车站那回？我一直觉得你家在那头。后来才知道你陪我走了多远。',
 played('mon')?.value==='说出自己的不安'?'你那天肯把害怕说出来，我挺羡慕的。我去洗手间躲了十分钟。':'我记得你。那周我每次想找地方安静两分钟，你都刚好帮我挡着门。',
 played('party')?.photo?'中间那个位置还是我给你抢的！我有一张废片，你跑进来的时候整个人只剩一条斜线。':'那串灯掉下来的声音我倒是记得。好像有人把一大把钥匙扔在钢琴上。',
 '哈，我搜了下你的名字。硬盘里还真有个文件夹。叫「这次真的最后一版」。'
 ][j]
}
function response73(j,x){
 if(x.ask==='tomorrow')return [
 '12:15？我留半小时。好吧，一小时。',
 '可以。地址给我。顺便把杯子带上，我有防水胶。',
 sentence73()==='把灯留下'?'去。你先走的话……记得留灯。':'行。这回我坐门边。你进来的时候记得回头。',
 played('lastmeal')?.meal?'上次那家店关了。隔壁也有'+(played('lastmeal').food||'午饭')+'，要不要试试看？':'这回进去坐吧。上次站在门口，我连再见都说了两遍。',
 '我订好了。你慢慢来，今天没人催。',
 '终于！我可以带个三脚架吗？我不想再拿书垫相机了。',
 '可以。我先把提醒设上。上一次我把午饭填到了凌晨十二点。'
 ][j]
 if(x.round===2){
  if(x.ask==='photo')return printInfo(findPrint(x.pic)).people.includes(j)?
   ['是我。那件外套还挂在门背后。','我看到了。右边再多留一点就拍到那根接反的线了。','这个角度……相机下面垫过书吧？','这张我也有。奇怪，我那张日期比你早一天。','对。难得拍到我没在看手机。','救命，这表情。我肯定刚要打喷嚏。','放大看了。是我。以前居然有这么多头发。'][j]:
   '我没在里面。你站在镜头后面吗？我记得那天负责拍照的是个来做采访的人。'
  if(!x.known)return '访客证上有个蓝鸟吗？做口述史那拨人来过好几回。抱歉，我有点对不上脸。'
  return ['名单我没找到。倒是日历上每周四都有你的名字。地点写着楼下。','查了下门禁。那批访客证是搬家时补办的。老员工也用过。','稿子里写的是关灯。你说的那个结尾我没告诉过采访的人。',played('lastmeal')?.meal?'午餐卡后来还剩一次。我去问过，店没了。':'我记得我们在门口挥了两次手。可那天的账单上有两份饭。','你当时来借会议室，登记表是我签的。后来那一整周，我都以为你是我们组的。','你等下，我问问。……好，三个人，三种答案。要不要我再找第四个？','翻到原始文件了。作者是你。创建日期……今天早上？'][j]
 }
 if(x.lost)return '号码已停用。消息未送达。'
 if(!x.known)return ['抱歉，能提醒我一下在哪儿认识的吗？','你是来取那箱旧设备的？','我记得那句话。抱歉，写它的人我记不清了。','那阵子总在下雨。你说的是哪次？','你名字我眼熟。邮件里抄送过？','等等，我把你跟另一个人搞混了。','换过手机，通讯录是空的。你哪位？'][j]
 return voice73(j)
}
function inbox73(j=null,close=()=>mobile()){
 let m=morning73(),x=m.mail[j]
 if(m.unread.includes(j)){m.unread=m.unread.filter(i=>i!==j);save()}
 let again=()=>inbox73(j,close)
 function send(ask){
  let lost=!close72(j)&&!visit73(j)&&j===6,known=!lost&&(close72(j)||!!visit73(j)||played('gift')?.who===j||j===3&&!!played('rain')&&closeness(j)>=0||j===2&&!!played('farewell')?.detail?.letter&&closeness(j)>=0)
  x=m.mail[j]??={known,lost,round:0,log:[]}
  x.round++;x.ask=ask;x.wait=2.5+j*.65
  if(ask==='photo')x.pic=m.pic
  if(ask==='tomorrow')m.invited=true
  x.log.push([true,ask==='tomorrow'?'明天中午有空吗？我给你留了个位置。':ask==='photo'?'你见过这张吗？':ask==='pass'?'我找到一张自己的访客证。我那时到底是来干什么的？':'我是'+playerName()+'。还记得我吗？'+['我们以前老说要约饭。','搬家的时候有张清单，你那儿还有吗？','散会后，最后一个人走到门边……',played('rain')?.value==='把伞借给他'?'我借过你一把伞。':'我们一起走过一段夜路。','那周办公室里，大家的手机一直在响。','你还记得那次聚会吗？','旧电脑里的文件还在吗？'][j],ask==='photo'?x.pic:null])
  save();foley('key');again()
 }
 block(j==null?'旧号码　/　今天':shortName(j)+'　/　今天',()=>{
  if(j==null)return '<p>从旧通讯录抄下来的七个号码。消息只在游戏内发送。</p>'+[0,1,2,3,4,5,6].map(i=>btn(shortName(i)+(m.unread.includes(i)?' · 新回信':m.mail[i]?.wait?' · 等待中':m.mail[i]?.lost?' · 未送达':m.mail[i]?' · 已读':''),()=>inbox73(i,close),m.unread.includes(i)?'active':'')).join('')
  return (x?.log||[]).map(([mine,line,id])=>'<div class="bubble'+(mine?' mine':'')+'">'+(id?picture(id):'')+safe(line)+'</div>').join('')+
   (!x?btn('发条消息',()=>send('hi'),'active'):x.wait?'<p>正在投递，可以先回办公室。</p>':x.lost?'':m.ending==='lunch'&&m.witness===j&&!m.invited?btn('约明天午饭',()=>send('tomorrow'),'active'):x.round<2?(m.light?btn('问起访客证',()=>send('pass'))+(m.pic?btn('把照片发过去',()=>send('photo')):''):'<p>等找到更多东西，再来问问。</p>'):'')+btn('回办公室',play)
 },j==null?close:()=>inbox73(null,close),'post73')
 layer.querySelector('.sheet').refresh73={j,close}
}
function tick73(dt){
 let m=state.days.morning
 if(!m||mode!=='play'&&!['trace73','post73','phone'].includes(openPage))return
 if(openPage==='trace73')$('surface73')?.advance73?.(dt)
 for(let [id,x] of Object.entries(m.mail)){
  if(!x.wait||(x.wait-=dt)>0)continue
  let j=+id;x.wait=0;let reply=response73(j,x);if(x.ask==='tomorrow')m.answer=shortName(j)+'　'+reply;x.log.push([false,reply]);m.unread.push(j);save();foley('message')
  let ui=layer.querySelector('.post73')?.refresh73
  if(ui&&(ui.j==null||ui.j===j))inbox73(ui.j,ui.close)
  else if(mode==='play'){bar();hint73(shortName(j)+(x.lost?' · 未送达':' · 旧号码有回信'))}
 }
}
function hint73(s){
 let a=document.createElement('div');a.className='notice73';a.textContent=s;layer.appendChild(a);setTimeout(()=>a.remove(),3400)
}
function finish73(){
 let m=morning73(),p=findPrint(m.ending?m.lastPic:m.pic),known=Object.keys(m.mail).filter(j=>m.mail[j].known&&m.mail[j].log.length>=2).sort((a,b)=>m.mail[b].round-m.mail[a].round||Number(!!visit73(+b))-Number(!!visit73(+a))||closeness(+b)-closeness(+a))[0]
 function put(what){
  m.ending=what;m.witness=known==null?null:+known
  m.lastPic=m.pic;m.coda=what==='lunch'?'我在第九页画了张午餐桌。'+(known!=null?shortName(+known)+' 的名字写在空椅子旁。':'有把椅子空着，谁来谁坐。'):'第九页，'+(p?safe(p[0])+' 的照片':'天台的半页稿纸')+'。旁边是我今天补上的一句话：「'+safe(badge73())+'」。'
  save();foley('paper')
  sequence([[null,m.coda],[7,what==='lunch'?(life().done.tiboMeal?'刚吃完又约？好。明天换家店，我请。':'我去加把椅子。你那位朋友忌口吗？'):'咦？这行字我早上就看过。'],[-1,what==='lunch'?(known!=null?'好久没一起吃过了。得重新问问。':'我还不知道谁会来。'):'哪儿？'],[7,what==='lunch'?'行，那就把菜单发过去。':'你睡着的时候，手一直压着那张工牌。翻过来，背面有个字没干，我拇指上还有印。'],[null,what==='lunch'?'餐桌旁多摆了一副碗筷。楼下传来开门的声音。'+(known!=null?'我打开旧号码，翻到 '+shortName(+known)+' 那一栏。':'')+'':'我低头看自己的手。食指上也有一小块蓝墨水。']],play)
 }
 block('留言板　/　第九页',()=>'<div class="bag73">'+proof73(p)+'</div><p>'+(m.ending?clue73('ending'):(known!=null?shortName(+known)+' 认出了我。':'')+'空页的纸边有八个订书钉孔。把工牌贴上去，刚好遮住自己的名字。')+'</p>'+
 (!m.ending?btn('画一张明天的饭桌',()=>put('lunch'),'active')+btn('贴上旧页，抄下工牌背面',()=>put('badge')):'')+btn('旧号码',()=>inbox73(null,finish73))+oldUse73('ending'),play,'trace73')
}

function ask73(id){
 let m=morning73(),p=findPrint(m.pic)
 let option={
  157:[m.bag,'这袋东西谁送来的？','我去取的。差点没拿回来，店员非要我报出底片上有几个人。',p?'你报了几个？':'可我一张照片也没洗过。',p?'我把你也算进去了。他说，差一个。你后来还去过那家店吗？':'对啊！我说零。他把那袋稿纸给我了。早知道这么简单。'],
  159:[m.bird,'借阅单是你折的？','嗯。怕你再把废纸往碎纸机里塞。','我以前来过这儿吗？','你第一次来采访的时候我给你倒了杯水。你知道杯子漏，伸手就去接。我那会儿才刚把它磕破。'],
  162:[m.light,'能帮我看看这张访客证吗？','先别翻。你看钢印，鸟尾巴断了。','所以呢？','章是我上星期刻的。弄到最后一刀崩了个角。你说旧日期照填，我还以为你开玩笑。'],
  172:[m.tape,'我睡着前在干什么？','拿我当观众。你念了八遍同一天，有一遍我都离职了。','还有一页空着。','你写了。后来你又撕了。纸就在你胸前那个塑料套里，你低头看看。']
 }[id]
 if(!option?.[0])return ''
 let [,ask,a,q,b]=option
 return btn(ask,()=>{
  m.asked??={};m.asked[id]=b;save()
  sequence([[-1,ask],[id===172?7:label(id),a],[-1,q],[id===172?7:label(id),b]],play)
 })
}
function echo73(n){
 let m=morning73(),p=findPrint(m.pic)
 return [
  '试读 08　·　'+safe(playerName())+'　/　自动保存',
  '索引 03　·　2017　'+(played('rain')?.value==='把伞借给他'?'一把伞，第二天挂在椅背上。':'去车站的路。末班车。'),
  '索引 04　·　2018　「散会后，最后一个人走到门边……」',
  '索引 04　·　稿上写着「关灯」。右边空了半行。',
  '索引 06　·　2020　'+(played('lastmeal')?.meal?'两个人。'+safe(played('lastmeal').food||'午饭')+'。':'门口。第二次挥手。'),
  '附页 09　·　'+(p?safe(p[0])+' 的冲印袋':'没填日期的空白稿纸')+'　/　无录音'
 ][n]
}
function stamp73(){
 return '<svg class="stamp73" viewBox="0 0 64 48" aria-hidden="true"><circle cx="32" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 1"/><path fill="currentColor" d="M3 9L30 23L44 4L40 22L54 12L62 17L54 16L40 34L22 37L28 29L11 23L17 21Z"/></svg>'
}

// The photographer kept both exposures. Never invent a second shot for legacy prints.
let glassCache73=null
function glass73(o){
 let m=state.days?.morning
 if(!m?.light)return
 let x=o.x-30,y=o.y-54,near=Math.max(0,Math.min(1,(100-Math.hypot(state.x-o.x,state.y-o.y))/60))
 if(!glassCache73||glassCache73.owner!==m||glassCache73.id!==m.pic){
  let p=findPrint(m.pic),load=url=>{if(url){let a=new Image();a.src=url;return a}}
  glassCache73={owner:m,id:m.pic,photo:load(p?.[2]),empty:load(p?.[4]?.blank)}
 }
 let {photo,empty}=glassCache73
 g.save()
 if(photo?.naturalWidth){
  let h=Math.min(44,round(60*photo.naturalHeight/photo.naturalWidth)),dy=y+round((48-h)/2)
  if(empty?.naturalWidth){g.globalAlpha=.88;g.drawImage(empty,x,dy,60,h)}
  g.globalAlpha=.92*near;g.drawImage(photo,x,dy,60,h)
  g.globalAlpha=.45;R(x+28,y,2,48,ink);line(x+18,y+2,x+4,y+17,'#eef7ec',2)
 }else if(!photo){
  g.globalAlpha=.4+.6*near;R(x+9,y+6,42,35,paperC);R(x+25,y+4,8,5,gold)
  for(let i=0;i<4;i++)R(x+14,y+11+i*4,30-i*2,1,wood)
  txt(x+30,y+35,near>.5?sentence73():'关灯',ink,7)
 }
 g.restore()
}
