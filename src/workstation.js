const appList=['邮件','文件夹','聊天','终端','研究程序','工作台']
const vectors=[
 'M3 6H29V25H3Z M3 6L16 17L29 6',
 'M2 9V5H13L16 9H29V26H2Z M2 14H29',
 'M4 5H28V22H15L8 28V22H4Z M9 11H23M9 16H18',
 'M2 5H30V27H2Z M7 11L12 16L7 21M15 22H24',
 'M4 3V27H30 M7 22L14 11L20 17L29 6 M23 6H29V12',
 'M3 5H29V22H3ZM16 22V27M9 28H23',
 'M9 2H23Q25 2 25 5V27Q25 30 22 30H9Q7 30 7 27V5Q7 2 9 2 M12 6H20M14 26H18',
 'M2 9H9L11 5H21L23 9H30V26H2Z M22 17A6 6 0 1 1 10 17A6 6 0 1 1 22 17',
 'M5 5H27V28H5ZM10 2V8M22 2V8M10 14H22M10 20H19',
 'M5 9H23V19Q23 26 14 26Q5 26 5 19Z M23 11Q33 15 23 20M10 6L11 2M17 6L18 2'
]
function icon(n){return '<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+vectors[n]+'"/></svg>'}
function block(title,body,close=play,cls='work'){
 reset();openPage=cls;panel(title,body()+'<div class="dock">'+btn('返回',close)+'</div>',close,cls)
}
function rememberFile(name,content){
 let a=hist().files,old=a.find(f=>f.name===name)
 if(old)old.content=content
 else a.push({name,content,when:stamp()})
 save()
}
function desktop(app=-1,detail=-1){
 let h=hist(),k=held?.i===eventNow()[0]?eventNow()[1]:'free',old=state.chapter<3,pinned=({plan:0,archive:3,sources:1,digest:1,feedback:2,budget:4,load:4})[k]
 if(app===5)return computer()
 let go=(n,d=-1)=>desktop(n,d)
 reset();mode='panel';openPage='desktop';speed=0;route=[];target=null;back=app>=0?()=>go(-1):play
 let wall='<div class="wall" '+(app>=0?'inert':'')+'><div class="mount"></div><div class="icons">'+appList.map((x,n)=>btn(icon(n)+x+(n===pinned?'<span aria-hidden="true"> ◆</span>':''),()=>go(n))).join('')+'</div></div>'
 let body=app>=0?'<div class="window"><div class="titlebar">'+icon(app)+appList[app]+'<div>'+btn('—',()=>{h.apps.min=app;go(-1)})+btn('×',()=>{delete h.apps.min;go(-1)})+'</div></div><div class="client" id="client">'+content()+'</div></div>':''
 layer.innerHTML='<div class="desk '+(old?'early':'late')+'">'+wall+body+'<div class="taskbar">'+btn('桌面',()=>go(-1))+(h.apps.min!=null?btn(appList[h.apps.min],()=>go(h.apps.min)):'')+'<small>'+stamp()+'　'+clockLabel()+'</small>'+btn('关机',play)+'</div></div>'
 if(app===4)wirePlot(k)
 if(app===3)bindText(cmd=>command(cmd),'输入 ls、status 或 save')
 if(app===2)bindText(v=>{h.notes.push(v);save();go(2)},'发到小组频道')
 function command(v){
  let value=v.trim().toLowerCase()
  if(value==='save'&&k==='archive'){rememberFile('GPT-3 · 交接副本',h.results.handover+' · 给出两组输入输出，再让模型补全下一组。仅为模拟。');return nextEvent('已存入个人目录。年底回来看时，工位发生了变化。')}
  h.apps.console=value==='ls'?h.files.map(f=>f.name).join('  ')||'目录为空':value==='status'?eventNow()[3]:value==='save'?'已生成日志快照。':'未知命令。试试 ls / status / save'
  if(value==='save')rememberFile('值班日志',eventNow()[2]);save();go(3)
 }
 function content(){
  if(app===0){
   let mail=[['项目组 · 致 '+playerName(),eventNow()[2],playerName()+'，'+eventNow()[3]],['行政','午休轮值','休息区可以做咖啡，带回去交给同事。']]
   return '<div class="mailbox"><div>'+mail.map(([a,b],n)=>btn(a+'<br>'+b,()=>go(0,n),detail===n?'active':'')).join('')+'</div><div>'+(detail<0?'选择一封邮件查看内容。':('<b>'+mail[detail][0]+'　/　'+mail[detail][1]+'</b><p>'+mail[detail][2]+'</p>'+(detail===0?btn(icon(1)+'附件 · '+(k==='plan'?'研究计划表':'工作单'),()=>{h.mail[k]=true;rememberFile(eventNow()[2],eventNow()[4]);go(k==='plan'?4:1)}):btn('回复 · 我会过去',()=>{h.mail.canteen=true;save();go(0,1)}))+(detail===1&&h.mail.canteen?'　已发送':'')))+'</div></div>'
  }
  if(app===1){
   let folder=h.files.map((f,i)=>btn(icon(1)+safe(f.name),()=>go(1,i),detail===i?'active':'')).join('')||'收件箱里的附件会存到这里。'
   let panel=''
   if(k==='sources'){
    let docs=['2020 · OpenAI 公布 Dario 离职，他将与一些同事筹备新项目。','2021 · Anthropic 公布融资及可靠性研究方向。']
    panel='<h3>比对公开资料</h3>'+docs.map((s,n)=>btn((h.mail['doc'+n]?'✓ ':'打开 ')+['离职公告','融资公告'][n],()=>{h.mail['doc'+n]=true;save();go(1)} )+(h.mail['doc'+n]?'<section>'+s+' '+sourceLink(eras[3][7+n])+'</section>':'')).join('')
    if(h.mail.doc0&&h.mail.doc1)panel+='<p>选一项放进公开记录</p>'+btn('离职后参与创办 Anthropic',()=>{rememberFile('公开交接','不同组织及研究重点，无法推定私下原因。');nextEvent('你只写入两个有出处的事件。下一年，真实用户的反馈成为另一种考验。')})+btn('某次争论是唯一原因',()=>{$('feedback').textContent='两份公告都没有证明这一点。请区分公开事实和猜测。'})+'<p id="feedback"></p>'
   }
   if(k==='digest')panel='<h3>领导层变动 · 交班记录</h3>'+h.calls.map(([d,choice])=>'<details><summary>11 月 '+newsDays[d][0]+' · '+choice+'</summary>'+newsDays[d][2]+'</details>').join('')+'<section>11 月 29 日 · Sam 正式回任 CEO，Greg 回任总裁，新初始董事会公布。'+sourceLink(eras[5][9])+'</section>'+btn('合并五份记录与正式公告',()=>{rememberFile('十一月纪要',h.calls.map(([d,c])=>newsDays[d][0]+c).join(' / '));nextEvent('五天的处理方式已保存。回任与董事会调整按公开结果记录。次年五月，又有人来告别。')},'active')
   let f=h.files[detail]
   return panel+'<hr>'+folder+(f?'<section>'+f.when+'<br>'+safe(f.content)+'</section>':'')+btn('浏览旧楼文件夹',()=>folders())
  }
  if(app===2){
   let ticket=h.apps.tickets||0
   let queue=k==='feedback'?'<div class="bubble">反馈 '+(ticket+1)+' / 2　'+['问参考书目时，给了一本查不到的书。','发送后一直在排队，没有出现回答。'][ticket]+'</div>'+btn('打开附件',()=>go(2,ticket))+(detail===ticket?'<div class="screen">'+['复查 · 引用条目未找到，响应时间正常','监控 · 队列超时，未生成内容'][ticket]+'</div>'+['评测组','服务组'].map((x,i)=>btn('转交'+x,()=>{
    if(i!==ticket){$('feedback').textContent=ticket?'看看服务器等待时间。':'已经收到回答，问题在内容上。';return}
    rememberFile('工单 '+(i+1),'已转交'+x);h.apps.tickets=++ticket;save();ticket===2?nextEvent('两组都已收到工单。服务组请你到机房调整并发。'):go(2)
   })).join('')+'<div id="feedback"></div>':''):''
   return '<b># 项目组 · 模拟消息</b>'+queue+'<div class="bubble">值班组　'+eventNow()[3]+'</div>'+h.notes.slice(-4).map(v=>'<div class="bubble mine">'+safe(v)+'</div>').join('')+field()
  }
  if(app===3)return '<div class="screen">~/projects　$ '+(k==='archive'?'待保存 · '+h.results.handover:'ready')+'<br>'+safe(h.apps.console||'ls 列文件 · status 查看任务 · save 保存')+'</div>'+field()+['ls','status','save'].map(x=>btn(x,()=>command(x))).join('')
  if(app===4){
   if(k==='plan'&&!h.mail.plan)return '请先打开项目组邮件的研究计划附件。'+btn('去收件箱',()=>go(0))
   return plotUI(k)
  }
 }
}
function plotUI(key){
 let data=plotSpec(key)
 return '<b>'+data.title+'</b><p>'+data.tip+'</p><canvas id="plot" width="600" height="204"></canvas><div id="sliders">'+data.labels.map((s,i)=>'<label>'+s+' <input aria-label="'+s+'" type="range" min="1" max="'+data.max+'" value="'+data.values[i]+'"><output></output></label>').join('')+'</div><div id="metrics"></div>'+(key==='lab'?btn('更喜欢 A',()=>voteFor(0))+btn('更喜欢 B',()=>voteFor(1)):'')+btn('保存结果',()=>submitPlot(key),'active')+'<div id="feedback" role="status"></div>'
}
function plotSpec(k){
 let h=hist(),r=h.results
 let d=({
  plan:['复现实验 · '+r.meet,'在同一赛道重复试跑。至少 4 次，记录失败，别只报最快的一次。',['试跑次数'],[2],10],
  lab:['轨迹比较 · 教学模拟','A 快但擦墙，B 慢而平稳。选一条，再调整两项权重使模型与偏好一致。',['速度权重','平稳权重'],[4,4],10],
  budget:['12 份机时','验证至少 2 份，临时任务至少留 1 份。',['训练','验证'],[9,1],11],
  load:['模拟服务 · 高峰','吞吐量至少 24 条／秒，资源占用不超过 15。占用量为并发的两倍加批量。',['并发','单批容量'],[2,3],10]
 })[k]||['试验台 · 自由模拟','拖动圆点或使用方向键，比较两条路线。',['速度权重','平稳权重'],[4,4],10]
 return {title:d[0],tip:d[1],labels:d[2],values:h.apps[k+'Values']||d[3],max:d[4]}
}
function compute(k){
 let [a,b]=plotSpec(k).values
 if(k==='plan')return ['试跑 '+a+' 次，抵达 '+Math.floor(a*.8)+' 次，平均 '+(12+3/a).toFixed(1)+' 秒',a>=4,String(a)]
 if(k==='budget')return ['训练 '+a+'，验证 '+b+'，剩余 '+(12-a-b),b>=2&&a+b<=11]
 if(k==='load')return ['吞吐量 '+a*b+' 条／秒，占用 '+(a*2+b)+' / 15',a*b>=24&&a*2+b<=15]
 let left=9*a+3*b,right=5*a+9*b,v=hist().apps.vote
 return ['A '+left+' 分　B '+right+' 分　'+(v==null?'还没投票':'我选了 '+(v?'B':'A')),v==null?false:v?right>left:left>right]
}
function voteFor(i){hist().apps.vote=i;save();drawPlot('lab')}
function submitPlot(k){
 let [s,ok,v]=compute(k),main=['lab','plan','budget','load'].includes(k)&&k===eventNow()[1]
 if(main&&!ok){$('feedback').textContent=({lab:'先投票。A 更快，B 更平稳。提高偏好项，让所选路线分数更高。',plan:'试跑样本不足，请增加到 4 次以上。',budget:'验证至少 2 份，训练和验证之和不能超过 11。',load:'试试降低并发、增大批量，例如 3 和 8。'})[k];return}
 rememberFile(plotSpec(k).title,s)
 if(main)nextEvent(s,v||s)
 else $('feedback').textContent='已保存到文件夹。'
}
function drawPlot(k){
 let cv=$('plot'),b=cv.getContext('2d'),d=plotSpec(k),[a,w]=d.values
 b.fillStyle='#0d2130';b.fillRect(0,0,600,204)
 for(let x=0;x<600;x+=30){b.fillStyle='#1e3941';b.fillRect(x,0,1,204)}
 b.font='bold 19px sans-serif'
 let tracks=!['budget','load','plan'].includes(k)
 if(tracks){
  for(let n=0;n<2;n++){
   b.strokeStyle=b.fillStyle=n?'#89dfcb':'#ffd393';b.lineWidth=4;b.beginPath()
   for(let x=0;x<550;x+=3){let y=32+n*46+(n?Math.sin(x*.015)*12:Math.abs(Math.sin(x*.04))*21-10);b.lineTo(x+34,y)}
   b.stroke();b.fillText(n?'B':'A',8,40+n*46)
   let score=n?5*a+9*w:9*a+3*w
   b.fillRect(34,53+n*48,score*3.7,6)
   if(hist().apps.vote===n)b.fillText('✓',568,40+n*46)
  }
 }else{
  let vals=k==='budget'?[a,w,12-a-w]:k==='plan'?Array.from({length:a},(_,i)=>i%5===0?1:7+i%3):[a*w/3,(a*2+w)*.8,8]
  vals.forEach((v,i)=>{let x=22+i*550/vals.length;b.fillStyle=v<0?'#db785f':['#95d5c7','#edba81','#a3adc9'][i%3];b.fillRect(x,105-Math.max(1,Math.min(80,v*6)),460/vals.length,Math.max(1,Math.min(80,v*6)));b.fillText(k==='plan'?(v===1?'未到':'到达'):k==='budget'?['训练','验证','余量'][i]:['吞吐','占用','目标'][i],x,22)})
 }
 d.values.forEach((v,i)=>{let y=133+i*47;b.fillStyle='#55777b';b.fillRect(28,y-2,546,4);b.fillStyle=i?'#ffc783':'#9af3d3';b.beginPath();b.arc(28+546*(v-1)/(d.max-1),y,13,0,7);b.fill()})
 $('metrics').textContent=compute(k)[0]
}
function wirePlot(k){
 let cv=$('plot');if(!cv)return
 let inputs=[...$('sliders').querySelectorAll('input')],drag=-1,d=plotSpec(k)
 function refresh(){
  hist().apps[k+'Values']=inputs.map(e=>{e.nextElementSibling.value=e.value;return +e.value})
  drawPlot(k)
 }
 inputs.forEach(e=>{e.oninput=refresh;e.onchange=()=>save()})
 cv.onpointerdown=e=>{let r=cv.getBoundingClientRect();drag=(e.clientY-r.top)*204/r.height>156?1:0;if(!inputs[drag])drag=0;cv.setPointerCapture(e.pointerId);cv.onpointermove(e)}
 cv.onpointermove=e=>{if(drag<0)return;let r=cv.getBoundingClientRect();inputs[drag].value=1+Math.round(((e.clientX-r.left)*600/r.width-28)*(d.max-1)/546);refresh()}
 cv.onlostpointercapture=()=>{drag=-1;save()}
 refresh()
}
