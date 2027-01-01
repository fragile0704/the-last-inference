// An album can be carried to a colleague without consuming the day's main encounter.
let carry71=null
function away71(j){
 return !!state.days&&!awake()&&!ruins()&&!present(j)&&(j===3&&!!played('lastmeal')||j===2&&!!played('farewell')||j===6&&state.chapter===6)
}
function former71(){return [3,2,6].filter(away71)}
function choose71(p,again){
 let out=leisure().out!=null
 let peers=visitData72()?leisure().party.slice():company().map(c=>c.j).filter(j=>!out||leisure().out===3||leisure().party.includes(j))
 let m=p[4],former=former71().filter(j=>!peers.includes(j))
 function meet(j){
  if(out)return show71(p,j,again)
  play();carry71={j,id:m.id,day:netDay(),owner:state}
  go(obj(165+j))
  if(mode==='play'&&!route.length){carry71=null;dialog('没能走到身边','对方刚换了位置，走近一点再试。',[],again)}
 }
 block('想给谁看？',()=>'<div class="small71">'+picture(m.id)+'</div>'+
 peers.sort((a,b)=>Number(m.people.includes(b))-Number(m.people.includes(a))).map(j=>btn((out?'给 ':'去找 ')+shortName(j),()=>meet(j),m.people.includes(j)?'active':'')).join('')+
 (former.length?'<p>离开的朋友 · 单独发给对方</p>'+former.map(j=>btn('私发给 '+shortName(j),()=>show71(p,j,again,true))).join(''):'')+
 (!peers.length&&!former.length?'<p>身边暂时没有同事。照片还在，等见面再聊。</p>':''),again,'album71')
}
function meet71(o){
 let c=carry71;carry71=null
 if(c?.owner!==state||!state.days||c.day!==netDay()||o.i!==165+c.j||!present(c.j))return false
 let p=findPrint(c.id);if(!p)return false
 route=[];target=null;speed=0;facing=o.x<state.x?1:-1
 show71(p,c.j,play);return true
}
const replies71=[
 ['你能把这张发我吗？我总把那天和第二天的事记反。','要是能回去五分钟，我会叫大家先别走。有个问题，我那会儿一直没敢问。','我其实只想问，晚上谁有空。那会儿约齐人多容易。','我想了想，那五分钟拿来坐一会儿也挺好。'],
 ['等下，放大一点。不是看我，我想找找当时把手机架在哪儿了。','我换过三次电脑，桌面都摆得一模一样。唯独少了你从旁边伸过来指屏幕的那只手。','我负责架手机，你负责提醒我，按完快门要跑回来。','行，这回我保证不研究支架了。看人。'],
 ['你试着把日期遮住。你觉得，单凭这张，能猜到那是星期几吗？','我刚才居然在等照片里的人动一下。很奇怪，我明知道接下来会发生什么。','我猜你先放下手机，问了一句，刚才有谁闭眼了？','上次你拿它来，我还以为自己记得。现在记住的反而是咱们聊它那天。'],
 ['我有两个版本的记忆。一个是我迟到了，另一个是你们故意把时间说早了。','我都快忘了回去的路怎么走了。倒是那家店，闭上眼还能背出午餐菜单。','有件事我敢打赌。头一个喊饿的肯定是我。','又是这张。上回说到午饭，我后来真绕过去看了一眼。'],
 ['先别发群里，给我看大图。嗯，这样好。没人在忙着找自己。','以前一看合照，我先数谁没来。刚刚数到一半，想起好几个人早就走了。','我想听听你记得的。那天谁都在跟我说话，轮到你，我已经得走了。','上回没看仔细。你别急着往下滑，今天我有空。'],
 ['等一下，我去拿眼镜。开玩笑的，我想多看两秒。','我差点在群里问今晚老地方几点。还好看了一眼日期。','能不能把它洗两份？有一份想贴冰箱上。那里每天都得去。','你那张有多大？我在冰箱上腾了块地方。'],
 ['这张别裁。正经构图总会把最好玩的那一截切掉。','我那阵天天录屏，一段能看三遍。现在最想看的，偏偏是录完以后大家在干嘛。','你要是还记得前后五秒，讲一下。我可以脑补成一小段电影。','我后来试着按你说的顺序拼了一遍。脑子里有声音了。'],
 ['这就是你说的那间办公室？我一直以为会大得多。','你讲起他们来，听着像昨天才一起下班。','要不趁今天人齐，咱们也留一张？','这个我认得。上次你讲到一半就去忙了。']
]
function response71(p,j){
 let m=p[4],log=(m.visits||[]).filter(x=>x.j===j),prev=log.at(-1),on=m.people.includes(j),year=albumYear70(stamp())|| (awake()?2025:0)
 let then=albumYear70(m.date),age=year&&then?year-then:0,lines=replies71[j],event=encountersLog()[m.day],bond=closeness(j)
 let changed=prev&&year>prev.year,other=m.people.find(b=>b!==j&&teamTie(j,b)<0)
 let opening=on?(m.poses?.[j]==='walk'?'我还在跑呢！':m.poses?.[j]==='avoid'?'我那天躲得够远了，你还是拍到了。':'认出来了。'):(m.people.length?'这里有 '+shortName(m.people[0])+'。':'你还拍过这里啊。')
 let detail=lines[2]
 if(event&&event.kind===m.kind&&[event.j,event.b].includes(j))detail=event.j===j?event.dm:otherSide(event)
 else if(other!=null)detail='我跟 '+shortName(other)+' 那时候就不大说话了。你看出来了吧？'
 else if(j===3&&played('rain'))detail=played('rain').value==='把伞借给他'?'我还伞那天，你椅背上本来就有一把。到现在我都没想明白，那天你怎么不拿？':'那天我把外套挂在门口，地上就湿了左边一小块。你是不是湿的右边？'
 else if(j===2&&played('sentence'))detail='你接的那半句，「'+played('sentence').value+'」。我试过换个结尾，念起来还是你那句顺。'
 else if(j!==3&&m.people.includes(3)&&played('lastmeal'))detail='刚才差点就喊 Dario 过来看了。'+(played('lastmeal').meal?'你们最后吃饭那天，他回来还说下回要换个菜。':'那天在门口道别，我没想到一转身就这么久了。')
 else if(m.self===false&&j!==7)detail='镜头里少了你。下回换我拿手机，你过来。'
 let first=age>=2?lines[1]:lines[0]
 let place=m.place||''
 if(j!==7){
  if(m.kind==='rift')first=age?'当时觉得那句话非说不可。现在想想，我连他们在改哪一行都不记得了。':'这张先别往群里发。我们还没把话说完。'
  else if(m.kind==='box')first=age?'我后来搬家，每个箱底都多缠了两圈胶带。就是从那回开始的。':'你居然腾得出手拍照。那本蓝皮的书找着了吗？'
  else if(place.includes('餐馆'))first=age>=2?(j===3?'后来我一个人去过一次。老板问我，还等几位？我说，今天不用拼桌了。':'现在菜单换过两轮了。我们那桌靠着墙，冬天腿边漏风。'):(j===5?'先声明一下，那天我说随便，指的是坐哪儿。不是吃什么。':'看照片还挺安静的。真坐进去，隔着一张桌子都得喊。')
  else if(place.includes('天台'))first=age>=2?'我上次去，门换成往外推的了。还下意识拉了两下。':j===2?'你记不记得，风一停，底下的车声忽然就特别近？':'拍完谁最后下去的？我好像把杯子落上面了。'
  else if(place.includes('夜街'))first=age>=2?'昨天走过那条街，灯都换成白的了。我一直以为是你拍照的时候调了颜色。':'从这儿走到街角就两分钟，我们那晚走了多久？'
  else if(m.kind==='party')first=age>=2?'这首歌我前几天又听到了。刚唱到副歌，手已经在桌子底下打拍子了。':j===1?'拍这张的时候我还在想，等会儿拿手机，千万别把底下那摞书带倒。':'刚站好的时候有人在后面喊再挤挤。我差点坐到桌上。'
  else if(!m.people.length&&!m.self)first=age?'怪了，没拍到人，我倒能想起谁老从这里经过。':'怎么一拍就这么空？刚刚还得侧着身子才能过去。'
 }
 if(prev){
  if(changed){
   opening='上次一起看这张，还是 '+prev.date+'。'
   first=prev.shared?'你当时念给我的那句「'+prev.shared+'」，我后来想过好几回。':prev.choice==='留一份给你'?'你留给我的那一份，我搬家的时候又翻出来了。':lines[3]
   if(prev.line===first)first=lines[1]
   if(year-prev.year>=3&&j===3&&away71(j))first='我算过了。上次咱俩一起看它，到今天，比我当年以为会在那儿待的时间还长。'
   detail=first===lines[1]?lines[2]:lines[1]
  }else if(prev.day===netDay()){opening='嗯，还没收起来？';first=lines[3];detail=prev.shared?'你刚念的那句话，可以再念一遍吗？':lines[2]}
  else{opening='又见面了，老照片。';first=lines[3]}
 }
 if(tenseWeek()&&!away71(j))opening='手机先扣过来一下。……好，没人叫我。'
 if(bond<0&&!prev)opening='我可以看。先说好，今天就咱俩。'
 return {opening,first,detail,year,bond}
}
function show71(p,j,close,remote=false){
 let m=p[4],a=response71(p,j),note=m.note,goBack=remote?()=>mobile('chat',j,close):close
 function finish(choice,share=false){
  let spoken=share?note:'',text=share?'「'+spoken+'」':choice
  let line=share?(a.bond<0?'谢谢你肯念给我听。放心，这句我不会往外说。':j===2?'这句后面，能不能先别落句号？':j===3?'我本来想纠正一个细节。听你念完，算了，我喜欢你记得的版本。':'这句别擦。以后哪怕改了主意，也在旁边另写一行。'):choice==='留一份给你'?'好。我要原来这张，连边都别剪。':a.detail
  let log=m.visits??=[],fresh=!log.some(x=>x.j===j&&x.year===a.year)
  log.push({j,date:stamp(),day:netDay(),year:a.year,line:a.first,choice,shared:spoken,reply:line,remote})
  if(fresh){remember(j,stamp()+' · 一起看了 '+p[0]+' 的照片，'+choice);if(share&&a.bond>=0)rel(j).them++}
  if(remote)messagesFor(j).push(['私下发去 '+p[0]+' 的照片 · '+text,a.opening+' '+a.first+' '+line,m.id])
  save();foley('paper')
  if(remote)return goBack()
  sequence([[-1,text],[j,line]],close,[],close)
 }
 let opts=[['你还记得什么？',()=>finish('你还记得什么？')],['留一份给你',()=>finish('留一份给你')]]
 if(note)opts.unshift(['念给你听',()=>finish('念给你听',true)])
 if(remote){
  block('私发给 '+shortName(j),()=>'<div class="small71">'+picture(m.id)+'</div><p>只发照片，或把背面的字一并发给对方。</p>'+btn('只发照片',()=>finish('只发照片'),'active')+(note?btn('附上背面的字',()=>finish('附上背面的字',true)):''),close,'phone')
 }else{
  sequence([[j,a.opening],[j,a.first]],close,opts,close)
  layer.insertAdjacentHTML('afterbegin','<div class="held71">'+picture(m.id)+'</div>')
 }
}
function mail71(a,day){
 if(a.mailDay!==day){a.mailDay=day;a.mailAt=a.time+5}
 if(a.time<a.mailAt)return
 a.mailAt=a.time+86400
 let j=['letter','after','returnSam'].includes(day)?3:day==='album'||day==='2024.06 · 月初'?2:day==='revisit'?6:-1
 if(j<0||!away71(j))return
 let sent=roll69().letters??={},key=j===2?'afterIlya':day
 if(sent[key])return
 let list=hist().photos.filter(p=>printInfo(p).people.includes(j)||p[4].visits?.some(x=>x.j===j))
 let p=list.find(p=>p[4].visits?.some(x=>x.j===j&&x.shared))||list.at(-1),m=p?.[4]
 let quote=m?.visits?.findLast(x=>x.j===j&&x.shared)?.shared
 let line=j===2?(played('farewell')?.detail?.letter?'刚把你的卡片从书里拿出来。「'+played('farewell').detail.letter+'」我有好好读。':'你知道吗，走到楼下的时候，我真抬头看了一眼灯。'):
 j===6?'旧硬盘里翻出个叫 final_final 的文件夹。猜里面是什么？三秒钟的地板，还有你们在笑。':
 day==='letter'?(played('lastmeal')?.meal?'今天点午饭又报了两个人。店员问另一位是不是还在路上。':'刚才在街口碰见一个人，挥手的样子特别像你。差点追过去。'):
 day==='after'?'听说这几天忙坏了。别光拿咖啡当早饭。还有，你们那家店还开着吗？':'最近消息太多，我就想单独问一句。你睡得还好吗？'
 if(quote&&['letter','album','revisit','2024.06 · 月初'].includes(day))line+=' 还有那句「'+quote+'」。我没忘。'
 else if(m&&day!=='returnSam')line+=' 我翻到 '+m.date+' 那张了，等你有空一起看看？'
 sent[key]={j,id:m?.id,date:stamp(),line}
 whisperRoom(j,line);messagesFor(j).at(-1)[0]='私人来信 · '+stamp();if(m)messagesFor(j).at(-1)[2]=m.id;save()
}
function correspondence71(j,close){
 lounge().private[j]=0;save()
 let again=()=>correspondence71(j,close),rows=messagesFor(j),sent=Object.values(roll69().letters||{}).filter(x=>x.j===j).at(-1)
 let p=sent?.id&&findPrint(sent.id)
 block(shortName(j)+'　/　私人来信',()=>cards72(j,again)+meetMenu72(j,again)+'<div class="post71">'+rows.map(([q,a,id])=>'<div class="bubble mine">'+safe(q)+'</div>'+(id&&findPrint(id)?btn(picture(id),()=>album71(again,{id}),'enclosure71'):'')+'<div class="bubble">'+safe(a)+'</div>').join('')+'</div>'+
 (p?btn('翻出 '+p[0]+' 那张',()=>album71(again,{id:sent.id})): '')+btn('挑照片私发',()=>album71(again,{},j))+field(),close,'phone')
 let box=layer.querySelector('.post71');box.scrollTop=box.scrollHeight;for(let im of box.querySelectorAll('img'))im.onload=()=>box.scrollTop=box.scrollHeight
 bindText(q=>{
  let a=roll69().mailTurns??={},n=a[j]||0;a[j]=n+1
  let lines=j===2?['我正好走到路口。你慢慢说，我等下一盏绿灯。','你那半句话，我到现在也没找出更好的接法。','到家了。我先把这段话抄下来，明天再读一次。']:j===3?['等会儿。我差点把这句回到订餐群里。','我倒是想再去吃一次。咱俩谁先到谁占座？','行，等我下次路过，提前一天跟你说。']:['等我把硬盘接回去。那段视频应该还在。','你要能听见我现在笑多大声就好了。','今天先到这儿？下回传个长点的。']
  let answer=/照片|合影|原图/.test(q)?(p?'我说的就是 '+p[0]+' 这张。点下面那一行能翻到。':'发过来吧。我这儿换了手机，原来的好多都找不到了。'):/晚安|睡了|回头聊/.test(q)?'好，晚安。下次别隔这么久。':lines[n%lines.length]
  rows.push([q,answer]);save();again()
 },'写一条私信')
}
