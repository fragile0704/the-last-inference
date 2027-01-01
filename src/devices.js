function facilities(){
 let list=awake()?[158,175,176,177,178,155,161,172,179]:[153,18,37,71,173,174,125,74,76,83,1,154]
 deskUI('设施 · '+life().coins+' 枚代币',()=>'<div class="grid">'+list.map(i=>btn(label(i)+'<br>'+pair(names[obj(i).r]),()=>navigate(i))).join('')+'</div><p>到达物件后，选择操作。可重复游玩。</p>'+btn('同行日程',roster)+btn('录音索引',library),play)
}
function deviceActions(o,out){
 let i=o.i,k=o.k,l=life()
 if(k==='pc'||k==='game'||k==='keyboard')out.push(['打开电脑',computer])
 if(i===18||i===77||i===142)out.push(['街机挑战',()=>arcade()])
 if(i===37||i===55)out.push(['使用白板',board])
 if(i===71)out.push(['冲咖啡',coffee])
 if(i===125||i===119||i===121||i===132)out.push(['档案服务器',server])
 if(k==='plant'||k==='pot')out.push(['浇水',()=>water(i)])
 if(k==='lamp'||k==='light')out.push([l.lights[i]?'开灯':'关灯',()=>{l.lights[i]=!l.lights[i];stepLife(label(i)+(l.lights[i]?' · 熄灭':' · 点亮'));fx(620,.14);play()}])
 if(i===1)out.push(['校准时钟',clockGame])
 if(i===17)out.push(['生日聚会',birthday])
 if(i===70||i===161)out.push(['摆午餐桌',lunchTable])
 if(i===87)out.push(['留下告别信',farewell])
 if(i===50||i===20||i===139)out.push(['整理桌面',tidy])
 if(i===10||i===126)out.push(['修复灯路',circuit])
}
function devices(o){
 if(o.j>=0)return talk(o.j)
 switch(o.i){case 173:case 177:return piano();case 174:case 178:return vending();case 175:return coffee();case 176:return board();case 179:return leaveToday()}
}
function complete(key,text,next=play){
 let l=life();if(!l.done[key])l.coins++
 lore(key);stepLife(text);bell();dialog('✓ '+text,'已记入回忆相册。'+(next===play?'<br><b>接下来　'+currentStep().title+'</b> · '+currentStep().room:'')+'',[],next,'ARCHIVE　/　'+clockLabel())
}
function computer(){
 let l=life()
 deskUI(playerName()+'　/　工作台',()=>'<div class="screen">LOCAL　 '+clockLabel()+'　 ● OFFLINE<br>未完成　'+(hist()?eventNow()[2]:pair(tasks[state.chapter]))+'<br>已归档 '+countLogs()+'　/　54</div><div class="grid">'+[['▤ 文件夹',folders],['✉ 内部邮件',mail],['▸ 模型沙盒',modelLab],['◇ 共同调试',()=>debugGame(awake()?7:-1)],['▦ 整理桌面',tidy],['◉ 员工街机',()=>arcade()],['◌ 档案助手',bot],['☷ 今日待办',()=>mapMenu()],['✧ 备忘录',memo]].map(([s,f])=>btn(s,f)).join('')+'</div>',play,'INTRANET　/　模拟桌面')
}
function folders(r=-1){
 deskUI('~/ '+playerName()+' / '+(r<0?'':pair(names[r])),()=>r<0?names.slice(0,9).map((s,k)=>btn('▤ '+pair(s),()=>folders(k))).join(''):rooms[r].list.filter(o=>o.i<153&&o.i%17<6).map(o=>seen(o.i)?btn(label(o.i),()=>dialog(label(o.i),o.a[2+opt.en],[],()=>folders(r),'虚构档案')):btn('◇ '+label(o.i),()=>awake()?dialog('未恢复','旧楼里没有收录这一页。',[],()=>folders(r)):navigate(o.i))).join(''),r<0?computer:()=>folders())
}
function mail(){
 deskUI('收件箱',()=>[['小禾 · 领取餐具','你能帮我留两杯茶吗？'],[playerName()+' · 稍后提醒','任务没有截止日期。记住第一次一起工作的人。'],[awake()?'Tibo · 第九格':'阿岑 · 第九格','只有八个位置，日志怎么会出现第九格？']].map(([s,q],i)=>btn((life().done['mail'+i]?'✓ ':'✉ ')+s,()=>{deskUI(s,()=>'<p>'+q+'</p><p>'+safe(life().done['mail'+i]||'')+'</p>'+field(),mail);bindText(v=>{life().done['mail'+i]=v;keysound();stepLife('回信 · '+s);mail()},'给对方留言')})).join(''),computer)
}
function memo(){deskUI('我的备忘录',()=>'<p>'+safe(life().note||'')+'</p>'+field(),computer);bindText(v=>{life().note=v;keysound();save();memo()},'写下想记住的事')}
function modelLab(){
 deskUI('模型沙盒',()=>'<p>演示规则 · 根据输入词与已发现档案的重合度检索，不联网。</p>'+field()+'<div class="screen" id="result">试试「生日」「咖啡」或「雨伞」。</div>',computer)
 bindText(v=>{
 let rows=state.seen.filter(i=>i<153).map(i=>[i,[...new Set(v.toLowerCase())].filter(c=>data[i].slice(0,4).join('').toLowerCase().includes(c)).length]).sort((a,b)=>b[1]-a[1])
 $('result').textContent=rows.filter(x=>x[1]).slice(0,3).map(([i,n])=>label(i)+' · '+n+'\n'+data[i][2+opt.en]).join('\n')||'没有足够证据。先在楼里找些记录。'
 life().query=v;keysound();save()
 },'检索已发现的物件')
}
function debugGame(j=-1,value='≤'){
 let leave=j<0?computer:()=>talk(j)
 deskUI('成对调试 · 第九格',()=>'<p>'+(j===7?'Tibo　「下标从零开始。最后允许访问哪个位置？」':'八个槽位，第九次访问会越界。')+'</p><div class="screen">for i = 0　while i '+safe(value)+' 8<br>　draw(slot[i])<br>　i += 1<br><span id="testline"></span></div>'+['<','≤','>'].map(s=>btn(safe(s),()=>debugGame(j,s),s===value?'active':'')).join('')+btn('运行测试',()=>{keysound();let ok=value==='<';$('testline').textContent=ok?'▣ ▣ ▣ ▣ ▣ ▣ ▣ ▣  PASS':value==='≤'?'▣ ▣ ▣ ▣ ▣ ▣ ▣ ▣ ✕　越界':'空循环 · 0 格'
 if(ok){if(j===7&&!life().done.tiboFix){let a=rel(7);a.you++;a.them+=2;a.help++;remember(7,'一起修好了第九格');lore('tiboFix')}
 complete('debug','测试通过 · 八个格子',leave)}
 }),leave,'SIMULATION　/　虚构程序')
}
function tidy(arr=[2,0,3,1],pick=-1){
 let names=['一 · 便签','二 · 报表','三 · 照片','四 · 日历']
 deskUI('整理桌面',()=>'<p>点选两叠交换位置，按编号从小到大归位。</p><div class="tiles">'+arr.map((v,k)=>btn(names[v],()=>{
 fx(440+k*90,.17,.1,true)
 if(pick===-1)return tidy(arr,k)
 ;[arr[pick],arr[k]]=[arr[k],arr[pick]]
 if(arr.join('')==='0123')return complete('tidy','桌面整理完毕')
 tidy(arr)
 },k===pick?'active':'')).join('')+'</div>')
}
function circuit(bits=[1,0,1,1]){
 deskUI('旧楼 · 接通四盏灯',()=>'<p>每个开关同时切换自己和左右相邻的灯。让四盏全亮。</p><div class="tiles">'+bits.map((v,k)=>btn((v?'☀':'○')+' '+(k+1),()=>{
 fx(220+k*70,.23,.08,true);bits=bits.map((b,i)=>Math.abs(i-k)<=1?1-b:b)
 if(bits.every(Boolean)){if(!state.chapter)shared(1,'sharedLight','我们一起接通了大厅的灯。那台终端终于能读出记录了。');state.flags.power=true;if(!state.chapter)advance(1);return complete('light','电力恢复 · 时钟走了一格')}
 circuit(bits)
 },v?'active':'')).join('')+'</div>'+btn('重置',()=>circuit())+'<details><summary>需要提示？</summary>先重置，再按 3、4。开关的数字从左往右排。</details>',play,'POWER　/　虚构灯路')
}
function birthday(pieces=[]){
 let people=['小禾','阿岑',playerName(),'夜班']
 deskUI('生日 · 最后一块',()=>'<p>最后四份，先分给屋里三个人，再给夜班装盒。</p><div class="tiles">'+people.map((s,i)=>btn((pieces.includes(i)?'◩ ':'◇ ')+s,()=>{
 if(pieces.includes(i))return
 if(i===3&&pieces.length<3)return dialog('奶油要化啦','先分给屋里的人吧。',[],()=>birthday(pieces))
 pieces.push(i);bell()
 if(pieces.length<4)return birthday(pieces)
 state.flags.party=true;let together=shared(0,'sharedCake','我们一起把最后一份蛋糕送给了夜班同事。阿岑说，这是他过得最自在的一次生日。');stepLife('生日 · 留给夜班的蛋糕');scene('echo',together?'Sam　「说好了你分我装。最后一份我已经送到值班桌了，谢谢你搭把手！」':'阿岑　「谢谢你们没唱生日歌。这样，我就能和每个人都聊几句了。」')
 },pieces.includes(i)?'active':'')).join('')+'</div>',play,'2015　/　虚构残响')
}
function lunchTable(set=[]){
 let guests=['小禾','阿岑','许桥',playerName()]
 deskUI('午餐时间',()=>'<p>依次入座。你靠左窗，阿岑坐你旁边。小禾想坐最右。</p><div class="screen">窗　'+guests.map((_,k)=>guests[set[k]]||'▢').join('　')+'　门</div>'+guests.map((s,i)=>set.includes(i)?'':btn(s,()=>{
 set.push(i);fx(520,.2)
 if(set.length<4)return lunchTable(set)
 if(set.join('')!=='3120')return dialog('这边再挪一下','看看大家留的座位要求。',[],()=>lunchTable())
 state.flags.lunch=true;stepLife('午餐桌 · 凑齐四个人');scene('echo','阿岑　「'+playerName()+'，汤刚端上来。你的杯柄朝左，给你放好了。」',()=>{if(state.chapter===3&&[51,52,87].every(seen))advance(4);play()})
 })).join('')+btn('重新排',()=>lunchTable()),play,'2023　/　虚构残响')
}
function farewell(){
 deskUI('留下告别信',()=>'<p>有人在搬空书架。写一句想留给下一位读者的话。</p>'+field()+btn('「下次见面，一起吃饭。」',()=>post('下次见面，一起吃饭。')),play,'2020　/　虚构残响')
 function post(v){life().letter=v;state.flags.depart=true;let together=shared(3,'sharedLetter','我们一起收了最后一箱书。你把信夹在了合照那一页。');stepLife('告别 · '+v);scene('echo',together?'Dario　「就放在这页吧。下一个翻到合照的人，会知道我们是谁。」':'我把信夹在合照旁边，合上纪念册。庭院那边，有人向我挥了挥手。',()=>{if(state.chapter===4&&flag('restored'))advance(5);play()})}
 bindText(post,'写一句道别')
}
function server(order=[2,0,1],chosen=-1){
 let l=life(),labels=['相识','共事','道别']
 deskUI('档案服务器',()=>'<div class="screen">POWER　'+(flag('power')?'ON':'STANDBY')+'　 LOG '+countLogs()+'/54\nRESTORE　'+(flag('restored')?'100%':'待整理')+'　·　'+clockLabel()+'</div><p>按时间从左到右排列。依次点击两个碎片交换。</p><div class="tiles">'+order.map((n,k)=>btn(labels[n],()=>{
 keysound();if(chosen<0)return server(order,k)
 ;[order[k],order[chosen]]=[order[chosen],order[k]];server(order)
 },chosen===k?'active':'')).join('')+'</div>'+btn('恢复档案',()=>{
 if(order.join('')!=='012')return dialog('顺序不符','先相识，然后共事，最后道别。',[],()=>server(order))
 state.flags.restored=true;if(state.chapter===4)shared(1,'sharedFiles','我们一起拼回了机房的记录。在署名栏里，你认出了自己的名字。');if(state.chapter===4&&flag('depart'))advance(5)
 complete('restore','恢复成功 · 留言人「'+playerName()+'」',()=>server(order))
 })+btn('档案伙伴',bot)+(state.chapter===5?btn('最后一次推理',inference,'active'):''),play,'ARCHIVE　/　模拟服务器')
}
function bot(){
 if(hist())return helperChat()
 let l=life()
 deskUI('档案伙伴',()=>'<p>本地预写答复 · 无意识或线上模型。可问「任务」「谁」「上次」「为什么」。</p><div class="thread">'+l.assistant.slice(-6).map(x=>'<p>'+safe(x)+'</p>').join('')+'</div>'+field()+btn('任务',()=>ask('任务'))+btn('谁留下的？',()=>ask('谁留下的？'))+btn('为什么？',()=>ask('为什么？'))+(flag('restored')?btn('告别信',()=>ask('告别信')):''),play)
 function ask(v){
 let following=/为什么|然后|继续|详细|why/i.test(v),key=following?l.topic:/任务|修复|task/i.test(v)?'task':/谁|自己|who/i.test(v)?'who':/信|告别|letter/i.test(v)?'letter':/上次|记得|memory/i.test(v)?'last':''
 let a=flag('restored'),row={task:[(hist()?eventNow()[2]:pair(tasks[state.chapter])),'记录从物件中恢复。按 Q 能找到下一条。'],who:[a?'署名为'+playerName()+'，和你的工牌一样。':'署名还在损坏的档案里。',a?'索引中的第一人称和这张工牌指向同一个人。':'在服务器按时间拼好三段记忆。'],letter:[a?l.letter||'信还没有写完。':'暂时读不到信。','信放在纪念册里，给后来的人。'],last:[l.mem[0]||'还没有共同记录。',l.mem[1]||'再早的那页还是空白。']}[key]
 if(key)l.topic=key;l.assistant.push(playerName()+'　'+v,'档案　'+(row?row[+following]:'你想找任务、署名，还是最近的回忆？'));l.assistant=l.assistant.slice(-20);save();keysound();bot()
 }
 bindText(ask)
}
function inference(){dialog('最后一次推理','日程是我的，字迹也是我的。\n这条没有截止日期的任务，是我给自己留下的。它要我记住什么？',[[ '一起工作的人与平常的日子',()=>{lore('truth');assistant()}],['设备的编号',()=>dialog('编号会更换','但生日卡背后的人名还在。',[],inference)]],play,playerName()+'　/　未完成任务')}
function clockGame(h=12){
 deskUI('门厅时钟',()=>'<p>信封邮戳是下午两点。把时钟拨回那个时刻。</p><div class="screen">'+h+':00　'+('◆'.repeat(Math.max(0,h-9)))+'</div>'+btn('− 1',()=>clockGame(Math.max(9,h-1)))+btn('+ 1',()=>clockGame(Math.min(18,h+1)))+btn('上弦',()=>{
 if(h!==14)return dialog('指针没有动','下午两点是 14:00。',[],()=>clockGame(h))
 state.flags.clock=true;complete('clock','明天见 · 时钟重新走动')
 }))
}
function water(i){
 let count=0;deskUI('给植物浇水',()=>'<div class="grow" id="grow">♧</div><progress id="soil" max="3" value="0"></progress>'+btn('浇一点',()=>{
 fx(2900,.4,.06);$('soil').value=++count;$('grow').style.transform='scale('+(1+.15*count)+')'
 if(count>=3){state.flags.green=true;life().watered=(life().watered||0)+1;complete('water'+i,'新芽 · 第 '+life().watered+' 次浇水')}
 }))
}
function coffee(cup='',recipe=''){
 if(hist())return dispenser(false)
 let cups=['瓷杯','纸杯','旅行杯'],recipes=['美式','燕麦拿铁','热牛奶']
 deskUI('茶水间 · 咖啡机',()=>'<div class="cup '+(cup==='旅行杯'?'tall':'')+'"><i id="fill"></i></div><div class="row">'+cups.map(c=>btn(c,()=>coffee(c,recipe),cup===c?'active':'')).join('')+'</div>'+recipes.map(c=>btn(c,()=>coffee(cup,c),recipe===c?'active':'')).join('')+'<hr>'+btn('开始制作',()=>{
 if(!cup||!recipe)return dialog('还差一步','先选择杯子和配方。',[],()=>coffee(cup,recipe))
 let bar=$('fill');if(bar.dataset.busy)return;bar.dataset.busy='1';bar.style.background=['#8c4931','#d49c68','#fff2c6'][recipes.indexOf(recipe)];bar.style.height='92%';fx(410,1.8,.22);fx(3500,1.3,.09,false,.45)
 setTimeout(()=>{if(!bar.isConnected)return;life().bag.push(cup+' · '+recipe);complete('coffee','装好一杯'+recipe+'，找同事送出吧')},1700)
 },'active')+'　背包 '+life().bag.length)
}
function vending(){
 if(hist())return dispenser(true)
 let l=life()
 deskUI('售货机 · '+l.coins+' 枚',()=>'<div class="grid">'+['零度可乐','海盐饼干','橘子糖','番茄汤','三明治','可可豆'].map(s=>btn(s+'　1',()=>{
 if(!l.coins)return dialog('余额不足','完成街机或节奏练习可赚代币。',[],vending)
 l.coins--;l.bag.push(s);fx(180,.2);bell();stepLife('买到'+s);vending()
 })).join('')+'</div><p>随身携带　'+safe(l.bag.join('、'))+'</p>'+btn('赚取代币',()=>arcade()))
}
function arcade(j=-1){
 let hits=0,turn=0,slot=1
 deskUI('夜班快递 · 接住五块蛋糕',()=>'<p>点亮起的格子。错过不扣分。</p><div class="tiles">'+[0,1,2].map(n=>btn('◇',()=>{if(slot!==n)return;hits++;fx(330+hits*60,.25,.12,true);slot=-1;box.textContent=hits+' / 5';if(hits===5){life().coins+=2;if(j>=0){rel(j).you++;remember(j,'一起玩了街机')}complete('arcade','街机通关 · 奖励两枚代币',j>=0?()=>talk(j):play)}})).join('')+'</div><b id="score">0 / 5</b>')
 let box=$('score'),buttons=[...layer.querySelectorAll('.tiles button')]
 function next(){if(!box.isConnected)return;slot=[1,0,2,1,2,0][turn++%6];buttons.forEach((b,i)=>{b.className=i===slot?'active':'';b.textContent=i===slot?'▰　蛋糕':'◇'});setTimeout(next,900)}
 next()
}
function board(nodes=false,pos=[.76,.5,.24]){
 let l=life()
 if(nodes)disc(6)
 deskUI('研究白板',()=>'<canvas id="board" width="520" height="184"></canvas><p>'+(nodes?'把三个节点拖进下方槽位，从左到右为观察、比较、修正。':'用手指或鼠标绘画。松手自动保存。'+(!hist()&&state.chapter===2&&!flag('board')?' 主线请点下方「连线题」。':'')+'')+'</p>'+
 btn('画笔',()=>board())+btn('连线题',()=>board(true),'active')+btn('清空',()=>{l.sketch=[];save();board()})+btn('邀请讨论',()=>{let j=awake()?7:5;if(hist()&&!present(j))return peopleHere();remember(j,'看过白板 · '+l.sketch.length+' 笔');if(!l.done.discuss){rel(j).them++;lore('discuss')}talk(j,l.sketch.length?'这条线可以换个方向吗？试试把修正放在最后。':'先在纸上画一条路。观察、比较，再修正。')})+(nodes?btn('验证',()=>{
 if(pos.every((x,i)=>Math.abs(x-(.24+i*.26))<.085)){state.flags.board=true;complete('board','三步演示已接通')}
 else dialog('再移动一点','先观察，再比较，最后修正。',[],()=>board(true,pos))
 }):''))
 let cv=$('board'),b=cv.getContext('2d'),drag=-1,stroke
 function paint(){
 b.fillStyle='#153735';b.fillRect(0,0,520,184);b.lineWidth=3;b.lineCap='round';b.strokeStyle='#e7e2bc'
 if(!nodes){for(let path of l.sketch){b.beginPath();for(let [x,y] of path)b.lineTo(x,y);b.stroke()}return}
 b.font='18px sans-serif';b.textAlign='center'
 for(let i=0;i<3;i++){let x=520*(.24+i*.26);b.strokeRect(x-48,112,96,44);b.fillStyle='#a1bdb5';b.fillText(i+1,x,142)}
 pos.forEach((v,i)=>{let x=v*520;b.fillStyle=['#e7be80','#9ecaca','#eba996'][i];b.fillRect(x-46,23,92,47);b.fillStyle='#122d30';b.fillText(['观察','比较','修正'][i],x,54);b.beginPath();b.moveTo(x,70);b.lineTo(x,112);b.stroke()})
 }
 function xy(e){let z=cv.getBoundingClientRect();return [round((e.clientX-z.left)/z.width*520),round((e.clientY-z.top)/z.height*184)]}
 cv.onpointerdown=e=>{let [x,y]=xy(e);cv.setPointerCapture(e.pointerId)
 if(nodes)drag=pos.findIndex(v=>Math.abs(v*520-x)<49)
 else{stroke=[[x,y]];l.sketch.push(stroke);if(l.sketch.length>80)l.sketch.shift()}
 fx(1700,.1,.04)}
 cv.onpointermove=e=>{if(!cv.hasPointerCapture(e.pointerId))return;let [x,y]=xy(e)
 if(nodes&&drag>=0){let to=Math.max(.1,Math.min(.9,x/520)),swap=pos.findIndex((v,i)=>i!==drag&&Math.abs(v-to)<.14)
 if(swap>=0)pos[swap]=pos[drag]+(pos[swap]>pos[drag]?-.13:.13);pos[drag]=to
 }else if(!nodes&&stroke.length<800)stroke.push([x,y])
 paint()}
 cv.onlostpointercapture=()=>{if(nodes&&drag>=0){let order=[0,1,2].sort((a,b)=>pos[a]-pos[b]);order.forEach((v,i)=>pos[v]=.24+i*.26)}drag=-1;save();paint()}
 paint()
}
function library(close=play){
 deskUI('唱片架　/　11',()=>'<div id="songStatus"></div>'+tracks.map(([file,title,artist,lic],i)=>btn((i===playingDisc?'♫　':'')+title+'<br><span>'+artist+' · '+lic+'</span>',()=>{disc(i);library(close)},i===playingDisc?'active':'')).join('')+'<hr>'+btn('恢复探索曲',()=>{music(opt.track);library(close)}),close,'LIVE RECORDINGS　/　录音版')
}
function piano(practice=false){
 deskUI('旧钢琴',()=>'<p>白键 A S D F G H J K　黑键 W E T Y U</p><div id="keys"></div><div class="screen" id="beat"></div>'+btn('自由弹奏',()=>piano())+btn('节奏练习',()=>piano(true))+btn('录音曲库',()=>library(()=>piano()))+'<br>最佳 '+(life().best||0)+' / 8')
 openPage='piano';channel?.gain.setTargetAtTime(.06,ac.currentTime,.25)
 let notes='AWSEDFTGYHUJK',b=$('beat'),keys=$('keys'),start=performance.now()+900,seq=[0,4,7,4,2,5,7,12],hit=new Set()
 ;[...notes].forEach((letter,n)=>{
 let el=document.createElement('button');keys.appendChild(el);el.textContent=letter
 if([1,3,6,8,10].includes(n)){el.className='black';el.style.left=(12.5*('ASDFGHJK'.indexOf(notes[n-1])+1)-4)+'%'}
 el.onpointerdown=e=>{e.preventDefault();el.click()}
 el.onclick=()=>{
 let now=performance.now(),k=Math.round((now-start)/650)
 strike(60+n,440*2**((n-9)/12),ac.currentTime+.006,1,.11,bgm)
 el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),170)
 if(practice&&Math.abs(now-start-k*650)<240&&seq[k]===n){hit.add(k);life().best=Math.max(life().best||0,hit.size);if(hit.size===8){life().coins++;stepLife('钢琴 · 完整八拍')}save()}
 if(!practice)b.textContent='♪　'+letter
 }
 })
 let last=-1
 function update(){if(!b.isConnected)return
 let now=performance.now(),k=Math.floor((now-start+230)/650)
 if(k>7){b.textContent='完成　'+hit.size+' / 8　·　点节奏练习再试';return}
 if(k!==last&&k>=0){last=k;fx(840,.06,.062,true,.23)}
 b.innerHTML=seq.map((n,i)=>'<span style="color:'+(hit.has(i)?mint:i===k?gold:'#72878a')+'">'+(i===k?'[':' ')+notes[n]+(i===k?']':' ')+'</span>').join(' ')+'　'+hit.size+'/8';requestAnimationFrame(update)
 }
 if(practice)update();else b.textContent='♪　按键或触摸琴键'
}
function leaveToday(){
 let l=life()
 dialog('又是普通的一天','今天完成了 '+Object.keys(l.done).length+' 件小事。\n'+(l.letter?'告别信　'+safe(l.letter):'窗外还有一小片金色的光。')+'\n离开后仍可回到办公室。',[[ '下班 · 播放片尾',credits],['再待一会',play]],play,'TODAY')
}
function wakeHints(){
 let d=life().done
 if(!d.dreamTalk)return '和 Tibo 讲梦'
 if(!d.toolTalk)return '和 Tibo 聊编程工具'
 if(!d.tiboFix)return '与 Tibo 共同调试'
 if(!d.tiboMeal)return '邀请 Tibo 午餐'
 return '自由探索 · 南门下班'
}
