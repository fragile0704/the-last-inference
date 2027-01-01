const chapters=['无人值守|Unattended','昨日的同事|Yesterday’s colleagues','尚未完成的实验|Unfinished experiment','午餐时间|Lunch','各自的道路|Different paths','最后一次推理|The last inference','明天见|See you tomorrow','又是普通的一天|An ordinary day']
const tasks=['大厅终端 · 接通四盏灯|Connect the lobby lights','生日卡分蛋糕、查浇水表和杯架，再回终端|Birthday, plants, mugs and terminal','研究区白板连线、演示卡与机器人|Board, demo cards and robot','摆午餐桌、读两种意见与纪念册|Set lunch and compare accounts','在纪念册留言，去服务器拼档案|Leave a letter and restore the server','机房终端 · 找出记录的主人|Identify the author','校时，然后从大厅南门离开|Set the clock and leave','自由活动 · 自选下班|Explore and leave at will']
const recap=['雨把街灯拉成长线。大厅里还有一块屏幕亮着。|Rain stretches the streetlights. One screen is still on.','有人把蛋糕切成十二份，也有人记得把杯柄转向左边。|Twelve slices of cake. A cup turned to the left.','观察、比较、修正。展示错误的那一页，终于保留下来。|Observe, compare, revise. The page with the mistake stays.','两种意见留在同一页。举相机的人也在照片里。|Two views share a page. Even the photographer is in the picture.','告别信留下了。不同的路也有共同的起点。|A letter stays behind.','留下任务的正是我。记住这些平常的日子。|I left myself a reminder.','门外的雨声渐渐变成了敲键盘的声音。|Rain becomes the sound of typing.','他们还在等我吃饭。|They’re still waiting for lunch.']
const sides=[
[3,12,4,'借伞的人|Borrowed shelter','敲两下铃|Ring twice','电梯那头传来两声清响。陈叔把豆浆塞进报纸里，腾出手来接小禾的伞。|Two dings from the lift. Chen wraps the milk in paper to take his daughter’s umbrella.'],
[20,22,18,'第十三趟|Trip thirteen','按下空格|Press Space','屏幕暗下来，玻璃上浮出阿岑的笑脸。盘子边缘那块蛋糕，终于落在夜班的桌上。|The screen goes dark and catches Cen smiling. The last slice lands on the night desk.'],
[38,42,48,'纸尾巴|Paper tail','调好尾巴，按铃|Adjust the tail and test','铃声轻了一点。第一排的孩子们也学着小车，排队转了一个慢慢的弯。|A softer bell. The front row follows the cart in one slow turn.'],
[64,65,55,'没有声音的演示|Silent slides','展开幕布|Unroll the screen','光从小洞穿过。墙上，十二个火柴人一起把手举了起来。|Light through a pinhole. Twelve figures on the wall raise their hands.'],
[69,80,74,'退休宴|Retirement tea','给杯子里的花浇水|Water the cutting','土一点点变深，茶碟接住第一滴水。你把杯柄也转向左边。|Soil darkens. The saucer catches a drop. You turn the handle left.'],
[98,93,97,'两个人的海|A shared sea','把书签夹回去|Replace both bookmarks','两页其实是同一片海的两岸。合起书，两艘船就靠在了一起。|Opposite shores of one sea. Close the book and the boats meet.'],
[103,109,118,'多走十五步|Fifteen extra steps','系上石子，摇响风铃|Tie on the pebble','风铃多了一点重量。通往长椅的路上，一只蜗牛慢吞吞地穿过水洼。|The chime hangs a little lower. A snail crosses a puddle on the way to the bench.'],
[122,131,135,'短短的告别|Short farewell','誊写结束语|Copy the last line','把多余的标签翻过来。三个字刚好写满一行，陈叔读完还赶得上车。|Three words fit on the back of a tag. Time enough to read them and still catch the bus.'],
[138,144,152,'第十三个影子|Shadow thirteen','把贺卡装进画框|Frame the card','透过画框，四点的光慢慢移到相机上。下一位坐在这里的人也会看见。|Four o’clock light travels across the camera. The next person here will see it too.']]
const countLogs=()=>state.seen.filter(i=>i<153&&i%17<6).length,sideDone=r=>flag('s'+r),label=i=>obj(i).a[+opt.en],num=i=>String(i+1).padStart(2,'0'),serial=i=>num(Math.floor(i/17))+'-'+num(i%17)
function targets(){
 if(hist())return eventNow()[1]==='phone'?[]:[eventNow()[0]]
 const pending=list=>list.filter(i=>!seen(i))
 let f=flag
 switch(state.chapter){
 case 0:return [153]
 case 1:{let a=[...(!f('party')?[17]:[]),...pending([17,69,73])];return a.length?[...new Set(a)]:[153]}
 case 2:{let a=[...(!f('board')?[37]:[]),...pending([34,35,36])];return a.length?a:[41]}
 case 3:{let a=[...(!f('lunch')?[70]:[]),...pending([51,52,87])];return a.length?a:[87]}
 case 4:return [...(!f('depart')?[87]:[]),...(!f('restored')?[125]:[])]
 case 5:return [125]
 case 6:return [f('clock')?154:1]
 default:return [life().done.tiboMeal&&life().done.tiboFix&&life().done.toolTalk&&life().done.dreamTalk?179:172]
 }
}
let actions=[],back=null,mainAction,held=null,openPage=''
function btn(title,fn,cls=''){let i=actions.push(fn)-1;return '<button class="'+cls+'" data-n="'+i+'">'+title+'</button>'}
function reset(){carry71=null;groupRefresh=null;stopVisitor();hall.hidden=true;clearInterval(typer);openPage='';actions=[];back=null;mainAction=null;keys={};joy=[0,0];$('nub').style.transform='';touch.hidden=true;hint.hidden=true;hud.innerHTML='';layer.innerHTML='';controls.innerHTML='';roll.hidden=true;caption.hidden=true}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-n]');if(!b)return;unlock();let f=actions[+b.dataset.n];if(f)f()})
function save(k='auto'){return write(k,state)}
function home(){
 reset();mode='home';pose='';let auto=read('auto'),slot=read('manual')
 state=fresh();applyProfile();locate(0,291,264);volume();music(opt.track)
 mainAction=auto?()=>resume(auto):start
 layer.innerHTML='<div class="home"><small>2015 — 今天 &nbsp; / &nbsp; 共同生活 · 7.3</small><h1>The Last<br>Inference</h1><h2>'+L('最后一次推理','THE LAST INFERENCE')+'</h2><div class="row">'+(auto?btn(L('继续','Continue'),mainAction,'active'):'')+btn(L('新游戏','New game'),start,auto?'':'active')+'</div><div class="row">'+btn(L('设置','Settings'),()=>settings(home))+btn('旧版故事',()=>dialog('旧版故事','将开始旧版剧情并覆盖自动存档。手动存档不变。',[['开始旧版',classic],['返回',home]],home))+btn(L('English','中文'),()=>language(home))+'</div><div class="row">'+(slot?btn(L('读取手动档','Load save'),()=>resume(slot)):'')+(read('final')?btn(L('重看片尾','Replay credits'),()=>{state=read('final');credits()}):'')+'</div><small>'+L('非官方同人作品 · 人物与场所均为虚构','UNOFFICIAL FAN WORK · FICTION')+'</small></div>'
}
function start(){nameCard()}
function classic(){
 state=fresh();state.name=playerName();locate(0,288,280);save()
 dialog(pair(chapters[0]),L('「雨还没停，楼里怎么一个人也没有？」<br><br>前台后面，只有一台终端亮着。屏幕上有一条留给你的任务，没有署名。<br><br><b>先去大厅的档案终端，选「修复电路」。</b><br>点左上角的目标或按 Q 会自动走过去。也可以自己走，靠近后点「调查」或按 E。','Only one terminal is lit. Who left you a task with no due date?<br><br>Go to the archive terminal and choose Repair. Click the objective or press Q to walk there, or move with WASD and inspect with E.'),[[L('自己探索','Explore'),play],[L('带我去档案终端','Take me there'),()=>navigate(153)]])
 mainAction=play
}
function resume(s){if(!s.name)return nameCard(structuredClone(s));state=structuredClone(s);applyProfile();locate(s.room,s.x-point(s.room)[0],s.y-point(s.room)[1]);volume();music(opt.track);if(outingsAllowed()&&leisure().out!=null){prepareOffice();walkAround()}else play()}
function play(){if(state.days?.leisure){leisure().meet72=null;leisure().repeat72=null;leisure().out=null;leisure().party=[];leisure().story=false}prepareOffice();if(ac&&mode!=='credits'){if(hist()){if(state.days||awake()||state.chapter===0||opt.manualTrack)music(opt.track);else disc(eras[state.chapter][4])}else if(activeEra())disc(5);else music(opt.track);if(channel)channel.gain.setTargetAtTime(.77,ac.currentTime,.37)}reset();mode='play';pose='';held=null;bar()}
function bar(){
 if(hist()&&mode==='play')return historyBar()
 if(mode!=='play')return
 actions=[]
 let r=state.room,chapter=state.chapter,s=currentStep();hud.dataset.dest=s.room
 hud.innerHTML='<button id="goal" onclick="nextObjective()"><small>'+num(chapter)+' · '+pair(chapters[chapter])+'　/　'+pair(names[r])+'</small><strong>'+s.title+'</strong><span id="quick"></span></button><div>'+btn(L('任务','Tasks'),guide)+btn(L('地图','Map'),()=>mapMenu())+btn(L('同事','Crew'),roster)+btn(L('菜单','Menu'),menu)+'</div>'
 touch.hidden=!opt.pad;$('act').textContent=L('调查','Use')
}
function panel(title,body,close=play,style=''){
 mode='panel';route=[];target=null;speed=0;back=close
 layer.innerHTML='<div class="sheet '+style+'"><h2>'+title+'</h2>'+body+'</div>'
}
function dialog(title,body,choices=[],close=play,tag=playerName()){
 reset()
 if(!choices.length)choices=[[L('继续','Continue'),close]]
 mainAction=choices.length===1?choices[0][1]:null
 panel('<small>'+tag+'</small><br>'+title,'<p>'+body+'</p><div class="row">'+choices.map(([s,f],i)=>btn((choices.length>1&&i<9?'<span class="shortcut" aria-hidden="true">'+(i+1)+'</span>':'')+s,f)).join('')+'</div>',close,'story')
}
function menu(){
 reset();panel(L('暂停','Paused'),'<p>'+currentStep().title+'</p>'+btn(L('继续','Resume'),play,'active')+btn(L('任务','Tasks'),guide)+btn(L('手记','Notes'),journal)+btn('设施',facilities)+btn('同事日程',roster)+btn(L('手动保存','Save'),()=>dialog('SAVE',save('manual')?L('已写入手动存档。','Saved.'):L('浏览器禁止本地存储。','Local storage unavailable.'),[],menu))+(read('manual')?btn(L('读档','Load'),()=>resume(read('manual'))):'')+btn(L('章节回顾','Chapters'),chaptersMenu)+btn(L('设置','Settings'),()=>settings(menu))+btn(L('返回标题','Title'),()=>{save();home()}))
}
function chaptersMenu(){if(hist())return sources(state.chapter,menu);reset();panel(L('章节回顾','Chapters'),recap.slice(0,state.chapter+1).map((s,i)=>'<b>'+num(i)+' '+pair(chapters[i])+'</b><p>'+pair(s)+'</p>').join('')+btn(L('返回','Back'),menu),menu)}
function language(f){opt.en=1-opt.en;write('options',opt);f()}
layer.addEventListener('input',event=>{
 let slider=event.target,k=slider.dataset.audio
 if(k!=='music'&&k!=='fx')return
 opt[k]=slider.valueAsNumber
 slider.nextElementSibling.value=Math.round(opt[k]*100)+'%'
 volume();write('options',opt)
})
function settings(close){
 reset();let again=()=>settings(close),range=(k,s)=>'<p>'+s+'　<input type="range" min="0" max="1" step=".01" value="'+opt[k]+'" data-audio="'+k+'"><output>'+Math.round(opt[k]*100)+'%</output></p>'
 panel(L('游戏设置','Settings'),profileForm()+'<div class="fonts">'+L('文字大小　','Font size ')+['normal','large'].map((k,i)=>btn([L('标准','Normal'),L('大字','Large')][i],()=>{opt.font=k;applyProfile();write('options',opt);again()},opt.font===k?'active':'')).join('')+'</div><hr>'+range('music',L('钢琴','Piano'))+range('fx',L('环境与动作','Ambience & effects'))+tunes.slice(0,4).map((s,i)=>btn(s,()=>{opt.track=i;opt.manualTrack=true;life().era='';music(i);write('options',opt);again()},i===opt.track?'active':'')).join('')+'<hr>'+['mute','sub','pad','run','limit60'].map((k,i)=>btn([L('静音','Mute'),L('声音字幕','Captions'),L('摇杆','Joystick'),L('默认跑步','Always run'),L('锁定 60 帧','Limit to 60 FPS')][i]+(opt[k]?' ✓':' ×'),()=>{opt[k]=!opt[k];volume();write('options',opt);again()})).join('')+btn(opt.manualTrack?'音乐 · 固定选曲':'音乐 · 随剧情',()=>{opt.manualTrack=!opt.manualTrack;write('options',opt);again()})+btn(L('画面缩放 ','Zoom ')+'× '+opt.zoom,()=>{opt.zoom=opt.zoom===1?1.25:opt.zoom===1.25?.8:1;write('options',opt);again()})+btn(L('English','中文'),()=>language(again))+'<hr>'+btn(L('返回','Back'),close,'active'),close,'settings')
 bindProfile()
}
function navigate(i){if(hist()&&i>=165&&i<=172&&!present(i-165))return peopleHere();if(!hist()&&i>=165&&i<172)life().era=crew[i-165].era;play();go(obj(i))}
function mapMenu(r=state.room){
 reset();openPage='map';let goals=targets(),side=sides[r],a=rooms[r].list.filter(visibleEra)
 let dest=i=>btn((goals.includes(i)?'◆ ':seen(i)?'✓ ':'◇ ')+label(i),()=>navigate(i),goals.includes(i)?'active':'')
 let body='<p>'+(hist()?eventNow()[2]+' · '+destination():pair(tasks[state.chapter]))+'</p>'+(hist()&&eventNow()[1]==='phone'?btn('打开手机',()=>mobile(),'active'):goals.map(dest).join(''))+'<hr>'
 if(!awake())body+='<div class="grid">'+layout.slice(0,9).map(v=>btn((v===state.room?'● ':'')+pair(names[v])+' '+rooms[v].list.filter(o=>o.i<153&&seen(o.i)).length+'/17',()=>mapMenu(v),r===v?'active':'')).join('')+'</div><p><b>'+pair(side[3])+(sideDone(r)?' ✓':'')+'</b>　'+side.slice(0,3).map(dest).join(' → ')+'</p>'
 panel(L('地图 · 点物件前往','Map · select an object to walk')+'　'+btn('×',play),body+'<small>'+pair(names[r])+'</small><div class="grid">'+a.map(o=>dest(o.i)).join('')+'</div>'+btn(L('关闭','Close'),play))
}
function journal(){
 reset();openPage='notes';let logs=state.seen.filter(i=>i<153&&i%17<6)
 panel(L('虚构档案','Fictional records')+'　'+logs.length+'/54　'+btn('×',play),'<p>'+L('调查','Inspected')+' '+state.seen.filter(i=>i<153).length+'/153　'+L('故事','Stories')+' '+sides.filter((_,r)=>sideDone(r)).length+'/9</p>'+btn(L('章节回顾','Chapters'),chaptersMenu)+logs.map(i=>btn(serial(i)+' '+label(i),()=>dialog(label(i),obj(i).a[2+opt.en],[],journal,L('虚构档案','FICTION')+' / '+serial(i)))).join('')+'<hr>'+sides.map((s,r)=>sideDone(r)?btn('✦ '+pair(s[3]),()=>dialog(pair(s[3]),pair(s[5]),[],journal)):'').join('')+btn(L('返回','Back'),play))
}
function advance(n){life().era='';state.chapter=n===4&&flag('depart')&&flag('restored')?5:n;save();bell()}
function interact(o){
 if(o&&mode==='play'&&carry71&&meet71(o))return
 if(visit66?.o===o&&$('visitor'))return $('visitor').querySelector('button').click()
 if(!o||mode!=='play'||!visibleEra(o))return
 if(!hist()&&!awake()&&state.chapter>0&&state.chapter<=4){let epoch=({17:'2015',37:'2015',41:'2015',70:'2023',87:state.chapter===4?'2020':'2023'})[o.i];if(epoch)life().era=epoch}
 route=[];target=null;held=o
 let {i,r,k,a}=o
 facing=Math.round(Math.atan2(o.x-state.x,o.y-state.y)*4/Math.PI)
 pose=['bench','sofa','chair'].includes(k)?'sit':['pc','game','keyboard'].includes(k)?'type':o.flat?'bend':'reach';actionTime=1
 if(pose==='type')keysound()
 else if(['bell','chime','button'].includes(k))bell()
 else if(k==='speaker'){fx(784,.4,.06,true);fx(523,.5,.06,true,.2)}
 else fx(o.flat?310:980,.21,.08)
 let wasGoal=currentStep().id===i
 let freshItem=!seen(i)
 if(freshItem)state.seen.push(i)
 save()
 if(hist())return historyUse(o)
 if(state.chapter===1&&[69,73].every(seen))shared(2,'sharedPlant','我们一起查了值班表。那盆绿萝周一归你照顾，周三轮到阿岑。')
 if(i>=165)return devices(o)
 if(i===153)return terminal()
 if(i===154)return exitDoor()
 if(!opt.en&&[157,159,162].includes(i))return officeTalk(i)
 if(i===157)return lunch()
 if(i===125&&[4,5].includes(state.chapter))return server()
 if(i===41&&state.chapter===2&&[34,35,36].every(seen)){if(!flag('board'))return dialog('演示台','先到研究白板完成连线。');disc(6);return puzzle([])}
 let s=sides[r],body=a[2+opt.en],choices=[]
 let finish=()=>{
 if(state.chapter===3&&flag('lunch')&&[51,52,87].every(seen)){let together=shared(4,'sharedLunch','我们一起读了小禾的便签。后排的孩子也能看懂那场演示了。');advance(4);return scene('echo',L(together?'Mira　「你说得对，小禾那一行得留下。我们一起把图补齐吧。」':'小禾　「我也想周五演示。就是想多画几张图，好让后排的孩子也能一起猜。」','“Leave that up. I want to hear her reasons.”\nSomeone makes room for another chair.'))}
 play()
 }
 if(i<153){
 if(s[2]===i&&!sideDone(r)){
 if(seen(s[0])&&seen(s[1]))choices.push([pair(s[4]),()=>sidePuzzle(r,s,finish)])
 else body+='\n\n'+pair(s[3])+'　◇ '+s.slice(0,2).filter(n=>!seen(n)).map(label).join(' · ')
 }
 if([34,35,36].includes(i))body+='\n\n'+L('演示卡已收入手记','Demo cards collected')+'　'+[34,35,36].filter(seen).length+'/3'
 if(i===41&&flag('demo'))choices.push([L('重放演示','Replay'),()=>scene('demo',pair(recap[2]))])
 if(i===125&&state.favorite>=0)body+='\n\n★ '+label(state.favorite)+'　/　'+L('明天见。','See you tomorrow.')
 }
 deviceActions(o,choices)
 if(wasGoal&&!opt.en&&[17,69,73,37,34,35,36,51,52,70,87].includes(i)){
  let j=contactFor(i)
  if(![51,52,87].includes(i)||state.chapter!==3||![51,52,87].every(seen))choices.push(['问问 '+shortName(j),()=>navigate(165+j)])
 }
 choices.push([pose==='sit'?L('起身','Stand'):L('收起','Close'),finish])
 if(!opt.en&&wasGoal&&[17,37,70,1,87].includes(i))body+='<br><br><b>'+missions[state.chapter].find(x=>x[0]===i)[2]+'</b>'
 dialog(label(i),'<canvas id="detail" width="88" height="72" style="position:static;float:right;width:min(23vw,140px);height:auto;margin:0 0 6px 12px;border:1px solid #536266"></canvas>'+body,choices,finish,(i<153?serial(i):playerName())+'　 /　'+(i<153&&i%17<6?L('虚构档案','FICTIONAL LOG')+(freshItem?'　+':''):pair(names[r])))
 let old=g;g=$('detail').getContext('2d');R(0,0,88,72,'#152932');glow(44,40,47,'#d097515f');prop({...o,x:44,y:65});g=old
}
function terminal(){
 let c=state.chapter
 if(!c)return dialog(L('档案终端 · 接通电源','Archive terminal'),L('「这栋楼还留着什么？」\n\n目录里有一项叫「平凡的一天」。<b>先修复电路，才能读取记录。</b>\n\n附件遗失了三个索引。手写的提示是：一次生日、轮流照顾的东西、一只退休的杯子。','“What’s left in here?”\n\nAn Ordinary Day has three missing entries. A birthday, something cared for in shifts and a retired mug.'),[[L('修复电路','Repair'),()=>circuit()],[L('稍后','Later'),play]])
 if(c===1&&flag('party')&&[17,69,73].every(seen))return dialog(L('三份记录已集齐','Three records recovered'),L('把三份记录按时间排好。\n早上给花浇水，中午把蛋糕分掉，下班前洗杯子。\n\n还有一项日程。周五，带会认猫的小车去见孩子们。','Morning watering. Cake for lunch. Wash the cups before leaving.\n\nOne more appointment. Friday, take the cat-spotting cart to meet the children.'),[[L('恢复日程','Restore schedule'),()=>{advance(2);play()}]])
 dialog(L('档案终端','Archive terminal'),currentStep().tip,[['打开电脑',computer],[L('定位线索','Locate'),()=>mapMenu()],[L('返回','Back'),play]])
}
function puzzle(order,wrong=false){
 if(order.length===3){
 if(order.join()!=='34,35,36')return puzzle([],true)
 state.flags.demo=true;let together=shared(5,'sharedDemo','我们保留了小车猜错的那一段。一直没说话的孩子第一个举手了。');shared(6,'sharedPhoto','我们给演示车加了两张照片。孩子一眼就找到了插头。');advance(3)
 return scene('demo',L(together?'John　「幸好你没把这段剪掉。看，第一排那个孩子举手了！」\n「老师，猫尾巴上怎么会有插头？」':'小车又把水壶当成了猫。第一排，一个孩子举起了手。\n「老师，猫尾巴上怎么会有插头？」','Triangle ears. A tail. Cat?\n“Look again!” The kettle bubbles. The cart gives the label back.'))
 }
 dialog(L('演示台 · 排列卡片','Demo · order the cards'),(wrong?L('小车转了半圈。还没看清就改答案了吗？\n','The cart hesitates. Revise before looking?\n'):'')+L('先看见，再找异同。猜错了怎么办？','First look, then find differences. What if we guessed wrong?')+'\n'+order.map(label).join(' → '),[...[36,34,35].filter(i=>!order.includes(i)).map(i=>[[L('观察','Observe'),L('比较','Compare'),L('修正','Revise')][i-34],()=>{fx(600,.2,.08,true);puzzle([...order,i])}]),[L('退出','Back'),play]])
}
function assistant(){
 dialog('LOCAL EXHIBIT　 /　 01',L('档案助手　「今天想找什么？」\n\n屏幕下方贴着小禾的说明。选一个问题，就会翻到对应的答复卡。','Archive guide　“What are you looking for today?”\n\nHe’s instructions say each question turns up a prewritten reply.'),[[L('有人在等我吗？','Is someone waiting?'),()=>reply(0)],[L('你还留着什么？','What did you keep?'),()=>reply(1)],[L('离开','Back'),play]])
}
function reply(n){
 let text=n?L('「一张没拍全的照片，一张借阅卡，和很多次没能准时吃上的午饭。」','“A cropped photograph, a loan card and a great many late lunches.”'):L('「请查阅午餐邀请。桌子拼好了，靠窗的位置也给你留着。」','“See lunch invitations. Tables joined. Your window seat is free.”')
 dialog('LOCAL EXHIBIT　 /　 02',text+'\n\n'+(sideDone(0)?L('一旁的小字还说，陈叔已赶上末班车。','A footnote. Chen caught the last bus.'):'')+L('\n带走哪一页？','\nWhich page will you take?'),[...[17,69,87,...[3,38,53,70,90,104,124,138].filter(seen)].map(i=>[label(i),()=>{state.favorite=i;advance(6);dialog('★ '+label(i),L('「那我先走了。」\n\n最后一张卡片缓缓翻过来。\n\n「明天见。」','“I’ll be going then.”\n\nThe last card turns.\n\n“See you tomorrow.”'))}]),[L('返回','Back'),assistant]])
}
function exitDoor(){
 if(state.chapter!==6||!flag('clock'))return dialog(label(154),L('伞上的水还没滴完。','The umbrella is still dripping.')+'\n'+pair(tasks[state.chapter]))
 dialog(label(154),L('口袋里的那一页纸很轻。门外，街灯一点一点亮了起来。\n离开后将不能步行返回，可先留一份手动存档。','The page weighs almost nothing. Streetlamps come on one at a time.\nYou can keep a manual save before leaving.'),[[L('推开门','Push the door'),()=>{pose='open';facing=0;actionTime=1;fx(140,.9,.22);scene('wake','')}],[L('再逛逛','Stay'),play]])
}
function lunch(){
 let after=sideDone(1)?L('今天有蛋糕。这次我负责给你留一块。','There’s cake. My turn to save you a slice.'):state.favorite===69?L('对了，今天轮到我浇水。','My turn to water the plants today.'):state.favorite===87?L('吃完再拍张照吧。这回用定时。','Photo afterwards? With a timer this time.'):L('你那份还热着呢。','Yours is still warm.')
 dialog(L('阿岑','Cen'),obj(157).a[2+opt.en]+'\n'+after,[[L('先去门口','To the exit'),()=>navigate(179)],[L('我再待一会','Give me a minute'),play]])
}
let sceneDone
function scene(kind,text,done=play){
 if(kind==='echo')disc(5);reset();mode=kind;cut=0;sceneDone=done;pose=kind==='wake'?'open':'';speed=0
 if(kind==='wake'){life().era='';if(ac){rain.gain.setTargetAtTime(0,ac.currentTime,.92);channel.gain.setTargetAtTime(0,ac.currentTime,.85)}}
 else{caption.hidden=false;caption.innerText=text;controls.innerHTML=btn(L('跳过','Skip'),done);back=done;mainAction=done}
}
function wakeTick(dt){
 if(cut>=4&&!awake()){
 state.chapter=7;if(hist())hist().pos=0;life().era='';locate(9,294,231);facing=1;pose='wake';actionTime=.75;volume();save()
 }
 if(cut>4){
 actionTime=Math.max(0,.66-(cut-5)*.29)
 if(Math.floor(cut*2)!==Math.floor((cut-dt)*2))keysound()
 if(cut>5&&cut<6.8&&Math.floor(cut*5)!==Math.floor((cut-dt)*5)){let f=155+Math.random()*65;for(let j of [1,2,3])fx(f*j,.18,.025/j,true)}
 if(opt.sub){caption.hidden=false;caption.innerText=L('〔键盘声，远处有人在商量午饭〕','[Typing. Voices discussing lunch.]')}
 }
 if(cut>=8&&state.days){if(ac)channel.gain.setTargetAtTime(.78,ac.currentTime,2);sequence([[null,"一阵键盘声。桌边那盆绿萝长出了一片新叶。今天的同事 Tibo 正在等你一起吃午饭。"],[7,playerName()+"，醒啦？你手里一直攥着工牌。我本来想叫你吃午饭。"],[-1,"我刚才去了很远的地方。工牌背后写着「"+life().letter+"」。"],...(subplot().seat?[[7,subplot().seat.i?'你怎么还攥着一张零美元的小票？':'你这包糖哪儿来的？怎么一晃就响？'],[-1,'……别往咖啡里放。']]:[]),[7,"你慢慢醒。我去窗边等你。对了，绿萝底下那张蓝纸快泡烂了，你还要吗？"]],play);return}
 if(cut>=8){if(ac)channel.gain.setTargetAtTime(.78,ac.currentTime,2);dialog(playerName(),L('「……我睡了多久？」\n\n工位边，那只裂了缝的杯子里，绿萝刚抽出新叶。\n\nTibo　「醒啦？你刚才说了一句梦话。要聊聊吗？」','“How long was I asleep?”\n\nA fresh leaf in the cracked mug beside my desk.'))}
}
function credits(){
 save();
 reset();loadCredits70();mode='credits';creditTime=0;paused=false;pose='';roll.hidden=false
 write('final',state);locate(9,390,265);volume();music(4)
 let summaries=sides.filter((_,r)=>sideDone(r)).map(s=>[pair(s[3]),pair(s[5])])
 paper.innerHTML=[['The Last Inference',L('最后一次推理','An ordinary afternoon')],['Story & Creative Direction','碎'],['Programming & Procedural Art','OpenAI Codex'],[playerName(),L('带走的一页','A page to keep')+' · '+label(state.favorite)+'\n'+obj(state.favorite).a[2+opt.en]],...(hist()?[['留给后来的人',safe(life().letter||'明天见')]]:[]),['Archive',countLogs()+' / 54　'+L('虚构档案','fictional records')+'\n'+state.seen.filter(i=>i<153).length+' / 153　'+L('看过的物件','objects seen')],...summaries,...(state.days?.morning?.ending?[['第九页',clue73('ending')]]:[]),...(played('farewell')?.detail?.letter?[['那张告别卡',safe(played('farewell').detail.letter)]]:[]),...(state.days?['future','lastmeal','farewell','badge'].map(k=>[played(k).date,safe(played(k).note)]):hist()?hist().log.filter(e=>/展示|交接|告别|副本|研究计划|纪念册/.test(e[1])).map(e=>[e[0],safe(e[2])]):[]),...(state.days?Object.values(subplot()).slice(-3).map(x=>[safe(x.name),safe(x.choice+'　'+x.response)]):[]),...life().mem.filter(s=>!state.days||!hist().log.some(e=>e[2]===s)).slice(0,4).map(s=>['✦',safe(s)]),['Recordings',tracks.map(t=>t[2]).join(' · ')],['Piano','L. van Beethoven · Op. 27 № 2, I\nErik Satie · Gymnopédie № 1\nJ. S. Bach · BWV 988, Aria\nF. Chopin · Op. 28 № 4\nClaude Debussy · Clair de lune'],['Score data · Mutopia Project','Stewart Holmes · CC BY-SA 2.5\nJD Erickson · CC BY-SA 3.0\nEvin Robertson · Magnus Lewis-Smith\nKeith OHara · PD'],['Public references','MIT Technology Review · Harvest Properties\nHaeB · Coolcaesar / Wikimedia Commons\nSan Francisco Business Times\nJake Stangel · San Francisco Standard'],['An unofficial fan work',L('本作与 OpenAI 官方无关。\n人物、记录、情节与建筑布局皆为虚构。','All staff, records, events and layouts are fictional. No official affiliation.')],['明天见','See you tomorrow.']].map(([a,b])=>'<p><b>'+a+'</b>\n'+b+'</p>').join('')
 controls.innerHTML=btn(L('暂停 / 继续','Pause / Resume'),pauseCredits)+btn(L('跳过','Skip'),finishCredits)
 mainAction=pauseCredits;back=finishCredits
}
function pauseCredits(){paused=!paused;if(ac)paused?ac.suspend():ac.resume()}
function finishCredits(){
 if(ac)ac.resume();paused=false;mode='final';reset();locate(9,294,231);speed=0
 layer.innerHTML='<div style="text-align:center;padding:24px;background:#081823ed"><h2>Some ordinary days are worth remembering.</h2><p>有些平凡的日子，也值得被记住。</p>'+btn(L('回主菜单','Main menu'),home)+btn('返回办公室',()=>resume(read('final')))+btn(L('重看','Replay'),()=>{music(opt.track);credits()})+'</div>';mainAction=back=home
}
function tick(dt){
 if(mode==='credits'&&paused)return
 roomTick(dt)
 if(state.days&&awake())tick73(dt)
 deliverPulse(dt)
 t+=dt;actionTime=Math.max(0,actionTime-dt)
 if(openPage==='involved')tickPart(dt)
 else if(mode==='play'){
 updateResidents();spontaneous();move(dt)
 if(Math.floor(t/12)!==Math.floor((t-dt)/12))save()
 if(awake()&&Math.floor(t/3)!==Math.floor((t-dt)/3))keysound()
 }else if(['echo','wake','demo'].includes(mode)){
 cut+=dt
 if(mode==='wake')wakeTick(dt)
 else if(cut>6.5)sceneDone()
 }else if(mode==='credits'){
 creditTime+=dt
 let length=63+5*sides.filter((_,r)=>sideDone(r)).length
 paper.style.top=round(innerHeight-(innerHeight+paper.offsetHeight)*creditTime/length)+'px'
 if(creditTime<7){state.x=390-15*creditTime;state.y=1465+21*creditTime;speed=1;stride+=dt*8;facing=-1}
 if(Math.floor(creditTime/4)!==Math.floor((creditTime-dt)/4))keysound()
 if(creditTime>length)finishCredits()
 }
 cx+=(state.x-cx)*.11;cy+=(state.y-17-cy)*.11
}
let last=0,acc=0,oldCX=cx,oldCY=cy,oldX=state.x,oldY=state.y
function frame(now){
 acc+=Math.min(.1,(now-last)/1000);last=now
 // Use the simulation clock for pacing. Keep fractional time across display refreshes.
 if(opt.limit60&&acc<1/60-.00012){requestAnimationFrame(frame);return}
 while(acc>=1/60-.00012){
  oldCX=cx;oldCY=cy;oldX=state.x;oldY=state.y
  tick(1/60);acc-=1/60
 }
 let a=!opt.limit60&&mode==='play'&&Math.hypot(oldX-state.x,oldY-state.y)<6&&Math.hypot(oldCX-cx,oldCY-cy)<10?1-Math.max(0,acc)*60:0
 if(!$('evening'))draw(cx+(oldCX-cx)*a,cy+(oldCY-cy)*a,state.x+(oldX-state.x)*a,state.y+(oldY-state.y)*a)
 if(mode==='play'){
 let o=route.length?null:near(),v=o?(['guest','artist','friend','worker'].includes(o.k)?L('交谈　','Talk　'):L('调查　','Use　'))+label(o.i)+'  · E':''
 let verb=o&&['guest','artist','worker','friend'].includes(o.k)?L('交谈','Talk'):L('调查','Use')
 let quick=$('quick'),instruction=route.length?L('点击停止','Stop')+(target?' · '+label(target.i):''):L('点击前往','Go to')+' · '+hud.dataset.dest
 if(!route.length&&state.days&&sideNow())instruction=$('visitor')?'E 接话 · 日记':visit66?shortName(visit66.o.j)+' 在找你 · 日记':'自由走走 · 日记'
 if(!route.length&&inReach69()&&!$('visitor')){o=duet;v='参与 · '+scene69(duet.kind)[0]+'　E';verb='参与'}
 if(quick&&quick.textContent!==instruction+'　Q')quick.textContent=instruction+'　Q'
 if($('act').textContent!==verb)$('act').textContent=verb
 if(hint.textContent!==v)hint.textContent=v
 if(hint.hidden===!!o)hint.hidden=!o
 let sub=opt.sub&&t%15<2.8&&!o
 if(caption.hidden===!!sub)caption.hidden=!sub
 if(sub){let text=awake()?L('〔交错的键盘声〕','[Typing]'):state.room===7?L('〔风扇低鸣〕','[Fans humming]'):L('〔雨声〕','[Rain]')
 if(caption.textContent!==text)caption.textContent=text}
 }
 requestAnimationFrame(frame)
}
document.addEventListener('keydown',e=>{
 if(openPage==='trace73'&&$('surface73')&&['ArrowRight','ArrowLeft'].includes(e.code)){e.preventDefault();$('surface73').step73(e.code==='ArrowRight'?1:-1);return}
 if(openPage==='finder')return lensKeys70(e)
 if(e.code==='KeyC'&&state.days&&!e.repeat&&mode==='play')return finder70(null,play)
 if(openPage==='involved'&&duet?.part?.option?.[1]==='carry'&&duet.part.phase==='perform'){
  let vec=({KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0],KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1]})[e.code]
  if(vec){e.preventDefault();setDown(state.x+vec[0]*40,state.y+vec[1]*40);return}
 }
 if(openPage==='closeup'&&e.target.matches('input')&&e.code==='Enter'){e.preventDefault();mainAction?.();return}
 if(e.code==='KeyH'&&state.days&&!e.repeat&&!e.isComposing&&!e.target.matches('input,textarea')&&(mode==='play'||openPage==='stroll')){openRoom(openPage==='stroll'?walkAround:play);return}
 if(openPage==='stroll'){
  if(/^Digit[1-4]$/.test(e.code)&&outsideView?.s.groupChoice?.(+e.code.slice(-1)-1)){e.preventDefault();return}
  if(outsideView?.s.partnerDance&&['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();if(!e.repeat)outsideView.s.danceKey(['KeyD','ArrowRight'].includes(e.code));return}
  if(['KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){if(outsideView?.s.circle)outsideView.s.leaveGroup();keys[e.code]=1;e.preventDefault();return}
  if(e.code==='KeyE'||e.code==='KeyQ'){e.preventDefault();if(!e.repeat)e.code==='KeyE'?outsideView.use():outsideView.next?.();return}
 }
 if(openPage==='evening'&&['KeyA','KeyD','ArrowRight','ArrowLeft'].includes(e.code)){keys[e.code]=1;e.preventDefault();return}
 if(e.target.matches('a,summary')&&['Space','Enter'].includes(e.code))return
 if(e.target.matches('input,textarea,select')&&e.code!=='Escape')return
 if(e.isComposing)return
 if(openPage==='piano'&&e.code.startsWith('Key')){
 let n='AWSEDFTGYHUJK'.indexOf(e.code.slice(3));if(n>=0){e.preventDefault();if(!e.repeat)$('keys').children[n].click();return}
 }
 unlock();if(e.repeat)return
 if((openPage==='guide'&&e.code==='KeyG')||(openPage==='map'&&e.code==='KeyM')||(openPage==='notes'&&e.code==='KeyJ')){play();return}
 if(mode==='panel'&&/^Digit[1-9]$/.test(e.code)){let b=Array.from(layer.querySelectorAll('.window button[data-n],.sheet button[data-n],.speech button[data-n],.joinScene button[data-n]')).filter(el=>el.getClientRects().length&&!el.disabled)[Number(e.code.slice(-1))-1];b?.click();return}
 if(mode!=='play'&&e.code.startsWith('Arrow')){
 let choices=[...document.querySelectorAll('button[data-n]')].filter(b=>b.getClientRects().length&&!b.disabled)
 if(choices.length){
 e.preventDefault();let index=choices.indexOf(document.activeElement)
 choices[(index<0?0:(index+(e.code==='ArrowUp'||e.code==='ArrowLeft'?-1:1)+choices.length)%choices.length)].focus()
 }
 return
 }
 if(mode!=='play'&&e.target.matches('button[data-n]')&&['Space','Enter','KeyE'].includes(e.code)){e.preventDefault();e.target.click();return}
 if(['Space','Enter','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()
 if(mode==='play'){
 keys[e.code]=1
 if(['KeyE','Enter','Space'].includes(e.code))useNearby()
 if(e.code==='KeyQ')nextObjective()
 if(e.code==='KeyG')guide()
 if(e.code==='KeyR')roster()
 if(hist()&&e.code==='KeyP')mobile()
 if(state.days&&pageKey()!=='boot'&&e.code==='KeyT')timelineUI()
 if(e.code==='KeyF')facilities()
 if(e.code==='Escape'){if(route.length)stopWalking();else menu()}
 if(e.code==='KeyM')mapMenu()
 if(e.code==='KeyJ')journal()
 }else if(e.code==='Escape')back?.()
 else if(['Space','Enter','KeyE'].includes(e.code))mainAction?.()
})
document.addEventListener('keyup',e=>delete keys[e.code])
window.addEventListener('blur',()=>{keys={};joy=[0,0];if(mode==='play')save()})
window.addEventListener('pagehide',()=>{if(mode==='play'||openPage==='stroll')save()})
view.onpointerdown=e=>{
 if(mode!=='play')return
 unlock()
 let x=cameraX+vw*(e.clientX/innerWidth-.5),y=cameraY+vh*(e.clientY/innerHeight-.5)
 let o=objects.filter(o=>visibleEra(o)&&(o.r===9)===awake()&&Math.abs(o.x-x)<o.w/2+9&&o.y-y<64&&o.y-y>-7).sort((a,b)=>Math.hypot(a.x-x,a.y-y-23)-Math.hypot(b.x-x,b.y-y-23))[0]
 if(inReach69(180)&&duet.pair.some(w=>Math.abs(x-w.x)<15&&y>=w.y-46&&y<w.y+6))return stepIn()
 if(o&&dist(state,o)<58)interact(o);else if(o)go(o);else if(free(x,y))go(null,x,y)
}
stick.onpointerdown=e=>{unlock();stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
stick.onpointermove=e=>{if(!stick.hasPointerCapture(e.pointerId))return
 let a=stick.getBoundingClientRect(),x=e.clientX-a.left-54,y=e.clientY-a.top-54,m=Math.max(32,Math.hypot(x,y))
 joy=Math.hypot(x,y)<7?[0,0]:[x/m,y/m];$('nub').style.transform='translate('+joy[0]*32+'px,'+joy[1]*32+'px)'}
stick.onlostpointercapture=()=>{joy=[0,0];$('nub').style.transform=''}
$('act').onclick=hint.onclick=()=>{unlock();useNearby()}
startAlbum71()
const puzzles=[
 ['一下请帮忙，两下送豆浆。报纸里还裹着热气。|Once for help, twice for soy milk. The paper is still warm.','按铃|Ring','等一等|Wait','再按一次|Ring again','02'],
 ['把蛋糕送给夜班。每走一格，避开下一排的叉子。|Deliver cake to the night shift. Avoid the fork in each row.','向左|Left','往前|Ahead','向右|Right','20102'],
 ['把尾巴移到两只铃铛中间，再试着转弯。|Align the tail between the bells, then try a turn.','左移|Left','右移|Right','转弯|Turn','112'],
 ['孩子们说月亮应该从左边升起来。先拉上帘子，关灯，再打开投影。|Moonrise on the left. Draw the curtain, dim the lights and start the projector.','投影|Project','窗帘|Curtain','灯光|Light','120'],
 ['根须够不到水。先垫好茶碟，浇两次，再把背光的那一面转过来。|Set the saucer down. Water twice, then turn the shaded leaves.','浇水|Water','转盆|Turn','放茶碟|Saucer','2001'],
 ['页码 42 和 43。在书页间移动，找到并标记这两页。|Find and mark pages 42 and 43.','翻回|Back','书签|Mark','翻页|Forward','22121'],
 ['风从长管吹向短管，又从最短的那根折回来。让它唱出五个音。|Wind travels from the longest tube to the shortest and back. Play five notes.','短|Short','长|Long','中|Middle','12021'],
 ['陈叔赶车，只来得及读三个字。把它们按告别时的顺序排好。|Make a three-word farewell before the bus arrives.','见|tomorrow','明|See','天|you','120'],
 ['画框里有三层。把最远的放在最底下。|Build the picture in three layers, from the farthest to the nearest.','人群|Friends','举相机的手|Camera','远处的窗|Window','201']
]
function sidePuzzle(r,s,finish,seq='',message=''){
 let p=puzzles[r],answer=p[4],won=seq===answer
 const done=()=>{state.flags['s'+r]=true;if(r===4)state.flags.green=true;if(r===1||r===7)keysound();else bell();save();scene('echo',pair(s[5]),finish)}
 function choose(i){
 let next=seq+i
 if(r===6)fx([784,440,587][i],1.7,.095,true);else if(r===0)bell();else fx(330+i*110,.29,.07,true)
 if(!answer.startsWith(next))return sidePuzzle(r,s,finish,'',L('再试一次。','Try again.'))
 sidePuzzle(r,s,finish,next)
 }
 let choices=won?[[L('收好这段回忆','Keep this memory'),done]]:p.slice(1,4).map((s,i)=>[pair(s),()=>choose(i)])
 choices.push([L('稍后','Later'),finish])
 dialog(pair(s[3]),'<canvas id="puzzleArt" width="220" height="66" style="position:static;width:min(100%,440px);height:auto;display:block;margin:auto"></canvas>'+pair(p[0])+'\n<small>'+('◆ '.repeat(seq.length)+'◇ '.repeat(answer.length-seq.length))+'　'+message+'</small>',choices,finish,'✦　'+pair(names[r]))
 let old=g;g=$('puzzleArt').getContext('2d');R(0,0,220,66,'#10252c')
 let n=seq.length
 seed=22
 if(r===1){
 let lanes=[1,2,1,1,0,1]
 for(let j=0;j<=5;j++)for(let k=0;k<3;k++){
 let x=25+j*34,y=11+k*20
 R(x-14,y-8,28,17,'#203c40')
 if(j&&lanes[j]!==k){for(let z=-3;z<=3;z+=3)R(x+z,y-6,1,6,edge);R(x-3,y,7,2,edge);R(x,y,1,7,edge)}
 if(j===n&&k===lanes[n]){slab(x-7,y,14,6,'#de9270',wood,paperC,4);R(x-1,y-7,4,4,'#e06e57')}
 }
 }else if(r===2){for(let a of [96,124]){oval(a,18,8,6,gold);R(a-10,23,20,2,wood)}
 line(110,44,Math.min(110,72+19*n),26,mint,3);slab(95,45,31,16,edge,ink,paperC);R(100,49,20,6,ink);R(102,51,3,2,mint);R(115,51,3,2,mint)
 }else if(r===5){
 let page=[40,41,42,42,43,43][n]
 for(let j=0;j<2;j++){sheet(52+j*59,11,57,46);R(69+j*59,22,25,20,paperC);txt(81+j*59,36,String(page+j),ink,13)}
 if(n>=3)R(57,6,5,21,'#ad5145');if(n===5)R(151,6,5,21,'#ad5145')
 }else if(r===6){for(let i=0;i<3;i++){R(78+30*i,4,1,10,edge);slab(72+30*i,15,12,[20,44,32][i],+seq.at(-1)===i?gold:edge,wood,paperC)}}
 else if(r===7){for(let j=0;j<3;j++){R(18+j*64,13,57,39,'#244649');if(j<n){g.font='14px sans-serif';g.textAlign='center';g.fillStyle=gold;g.fillText(pair(p[+seq[j]+1]),46+j*64,38)}}}
 else if(r===8){R(54,4,112,58,wood);R(58,8,104,50,ink);if(n)pane(64,10,91,40,true);if(n>1)for(let j=0;j<4;j++)person(78+j*21,57,j);if(n>2){slab(94,42,32,19,ink,dark,edge);oval(110,51,8,8,edge);oval(110,51,6,6,ink)}}
 else if(r===3){pane(64,8,96,44,false);if(n)R(60,4,104,58,n>1?'#152032':'#a48570');if(n===3){oval(82,20,9,9,gold);for(let j=0;j<6;j++){let x=74+j*14;oval(x,36,3,3,paperC);R(x,40,1,10,paperC);line(x,42,x+4,36,paperC);line(x,49,x-3,54,paperC);line(x,49,x+3,54,paperC)}}}
 else if(r===4){if(n)oval(110,56,19,4,edge);plant(110,54,30,n>2);for(let j=1;j<n;j++)oval(83+j*9,13,1,3,mint)}
 else{prop({...obj(4),x:110,y:58});if(n)for(let j=0;j<n;j++)line(124+j*6,22,130+j*7,14,gold,2);if(n===2)prop({...obj(3),x:49,y:60})}
 g=old
}

// Build one room per idle period before the first crossing.
function warmRooms(){
 const room=rooms.find(r=>!r.can)
 if(!room)return
 roomArt(room)
 queueRoom()
}
function queueRoom(){
 if(window.requestIdleCallback)requestIdleCallback(warmRooms)
 else setTimeout(warmRooms,80)
}
queueRoom()
