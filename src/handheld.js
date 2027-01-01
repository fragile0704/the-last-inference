function mobile(tab='home',peer=-1,returnFrom=null){
 if(tab==='photos'&&state.days)return album71(returnFrom||(()=>mobile()))
 if(tab==='chat'&&away71(peer))return correspondence71(peer,returnFrom||(()=>mobile('contacts')))
 if(tab==='camera'&&state.days)return finder70()
 if(tab==='chat'&&state.days){lounge().private[peer]=0;save()}
 let h=hist(),d=dayNo(),pending=eventNow()[1]==='phone',r=newsDays[d],c=state.chapter
 let go=x=>()=>mobile(x)
 block(icon(6)+stamp(),()=>{
  let top='<div class="phoneHome">'+[['消息','home',2],['联系人','contacts',0],['相机','camera',7],['相册','photos',1]].map(([s,k,i])=>btn(icon(i)+s,go(k),tab===k?'active':'')).join('')+'</div>'
  if(tab==='home'||tab==='contacts')top+=link73()
  if(state.days)top+=(tab==='home'?roomLink()+cards72():'')+socialLink()+(tab==='home'||tab==='chat'?pulseInbox(tab==='chat'?peer:null):'')+(tab==='home'?privateLink()+sideButton():tab==='chat'?privateLink(peer):'')
  if(tab==='contacts')return top+former71().map(j=>btn(shortName(j)+' · 私人来信',()=>mobile('chat',j))).join('')+(state.days?crew.filter(x=>!present(x.j)&&!away71(x.j)&&h.answers[x.j]?.length).map(x=>'<details><summary>'+shortName(x.j)+' · 旧消息</summary>'+h.answers[x.j].map(([q,a])=>'<p>'+safe(q)+'　'+safe(a)+'</p>').join('')+'</details>').join(''):'')+(!crew.some(x=>present(x.j))?'电源未恢复，暂无在线联系人。':'')+crew.filter(x=>present(x.j)).map(x=>btn(shortName(x.j)+' · '+pair(names[obj(165+x.j).r]),()=>mobile('chat',x.j))).join('')||top
  if(tab==='chat'&&state.days&&!present(peer))return top+'<h3>'+shortName(peer)+' · 旧消息</h3>'+(h.answers[peer]||[]).map(([q,a])=>'<div class="bubble mine">'+safe(q)+'</div><div class="bubble">'+safe(a)+'</div>').join('')
  if(tab==='chat')return top+'<h3>'+playerName()+' · '+shortName(peer)+'</h3>'+(h.answers[peer]||[]).slice(-6).map(([q,a])=>'<div class="bubble mine">'+safe(q)+'</div><div class="bubble">'+safe(a)+'</div>').join('')+field()+(outingsAllowed()?btn('约出去',()=>outings(peer,()=>mobile('chat',peer))):'')+btn('去见面',()=>navigate(165+peer))
  if(tab==='camera')return top+'<canvas id="lens" width="480" height="270"></canvas><p>取景范围为当前画面，照片保存在本机。</p>'+btn('拍照',()=>{let cv=$('lens');fx(800,.09);if(!addSnap(cv,lensContext())){return dialog('没有存下照片','存储空间不足。',[],go('photos'))}mobile('photos')},'active')
  if(tab==='photos')return top+(h.photos.map(album69).join('')||'<p>相册为空。去相机拍下当前场景。</p>')
  let posts=h.calls.slice().reverse().map(([i,v])=>'<details><summary>11 月 '+newsDays[i][0]+' · '+v+'</summary>'+newsDays[i][2]+'<div class="bubble mine">'+h.events['reply'+i]+'</div></details>').join('')
  return top+(outingsAllowed()?btn(leisure().post?'收到邀请 · '+shortName(leisure().post.j):'外出邀约',()=>outings()):'')+btn('同事动态 · '+dayData().chat.length,chatLog)+'<small>'+playerName()+' · '+(state.days?'往来消息':'值班群')+' · 虚构</small>'+(pending?'<div class="bubble">11 月 '+r[0]+'　'+r[3]+'</div>'+btn(icon(1)+'附件 · '+r[1],go('read'))+(tab==='read'?'<section>'+r[2]+'<br>'+sourceLink(eras[5][5+r[7]])+'</section>'+['收到，我去核对','先保留原文'].map(v=>btn(v,()=>{h.events['reply'+d]=v;nextEvent('你回复了「'+v+'」。请与 '+shortName(r[6])+' 当面核对。')})).join(''):''):'<div class="bubble">'+(eventNow()[1]==='brief'?r[2]+'<div class="bubble mine">'+h.events['reply'+d]+'</div>':eventNow()[3])+'</div>'+btn('查看任务',logbook))+posts
 },returnFrom||(tab==='home'?play:go('home')),'phone')
 if(tab==='chat')bindText(q=>{let list=h.answers[peer]??=[];list.push([q,(state.days&&answerAside(peer,q))||localAnswer(peer,q)]);if(list.length>18)list.shift();save();mobile('chat',peer,returnFrom)},'发送消息')
 if(tab==='camera'){
  let cv=$('lens'),b=cv.getContext('2d'),ratio=Math.max(480/innerWidth,270/innerHeight)
  b.imageSmoothingEnabled=false
  for(let el of [view,hero,front])if(!el.hidden){
   let f=el.getBoundingClientRect()
   b.drawImage(el,240+(f.x-innerWidth/2)*ratio,135+(f.y-innerHeight/2)*ratio,f.width*ratio,f.height*ratio)
  }
 }
}
function helperChat(){
 let h=hist(),e=eventNow(),last=h.log.at(-1)
 deskUI('档案伙伴 · 已恢复 '+h.log.length+' 条记录',()=>'<p>离线工作助手，记得你的历史选择。可问“下一步”“为什么”“之前呢”。</p><div class="thread">'+(h.help||[]).slice(-6).map(x=>'<p>'+safe(x)+'</p>').join('')+'</div>'+field()+['下一步','为什么','之前呢','详细一点'].map(q=>btn(q,()=>send(q))).join('')+btn('前往当前目标',historyGo),play,'个人工作记录')
 function send(q){
  let reply
  if(/之前|上次|记得/.test(q)){h.recall=h.topic==='past'?(h.recall||0)+1:0;h.topic='past';reply=h.log.at(-1-h.recall)?.[2]||'已经到最早一页了。'}
  else if(/为什么|原因/.test(q))reply=e[3]
  else if(/详细|然后|怎么|提示/.test(q))reply=e[4]
  else if(/任务|下一步|哪里|谁/.test(q)){h.topic='task';reply=e[2]+' · '+destination()}
  else reply='我没理解这句话。要查当前工作，还是回顾上次完成的事情？'
  h.help=[...(h.help||[]),playerName()+'　'+q,'伙伴　'+reply].slice(-20);save();helperChat()
 }
 bindText(send);let el=layer.querySelector('.thread');el.scrollTop=el.scrollHeight
}
function localAnswer(j,v){
 if(state.days){let personal=pocketAnswer(j,v);if(personal)return personal}
 let h=hist(),a=rel(j),e=eventNow(),k=state.chapter
 let context=[
 ['我在帮团队把第一份计划写具体。你觉得什么才算一次成功？','把环境和指标一起记下，别人用同样的条件才好比较。'],
 ['小车都到终点了，只有一辆没擦墙。你愿意坐哪一辆？','偏好样本太少时，换个起点可能就不准了。再找几组人的选择试试。'],
 ['合作消息已经公开，可我们这周的排班还是得按现有机时来。','如果训练把机器占满了，谁来验证上一批输出？我想给验证留个窗口。'],
 [h.results.empty?'他离开后，我们接着做交接表里的工作。':'我们今天整理少样本任务的例子。','输入、示例和失败输出都要留下。至于人事变化，还是看公开说明。'],
 ['今天工单有点多。我在区分答错问题和根本没收到回答。','前者需要复查内容，后者先查队列。扩容解决不了引用错误。'],
 [h.pos===0?'三月的工作是整理 GPT-4 的公开能力范围。':h.pos===11?'正式回任公告已经发了，记得补上日期。':newsDays[dayNo()][2],h.pos?'按当时能确认的内容记录。私下的打算我们不知道。':'模型能处理哪些输入，和今天向谁开放，是两个问题。'],
 ['你还留着那份轨迹图吗？我们都要收拾东西了。','你当时写的是「'+(h.results.lab||'试验记录')+'」。把它留给下一组吧。'],
 ['醒了？刚才你睡着的时候，我把第九格报错留在了屏幕上。','八个槽位从 0 数到 7。要不要一起看看循环条件？']
 ][k]
 let answer
 if(todayPage()){let reply=companyAnswer(j,v);if(reply)return reply}
 if(/^(然后呢?|为什么呢?|继续|后来呢?|详细点?|还有呢?|怎么说)[?？。]*$/.test(v))return a.follow||context[1]
 if(/你是谁|叫什么/.test(v))answer=['我是 '+shortName(j)+'。我在'+pair(names[obj(165+j).r])+'。',context[0]]
 else if(/下一步|任务|在哪|哪里|怎么做|帮忙|卡住|提示/.test(v))answer=[e[2]+'。去'+destination()+'。',e[4]]
 else if(/上次|还记得|约定/.test(v))answer=[a.events.at(-1)||'我们还没有约过时间。',a.promised?'还剩 '+(a.promised.due-life().turn)+' 次活动。':'想再一起做点什么吗？']
 else if(j===7&&/梦|旧楼/.test(v)){lore('dreamTalk');answer=['原来你梦见的是那栋楼。你还记得临走时带了什么吗？','你睡着的时候提到过“'+(h.results.keepsake||'明天见')+'”。想记下来吗？']}
 else if(j===7&&/工具|代码|编程|codex|调试/i.test(v)){lore('toolTalk');answer=[life().done.tiboFix?'八格测试已经过了。':'我会让 Codex 先读任务、改一小段，再自己核对差异和测试。这里正好有个多画一格的例子。','把边界值也放进测试里，看看编号 8 是否还会被访问。']}
 else if(/达里奥|Dario|离职|空位/i.test(v)&&k>=3)answer=[h.results.empty?'他已离开。组织公告提到他和同事筹备新项目。':'我们还在做研究交接。','公开资料能确定时间，不能替他断定原因。']
 else if(/你好|今天|最近|研究|实验|反馈|发布|董事会|算力|预算|演示|白板|工作|发生|回归|告别|小车|GPT/i.test(v))answer=context
 else if(/谢谢|辛苦/.test(v))answer=['不客气。'+(a.help?'上次也多亏了你。':'等你忙完再聊。'),context[0]]
 else{
  let i=subjects.includes(v)?subjects.indexOf(v):intents.findIndex(x=>x.test(v))
  if(i<0)return '这句我没听懂。你是想问今天的工作，还是想聊上次的约定？'
  if(!a.asked.includes(i)){a.asked.push(i);if(a.asked.length%3===0)a.them++}
  answer=[crew[j].lines[i],followups[j][i]]
 }
 a.follow=answer[1];return answer[0]
}
function chatScene(j,answer='',question=''){
 let recall=!answer&&!question&&laterAtDesk(j)
 if(recall)return meetAgain(recall)
 let a=rel(j),h=hist(),c=crew[j],e=eventNow()
 if(answer){if(question)a.talk.push(['@me',question]);a.talk.push([shortName(j),answer]);a.talk=a.talk.slice(-32);save()}
 let key=state.chapter+'-'+j,invite=!state.days&&!h.events[key]&&!a.promised&&a.kept.length<3
 let job=c.jobs.findIndex((_,i)=>!a.kept.includes(i))
 let greeting=answer||(state.days&&sceneGreeting(j))|| (j===7&&!life().done.dreamTalk?'醒啦？你刚才说梦话，提到了那栋旧楼。你记得最后带了什么回来吗？':a.promised?'还记得我们约好了「'+c.jobs[a.promised.id][0]+'」吗？':invite?'你来得正好。'+c.jobs[job][1]+' 有空来帮我一下吗？':localAnswer(j,'今天的工作'))
 if(invite&&!answer&&(j!==7||life().done.dreamTalk)){h.events[key]=true;save()}
 function options(){
  const again=()=>chatScene(j),ask=q=>historyInput(j,q)
  $('answers').innerHTML=(a.dream?btn('愿意分享',()=>shareDream(j,'愿意分享'))+btn('留给自己',()=>shareDream(j,'留给自己')):'')+
   (j===7?(state.days&&awake()?ask73(172):'')+btn('讲梦',dream)+btn('聊 Codex',()=>ask('Codex'))+btn('共同调试',()=>debugGame(7))+btn('邀请午餐',()=>inviteLunch(7))+'<details><summary>一起休息</summary>'+btn('休息一下',()=>{stepLife('和 Tibo 在窗边休息');remember(7,'一起喝了下午茶');sequence([[7,'雨停了。先放下键盘，去窗边坐两分钟吧。'],[-1,'我刚刚还以为自己在那间旧办公室里。'],[7,'这次不用赶着走。我把电话静音，咱们先把茶喝完。']],again)})+'</details>':(invite&&!answer?btn('接受邀请',()=>appointment(j,job),'active'):btn('聊聊今天',()=>ask('今天的工作'))))+
   (outingsAllowed()?btn('约出去',()=>outings(j,again)):'')+btn('追问',()=>ask('为什么'))+(state.days&&h.photos.length?btn('一起看照片',()=>album71(again,{},j)):'')+'<details class="other"><summary>更多互动</summary>'+btn('邀约与约定',()=>jobs(j))+btn('送礼',()=>gifts(j))+btn('共同记录',()=>logPerson(j))+btn('换个话题',()=>deskUI('聊什么？',()=>subjects.map(q=>btn(q,()=>ask(q))).join(''),again))+'</details>'+btn('告辞',play)+field()
  bindText(ask,'直接说，或问下一步去哪')
 }
 sequence([[j,greeting]],options,[],play)
 // Keep the same bottom panel for every typed reply, including follow-up questions.
 const pane=layer.querySelector('.speech')
 pane.classList.add('social')
 
 clearInterval(typer)
 function say(txt){
  clearInterval(typer);let target=$('utter'),letters=Array.from(txt),i=0
  target.textContent='';mainAction=()=>{clearInterval(typer);target.textContent=txt}
  typer=setInterval(()=>{if(!target.isConnected||i>=letters.length)return clearInterval(typer);target.textContent+=letters[i++]},22)
 }
 options();say(greeting)
 function historyInput(id,q){
  if(!pane.isConnected)return
  if(a.dream)return shareDream(j,q)
  if(invite&&/^(好|好啊|可以|没问题|我来帮你)$/.test(q)&&(j!==7||life().done.dreamTalk))return appointment(j,job)
  if(j===7&&/^(好啊|愿意|分享|留给自己)$/.test(q)&&!life().done.dreamTalk)return dream()
  if(/^(再见|拜拜|结束)$/.test(q))return play()
  if(/取消|拒绝/.test(q)&&a.promised){a.promised=null;remember(j,'提前取消约定');return chatScene(j,'没关系，我们改天再约。',q)}
  if(/邀请|一起吃|一起去/.test(q))return /饭|餐/.test(q)?inviteLunch(j):jobs(j)
  let response=localAnswer(j,q)
  a.talk.push(['@me',q],[shortName(j),response]);a.talk=a.talk.slice(-32);save()
  let input=$('lineForm').querySelector('input');input.value=''
  pane.querySelector('small').textContent=playerName()+'　'+q
  say(response)
 }
}
function peopleHere(){
 deskUI('同事日程',()=>teamPlanner()+crew.filter(x=>present(x.j)).map(c=>{
 let j=c.j,a=rel(j)
 return '<section>'+btn('去找 '+shortName(j),()=>navigate(165+j))+' '+pair(names[obj(165+j).r])+' · '+formatShift(obj(165+j))+planView(obj(165+j))+'<br>'+bond(j)+(a.promised?'　还剩 '+(a.promised.due-life().turn)+' 格':'')+btn('发消息',()=>mobile('chat',j))+(outingsAllowed()?btn('约出去',()=>outings(j)):'')+'</section>'
 }).join('')+btn('下一时段',()=>{stepLife('时段变化');dayData().elapsed=(Math.floor(dayData().elapsed/shiftSpan)+1)*shiftSpan;save();peopleHere()})+btn('活动设施',facilities)+btn('工作纪要',logbook)+btn('史料',()=>sources()),play,stamp())
}
function dispenser(buy){
 let h=hist(),l=life(),items=buy?['可乐','饼干','糖果','番茄汤','三明治','可可豆']:['美式','燕麦拿铁','热牛奶']
 let pick=-1,cup=false
 block(buy?'售货机 · '+l.coins+' 枚':'咖啡机',()=>'<div class="machine"><div class="rack">'+items.map((item,i)=>btn('<i style="--paint:'+['#c27a65','#cba76b','#8ccbc5','#b95543','#ebc483','#91705b'][i]+'"></i>'+item,()=>{pick=i;paint()})).join('')+'</div><div class="tray"><div id="product"></div></div></div><p id="status">先选择商品</p>'+(!buy?btn(icon(9)+'放杯',()=>{cup=true;paint()}):'')+btn(buy?'投入 1 枚':'开始制作',()=>{
 let product=$('product');if(product.dataset.busy)return
 if(pick<0||(!buy&&!cup)||buy&&!l.coins){$('status').textContent=pick<0?'请先选商品':buy?'代币不足，可以去玩街机。':'先把杯子放进托盘。';return}
 product.dataset.busy='1';let item=items[pick];layer.querySelectorAll('.rack button,.work>button').forEach(b=>b.disabled=true)
 product.className=buy?'drop':'brew';fx(310,1,.13)
 setTimeout(()=>{if(!product.isConnected)return;if(buy)l.coins--;l.bag.push(item);stepLife('取走'+item);dialog('已放入背包',item+' · 去找同事，交谈时选择「送礼」。',[['去找同事',roster],['继续探索',play]])},1300)
 },'active'))
 function paint(){
  $('status').textContent=(pick>=0?items[pick]:'请选择饮品')+(buy?'':cup?' · 杯子已就位':' · 需要先放杯')
  $('product').className=cup?'emptyCup':''
  $('product').style.setProperty('--drink',buy?['#c27a65','#cba76b','#8ccbc5','#b95543','#ebc483','#91705b'][pick]:['#8b5735','#d9ab75','#fff4cd'][pick])
  layer.querySelectorAll('.rack button').forEach((b,i)=>b.classList.toggle('active',i===pick))
 }
}
