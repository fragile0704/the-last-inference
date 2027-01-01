// A workday runs on the exploration clock. It never consumes appointment turns.
const daySlots=['09:00','10:30','12:00','14:00','15:30','17:00']
const shiftSpan=32
const workPlans={
 166:[[125,'巡检终端','type'],[60,'确认机器排期','meet'],[129,'午间喝茶','rest'],[128,'核对线缆编号','write'],[22,'整理反馈','type'],[132,'记录负载','read']],
 169:[[53,'核对演示邮件','type'],[60,'商量演示顺序','meet'],[59,'喝杯咖啡','rest'],[55,'标注演示稿','write'],[28,'整理反馈','type'],[37,'核对清单','read']],
 170:[[41,'记录试跑结果','write'],[37,'讨论测试条件','meet'],[76,'茶歇','rest'],[28,'整理实验数据','type'],[45,'对照曲线','read'],[37,'讨论结果','meet']],
 171:[[139,'画流程图','write'],[37,'复核路线','meet'],[106,'在院子里休息','rest'],[142,'看机器人说明','read'],[55,'修改示意图','write'],[28,'整理演示','type']],
 165:[[28,'拟定目标','type'],[60,'讨论排期','meet'],[76,'喝咖啡','rest'],[33,'核对清单','read'],[87,'整理留言','write'],[22,'发送纪要','type']],
 167:[[93,'读论文','read'],[37,'复核实验','write'],[76,'午间小憩','rest'],[87,'批注样本','write'],[173,'翻阅曲谱','read'],[37,'整理结论','meet']],
 168:[[117,'审阅报告','read'],[37,'查看轨迹','meet'],[106,'坐下休息','rest'],[45,'检查误差','write'],[87,'登记交接','read'],[117,'整理笔记','write']],
 172:[[158,'审阅改动','type'],[176,'结对调试','write'],[161,'午休喝茶','rest'],[158,'补回归测试','type'],[175,'和同事碰面','meet'],[164,'准备交班','read']],
 157:[[164,'核对订单','read'],[175,'清点杯子','write'],[161,'午餐','rest'],[176,'更新白板','write'],[175,'分咖啡','meet'],[158,'交班','type']],
 159:[[155,'检查新叶','read'],[176,'商量演示','meet'],[161,'吃午饭','rest'],[164,'整理通知','type'],[155,'填写值班表','write'],[175,'茶歇','rest']],
 162:[[176,'画草图','write'],[163,'看样张','read'],[161,'午间休息','rest'],[158,'核对图稿','type'],[163,'看窗外','rest'],[164,'讨论明日安排','meet']]
}
const staffIds=[165,166,167,168,169,170,171,172,157,159,162]
const staffSet=new Set(staffIds)
const workers=staffIds.map(obj)
for(let o of workers){o.base={x:o.x,y:o.y,r:o.r};o.h=0}
const isWorking=o=>o.r===9?awake():!awake()&&visibleEra(o)&&(!hist()||flag('power'))
const officeName=o=>o.k==='guest'?shortName(o.j):label(o.i)
const dayData=()=>life().office??={elapsed:0,locations:{},chat:[],round:0}
const slotNow=()=>Math.floor(dayData().elapsed/shiftSpan)%6
const duty=o=>workPlans[o.i]?.[slotNow()]
const hall=document.createElement('aside')
hall.id='hallTalk';hall.hidden=true;document.body.insertBefore(hall,layer)
const routesByActor=new Map()
let rosterKey,simOwner=null,lastShift=-1,nextChat=0,exchange=null,routeCursor=0
// Grid cells are cached by world. Dynamic people are not furniture.
const gridStride=218,gridN=218*202
let officeWorld,edges=new Int8Array(gridN*2)
function clearEdge(m,n){
 let a=Math.min(m,n),vertical=Math.abs(m-n)>1,i=a*2+Number(vertical)
 if(!edges[i]){
  edges[i]=1
  if(!free(cx8(a)+(vertical?0:4),cy8(a)+(vertical?4:0)))edges[i]=-1
 }
 return edges[i]===1
}
let passable=new Int8Array(gridN),prevCell=new Int32Array(gridN),pendingCells=new Int32Array(gridN)
const cx8=n=>(n%gridStride-1)*8,cy8=n=>(Math.floor(n/gridStride)-1)*8
function isOpenCell(n){
 if(!passable[n])passable[n]=free(cx8(n),cy8(n))?1:-1
 return passable[n]===1
}
function closestCell(x,y,r){
 let c=(round(y/8)+1)*gridStride+round(x/8)+1
 let best=-1,bestD=Infinity
 for(let v=-6;v<=6;v++)for(let u=-6;u<=6;u++){
  let n=c+v*gridStride+u,dx=cx8(n),dy=cy8(n),d=(x-dx)**2+(y-dy)**2
  if(d<bestD&&region(dx,dy)===r&&isOpenCell(n)){best=n;bestD=d}
 }
 return best
}
function routeFor(w,to){
 let first=closestCell(w.x,w.y,w.r),lastCell=closestCell(to.x,to.y,to.r)
 if(first<0||lastCell<0)return []
 let tail=1
 prevCell.fill(-1);prevCell[first]=first;pendingCells[0]=first
 const moves=[1,-1,gridStride,-gridStride]
 for(let k=0;k<tail;k++){
  let m=pendingCells[k]
  if(m===lastCell)break
  for(let step of moves){
   let n=m+step
   if(prevCell[n]!==-1||!isOpenCell(n)||!clearEdge(m,n))continue
   prevCell[n]=m;pendingCells[tail++]=n
  }
 }
 if(prevCell[lastCell]<0)return []
 let path=[],dir=0
 for(let n=lastCell;;n=prevCell[n]){
  let delta=n-prevCell[n]
  if(n===lastCell||n===first||delta!==dir)path.push({x:cx8(n),y:cy8(n)})
  if(n===first)break
  dir=delta
 }
 return path
}
function placeWorker(o,x,y){
 let r=region(x,y)
 if(r<0)return
 if(o.r!==r){
  let list=rooms[o.r].list,idx=list.indexOf(o)
  if(idx>=0)list.splice(idx,1)
  rooms[r].list.push(o);o.r=r
  if(hist()&&eventNow()[0]===o.i)hud.dataset.dest=pair(names[r])
 }
 o.x=x;o.y=y
}
function prepareOffice(){
 if(simOwner===state)return
 duet=null;officeCue='';simOwner=state;officeWorld=null;routesByActor.clear();lastShift=-1;exchange=null;hall.hidden=true
 let d=dayData();nextChat=d.elapsed+4
 for(let o of workers){
  let p=d.locations[o.i]||o.base
  placeWorker(o,p.x,p.y);o.walk=0;o.dir=0;o.stride=0;o.activity='';o.task=''
 }
}
function formatShift(o){
 let plan=duty(o)
 if(!plan)return crew[o.j].s[period(o.j)]
 return o.walk?'去'+label(plan[0])+' · '+plan[1]:plan[1]
}
function planView(o){
 if(!duty(o))return ''
 return '<details><summary>查看今天的路线</summary>'+workPlans[o.i].map(([id,title],i)=>'<div class="shift '+(slotNow()===i?'now':'')+'">'+daySlots[i]+'　'+pair(names[obj(id).r])+' · '+label(id)+'　'+title+'</div>').join('')+'</details>'
}
function slotGoal(o){
 let [id]=duty(o),center=obj(id),i=workers.filter(x=>isWorking(x)&&duty(x)?.[0]===id).indexOf(o)
 return {x:center.x+[0,32,-32,64,-64,0,32,-32][i],y:center.y+(i>4?49:20),r:center.r}
}
function moveWorker(o,dt,d){
 let route=routesByActor.get(o)
 if(!route||!duty(o)||duet?.age>=0&&duet.pair.includes(o))return
 if(visit66?.o===o&&$('visitor'))return
 if(target===o||exchange?.local&&exchange.pair.includes(o)){o.walk=0;return}
 let k=beat68(),pace=k==='ring'||k==='rush'?1.34:k==='rift'?.86:['box','chair','wave'].includes(k)?.73:1
 let budget=dt*(80+o.i%5*4)*pace
 while(route.length&&budget>0){
  let p=route.at(-1),dx=p.x-o.x,dy=p.y-o.y,len=Math.hypot(dx,dy)
  if(len<.001){placeWorker(o,p.x,p.y);route.pop();continue}
  let step=Math.min(len,budget)
  if(step===len)placeWorker(o,p.x,p.y)
  else placeWorker(o,o.x+step*dx/len,o.y+step*dy/len)
  o.dir=round(Math.atan2(dx,dy)*4/Math.PI);o.stride+=step*.16
  budget-=step
  if(step===len)route.pop()
 }
 o.walk=route.length?1:0
 if(!o.walk){o.dir=o.i%2?2:-2;o.activity=duty(o)[2]}
 else o.activity='walk'
 d.locations[o.i]={x:o.x,y:o.y}
}
function updateResidents(){
 prepareOffice()
 if(hist()&&!flag('power')&&!awake())return
 if(officeWorld!==awake()){
  officeWorld=awake();passable.fill(0);edges.fill(0);lastShift=-1;exchange=null;hall.hidden=true
 }
 let d=dayData(),dt=1/60
 d.elapsed+=dt
 let phase=Math.floor(d.elapsed/shiftSpan)
 let key=state.chapter+'-'+(hist()?hist().pos:activeEra())
 if(key!==rosterKey){
  rosterKey=key;lastShift=-1;exchange=null;hall.hidden=true;nextChat=d.elapsed+4
 }
 if(lastShift!==phase){
  if(exchange?.local){exchange=null;hall.hidden=true;nextChat=d.elapsed+4}
  lastShift=phase;routesByActor.clear()
  for(let o of workers){o.walk=0;o.activity=''}
 }
 // Spread route searches over separate simulation steps.
 for(let count=0;count<workers.length;count++){
  let o=workers[routeCursor++%workers.length]
  if(duet?.pair.includes(o)||!isWorking(o)||!duty(o)||routesByActor.has(o))continue
  if(!free(o.x,o.y)){let cell=closestCell(o.x,o.y,o.r);if(cell>=0)placeWorker(o,cx8(cell),cy8(cell))}
  routesByActor.set(o,routeFor(o,slotGoal(o)));break
 }
 visitOffice(dt)
 if(state.days)aisle(d)
 for(let o of workers)if(isWorking(o))moveWorker(o,dt,d)
 officeChat(d)
}
function colleagueSprite(o,id){
 if(stageActor(o,id)||lateShift(o,id,beat68()))return
 let {x,y,dir=0,walk=0,stride=0,activity}=o
 let chat=exchange?.local&&exchange.pair.includes(o),rest=activity==='rest'&&!chat,typing=activity==='type'&&!chat
 let phase=t*(1.75+id%4*.16)+id,side=dir<0?-1:1
 let anim=walk?'':chat?'reach':typing?'type':rest?'sit':activity==='read'?'bend':'reach'
 let strength=chat?.45+.3*sin(t*5):activity==='read'?.24+.08*sin(phase):.58+.19*sin(phase*2)
 if(rest)strength=.25+.74*Math.max(0,sin(phase*.74))
 if(rest){slab(x-10,y-3,21,5,wood,dark,'#ae8065',3);R(x-side*9,y-13,3,12,wood)}
 g.save();g.translate(round(x),round(y))
 if(rest)g.translate(0,round(.9*sin(phase)))
 g.scale(1,[1,1,1,1,1.04,1.02,1.12,1.07,1,1.04,1.03,1.09][id]||1)
 let k=beat68(),tired=['ring','rift','tea','box','chair','wave'].includes(k),avoid=chat&&tired&&k==='rift'&&exchange.n>0
 if(!walk&&tired&&!chat&&!typing&&!rest){anim='bend';strength=.48+.34*sin(phase)}
 person(0,0,id,avoid?-dir:dir,walk,stride,anim,strength,tired?(k==='rift'&&chat?'angry':'worry'):chat?'talk':k==='photo'||k==='toast'?'smile':'')
 g.restore()
 if(chat){
  let speaking=exchange.pair[exchange.n%2]===o
  if(speaking){R(x-6,y-49,13,7,paperC);R(x-3,y-42,3,2,paperC);for(let n=-1;n<=1;n++)R(x+3*n,y-46,1,1,ink)}
  return
 }
 if(walk)return
 let a=round(x)+side*9
 if(typing){
  slab(a-8,y-8,17,3,edge,ink,paperC,2);R(a-6,y-19,14,10,ink);R(a-5,y-18,12,8,'#357179')
  for(let i=0;i<3;i++)R(a-4,y-17+i*2,(i*2+Math.floor(t*5))%10+1,1,mint)
 }else if(rest){
  a=x+side*(3+strength*7);let u=y-10-strength*6;R(a-3,u,6,5,paperC);R(a-2,u,4,1,wood)
  for(let n=0;n<3;n++)R(a+sin(t*4+n),u-2-(t*6+n*3)%9,1,1,'#f3edc581')
 }else if(activity==='read'||activity==='write'){
  R(a-7,y-16,13,9,dark);R(a-6,y-15,11,7,paperC)
  if(id===5){
   R(a-6,y-15,11,7,ink)
   for(let n=0;n<4;n++)R(a-5+n*2,y-10,1,-1-(n+Math.floor(t*3))%5,n===3?gold:mint)
  }else if(id===8){
   for(let n=0;n<3;n++)R(a-5+n*3,y-14,2,3,['#e18462',edge,'#4c938f'][n])
   R(a-5,y-10,8,1,edge)
  }else if(id===9){
   for(let n=0;n<9;n++)R(a-5+n,y-10-round(n*.45+sin(n*2+t)),1,1,'#21836b')
  }else if(id===10){
   line(a-4,y-11,a,y-14,ink);line(a,y-14,a+3,y-10,ink)
   for(let n of [-4,0,3])R(a+n-1,y-(n?12:15),2,2,n?edge:'#b85444')
  }else for(let n=0;n<3;n++)R(a-5,y-14+n*2,5+n,1,edge)
  if(activity==='write'){let px=a+sin(t*6)*3;line(px,y-10,px+4,y-18,gold,2)}
 }
}
const floorTalk=[
 [['两组小车的起点一样吗？','昨天不一样。我把起点画在地上了。','好，下一轮我照这条线摆。'],['没跑完的那次要删吗？','留着。少了那次，成功率就不对了。','那我另加一列写原因。']],
 [['这两段哪段看着更稳？','第二段，第一段快撞到墙了。','那我把两段顺序换一下再问一次。'],['图上的分数怎么又变了？','刚才调了速度的权重。','把上一次的参数也存一份吧。']],
 [['今晚还有机器空着吗？','得留一份给临时验证。','那训练我先排在明早。'],['能加一轮复验吗？','可以，把那组大任务往后移一格。','行，我给值班组留个言。']],
 [['交接目录里有原始输入吗？','有。失败的例子我也留下了。','好，下次换个人也能重跑。'],['工位旁的箱子是谁的？','里面是旧报告，正等着归档。','我搬到架子旁，你来贴标签吧。']],
 [['两张工单都给服务组？','只给排队那张。书名查不到得找评测组。','明白，我把原回答附上。'],['队列现在排多长？','比十分钟前短了，先别撤掉备用容量。','我再盯一轮。']],
 [['这条消息已经确认了吗？','只看到报道，还没见到正式公告。','先写明消息出处和时间吧。'],['交班表要覆盖昨天的吗？','另开一页吧，保留当时的记录。','好，我按当地日期排。']],
 [['那两段路线图还有副本吗？','纪念册旁边就有一份。','我把当年的批注一起夹进去。'],['谁还记得最早那次试跑？','有辆车拐太急，一直蹭墙。','对，就是从那天开始记失败样本的。']],
 [['午饭还是靠窗坐吗？','我留了位子，别等咖啡凉了才来。','行，我把手上这点事做完就去。'],['测试怎么又多了一格？','第一格从零开始算。最后一个编号是七。','我把边界例子也补上。'],['那盆绿萝今天浇过了吗？','刚浇过。杯子下还得垫个碟子。','我去茶水间拿一个。']]
]
function officeChat(d){
 if(exchange){
  let {pair,at,lines}=exchange
  if(pair.some(o=>!isWorking(o))||d.elapsed-at>=8.4){exchange=null;hall.hidden=true;nextChat=d.elapsed+6;return}
  let n=Math.floor((d.elapsed-at)/2.8)
  if(exchange.n!==n){
   exchange.n=n
   let who=pair[n%2]
   hall.innerHTML=(exchange.local?'碰面 · ':'工作群 · ')+'<b>'+safe(officeName(who))+'</b>　'+safe(lines[n])
   hall.title='同事动态 · 点击查看完整对话'
  }
  hall.hidden=pair[0].r!==state.room&&pair[1].r!==state.room
  return
 }
 hall.hidden=true
 if(d.elapsed<nextChat)return
 let active=workers.filter(isWorking)
 if(active.length<2){nextChat=d.elapsed+1;return}
 let pairs=[]
 for(let a=0;a<active.length;a++)for(let b=a+1;b<active.length;b++){
  let p=active[a],q=active[b],distance=dist(p,q)
  if(duet?.pair.includes(p)||duet?.pair.includes(q)||target===p||target===q||visit66?.o===p||visit66?.o===q)continue
  let local=p.r===q.r&&distance<115&&!p.walk&&!q.walk&&d.elapsed%shiftSpan<shiftSpan-8.5
  let score=(local?220:0)+(p.r===state.room||q.r===state.room?95:0)+(p.walk||q.walk?-12:0)+Math.random()*25
  let ids=p.i+'-'+q.i
  if(d.chat[0]?.ids===ids)score-=240
  pairs.push({p,q,score,local,ids})
 }
 if(!pairs.length){nextChat=d.elapsed+1;return}
 let {p,q,local,ids}=pairs.sort((a,b)=>b.score-a.score)[0]
 if(!local&&d.elapsed-nextChat<2)return
 if(q.r===state.room)[p,q]=[q,p]
 let shared=local&&duty(p)[0]===duty(q)[0]?duty(p)[0]:null
 let choices=floorTalk[state.chapter].slice()
 if(todayPage())choices=[
  ['你还记得第一天坐哪里吗？','记得。那把椅子坐下去就会响。','是靠窗那把吧？后来换了颗螺丝。'],
  ['下楼要不要帮你带杯喝的？','一杯热茶，谢谢。别加糖。','好。那家店今天开着。'],
  ['今晚最后一个走的人留盏灯吧。','有人要回来？','对，有人把伞落在这儿了。'],
  ['明天还去那家店吗？','想去，老板认识我们了。','那我先问问还有几个人。'],
  ['你有没有拍过这里的窗户？','只有一张，玻璃上全是人影。','那张好。过几年就知道当时谁坐在这里了。']
 ]
 if(hist()&&state.chapter===5&&hist().pos===0)choices=[['图像和文字都写进说明了吗？','写了，开放范围单独有一栏。','好，别把研究介绍当成上线通知。'],['两张示例图都要放进去吗？','放一张就好，另一张留着现场演示。','那我检查一下投影。']]
 if(local&&slotNow()===2)choices=[
  ['你要喝点什么？','热水就好，杯子在我手边。','行，等会儿一起回去。'],
  ['下午还在原来的地方碰头吗？','先回工位吧，我把修改的地方圈出来。','好，那就吃完再说。'],
  ['还剩半块三明治，你要吗？','我带了饭。你上午一直在忙，自己留着吧。','那我就不客气了。']]
 else if(shared===60)choices=[
  ['讲台上的线能接我的电脑吗？','能，我早上试过。你先把第一页投上来。','看得清吗？后排帮我看一眼。'],
  ['演示排在第几个？','第二个，开头先讲今天要解决的问题。','我调一下顺序，留五分钟给大家提问。']]
 else if(shared===37)choices=[
  ['先别擦白板，右边那组我还没记。','好。我换支笔，把两次结果分开。','这下看清了，第二次少记了一条。'],
  ['图上这条虚线是什么？','我们上次的结果。实线是今天重跑的。','标个日期吧，明天换人也看得懂。']]
 else if(shared===176)choices=[
  ['白板左边这行能擦了吗？','等等，我还没抄完最后一个测试。','好，我在右边画今天的流程。'],
  ['今天谁来演示？','我来操作，你帮我记下大家的问题。','行，最后一个例子我来讲。']]
 else if(shared===175)choices=[['谁的咖啡没拿？','我订的。刚才忙着看测试，差点忘了。','快趁热喝，我去把杯架擦一下。']]
 else if(!local){
  choices.push(['刚发的文件怎么有两份？','一份是原稿，带日期的是今天改的。','收到，我把修改意见写在今天这份。'],
   ['下午的讨论能晚十分钟吗？','可以，我去改日历。','谢谢，我把图补完就过来。'],
   ['有人看见我的笔记本了吗？','蓝色封皮的？早上落在白板旁了。','就是那本，谢谢！'])
 }
 let recent=d.chat.slice(0,3).map(c=>c.lines[0]),freshLines=choices.filter(c=>!recent.includes(c[0]))
 if(freshLines.length)choices=freshLines
 else if(choices.length>1)choices=choices.filter(c=>c[0]!==recent[0])
 let lines=choices[d.round++%choices.length].slice()
 if(awake()&&life().done.tiboFix&&lines[0].includes('测试怎么'))lines=['刚才那八格测试过了吗？','过了，最后一次访问停在七。','太好了，我把这个用例留下。']
 let live=state.days&&overhear(p,q,recent)
 if(live){lines=live.lines;if(live.flip)[p,q]=[q,p]}
 if(tenseWeek()&&state.days)lines=[['电话还在响。','我接。','等一下，先把名字盖住。'],['你一直没看我。','你说，我听着。','算了。等我们都睡一觉。'],['窗边那杯给谁的？','给下一个来换班的人。','那我再热一杯。']][d.round%3]
 let pair=[p,q]
 if(local)for(let o of pair){let other=o===p?q:p;o.dir=other.x<o.x?-2:2;o.walk=0}
 exchange={pair,lines,at:d.elapsed,n:-1,local}
 d.chat.unshift({ids,who:pair.map(officeName),lines,where:local?pairLabel(p.r):'工作群',when:(hist()?stamp():pairLabel(p.r))+' · '+daySlots[slotNow()]})
 if(d.chat.length>20)d.chat.pop()
}
function pairLabel(r){return pair(names[r])}
function chatLog(){
 deskUI('同事动态',()=>dayData().chat.map(({who,where,lines,when})=>'<section><small>'+safe(when)+'　'+safe(where)+'</small>'+lines.map((line,i)=>'<p><b>'+safe(who[i%2])+'</b>　'+safe(line)+'</p>').join('')+'</section>').join('')||'暂时没有新消息。回到游戏后，同事会在碰面或工作群中交谈。',roster,'办公室 · 虚构日常')
}
hall.onclick=()=>{if(mode==='play')chatLog()}
function teamPlanner(){
 let d=dayData()
 return '<p>当前 '+daySlots[slotNow()]+'　·　探索时每 '+shiftSpan+' 秒进入下一时段，查看菜单时暂停。邀约期限仍按完成的活动计算。</p>'+btn('同事动态 · '+d.chat.length,chatLog,'active')+workers.filter(o=>o.k!=='guest'&&isWorking(o)).map(o=>'<section>'+btn('去找 '+officeName(o),()=>navigate(o.i))+'　'+formatShift(o)+planView(o)+'</section>').join('')
}
