/* An independent save branch for the playable history. Legacy routes stay intact. */
const OAI='https://openai.com/index/'
const eras=[
 ['2015–16','第一份研究计划','2015 年 12 月 11 日，OpenAI 公布成立消息。Sam 与 Elon Musk 担任联合主席，研究主管是 Ilya，Greg 任 CTO。2016 年 4 月 27 日发布 Gym 测试版，提供比较强化学习算法的共同环境。',[0,1,2,5,6],0,
 ['成立公告','introducing-openai'],['Gym 测试版','openai-gym-beta']],
 ['2016–18','两段轨迹','2017 年，OpenAI 与 DeepMind 的研究者发表从人类偏好学习的强化学习研究。2018 年 6 月，OpenAI 介绍生成式预训练与监督微调的语言理解工作，后来常称 GPT-1。两项研究方法不同。',[0,1,2,3,5],2,
 ['人类偏好研究','learning-from-human-preferences'],['论文与作者','https://arxiv.org/abs/1706.03741'],['生成式预训练','language-unsupervised']],
 ['2019','一份算力，两种需求','3 月公布 OpenAI LP，由非营利组织控制并限制投资回报。7 月 22 日微软宣布投资 10 亿美元，双方合作建设 Azure 超算基础设施。游戏里的机时与分配方案都是模拟数值。',[0,1,2,3,4,5],6,
 ['组织调整','openai-lp'],['微软投资','microsoft-invests-in-and-partners-with-openai']],
 ['2020–21','空出来的位置','2020 年 5 月 GPT-3 论文公布，6 月 API 进入私测。年底 OpenAI 公告 Dario Amodei 离职。2021 年他与其他创始人成立 Anthropic，5 月公布 A 轮融资。两家机构公开讨论研究规模、可靠性与安全。公开材料不足以证实某一次会议或某个人的私下动机。',[0,1,2,3,4,5],5,
 ['GPT-3 论文','https://arxiv.org/abs/2005.14165'],['API 私测','openai-api'],['离职公告','organizational-update'],['Anthropic 公告','https://www.anthropic.com/news/anthropic-raises-124-million-to-build-more-reliable-general-ai-systems']],
 ['2022','发布夜','11 月 30 日，ChatGPT 以研究预览形式发布。对话训练结合人工示范、回答排序与基于人类反馈的强化学习。公告也列举了可能给出貌似合理却错误回答等局限。游戏工单与流量不是真实运营数据。',[0,1,2,4,5],6,
 ['发布与局限','chatgpt']],
 ['2023','五天的值班记录','3 月 14 日发布 GPT-4。11 月 17 日至 21 日按美国西岸时间整理领导层变动。21 日晚达成原则性协议，11 月 29 日发布正式回归公告。2024 年 3 月公开的审查摘要称双方信任破裂。最初董事会的说法与后来的审查摘要须分别归属，不能由此推断个人动机。',[0,1,2,4,5],3,
 ['GPT-4','gpt-4-research'],['11 月 17 日公告','openai-announces-leadership-transition'],['路透社 18 日报道','https://www.investing.com/news/stock-market-news/openai-cofounder-altman-planning-new-venture-the-information-3238325'],['五天时间线 · ABC','https://abcnews.com/amp/Business/sam-altman-reaches-deal-return-ceo-openai/story?id=105091534'],['正式回归','sam-altman-returns-as-ceo-openai-has-a-new-initial-board'],['后续审查摘要','review-completed-altman-brockman-to-continue-to-lead-openai']],
 ['2024','把副本留给后来的人','5 月 14 日 Ilya Sutskever 宣布离开 OpenAI。6 月 19 日，他与 Daniel Gross、Daniel Levy 一同公布 Safe Superintelligence（SSI）。本章告别发生在五月，六月的消息由事后档案补充。',[0,1,2,4,5],1,
 ['离任 · TechCrunch','https://techcrunch.com/2024/05/14/ilya-sutskever-openai-co-founder-and-longtime-chief-scientist-departs/'],['SSI · TechCrunch','https://techcrunch.com/2024/06/19/ilya-sutskever-openais-former-chief-scientist-launches-new-ai-company/'],['SSI 声明','https://ssi.inc/']],
 ['今天','午休之后','2025 年 5 月 16 日，OpenAI 介绍云端软件工程智能体 Codex。Tibo 以公开活动中的工作背景为参考。今日办公室为虚构场景，不作为实时人事名录。',[7],0,
 ['Codex 公告','introducing-codex'],['公开活动','https://openai.com/build-week/']]
]
const voices=[
 ['早期联合主席、后任 CEO。访谈中会从具体决策谈到取舍。','https://lexfridman.com/sam-altman-2-transcript/'],
 ['联合创始人、早期 CTO。现场演示中常边操作边逐步解释结果。','https://www.ted.com/blog/openai-cofounder-greg-brockman-demos-unreleased-chatgpt-plug-ins-live-at-ted2023/'],
 ['联合创始人、原首席科学家。访谈里常把问题拆成假设，再用例子解释。','https://www.dwarkesh.com/p/ilya-sutskever'],
 ['原研究副总裁，后联合创办 Anthropic。访谈里会区分观测、估计与条件。','https://www.dwarkesh.com/p/dario-amodei'],
 ['曾任 CTO。访谈涉及产品局限、使用反馈与监管。','https://time.com/6252404/mira-murati-chatgpt-openai-interview/'],
 ['创始成员、强化学习研究者。用训练步骤和比较实验解释推理问题。','https://www.dwarkesh.com/p/john-schulman'],
 ['创始成员、教育者。公开课程从很小的实现逐步搭出语言模型。','https://karpathy.ai/zero-to-hero.html'],
 ['Codex 工程工作。访谈关注开发者的实际流程与人的判断。','https://mastersofscale.com/openais-tibo-sottiaux-doesnt-want-humans-to-be-an-afterthought/']
]
const newsDays=[
 ['17 周五','董事会公告','董事会宣布 Sam 不再任 CEO，Mira 临时接任。Greg 随后宣布辞职。','交接表该改谁的名字？','按公告写临时负责人','保留来源并通知值班同事',4,1],
 ['18 周六','路透社报道','有消息人士称，Sam 正在讨论可能回归。此时尚未有正式协议。','能把回归写进确认栏吗？','标为谈判报道','在交接单留待核实',5,2],
 ['19 周日','周日晚间报道','谈判尚未带来回归公告。Emmett Shear 被选为新的临时 CEO，随后公开确认。','今天又换人了，昨天那条怎么办？','保留上条记录并追加更新','标出消息的先后时间',4,3],
 ['20 周一','公开信与微软消息','微软宣布拟由 Sam 和 Greg 加入其新 AI 团队。大批员工联署要求董事会辞职，Ilya 公开表示后悔参与董事会的行动。','哪些是意向，哪些已经发生？','微软消息标为计划','把员工公开信单列',2,3],
 ['21 周二','原则性协议','西岸时间当晚，OpenAI 宣布就 Sam 回任 CEO 和新初始董事会达成原则性协议。正式公告在 29 日。','该怎么收尾？','把正式公告留给后记','注明今天是原则性协议',5,4]
]
// target, activity, objective, rationale, optional guidance
const shifts=[
 [[153,'boot','恢复旧楼供电','终端还亮着，七批工作档案却离线了。','打开终端，点配电箱里的总闸。'],
 [165,'meet','找 Sam 报到','你回到成立之初。团队需要一份大家都能重复的实验计划。','和 Sam 讨论，再决定先看成功率还是耗时。'],
 [28,'plan','在电脑提交研究计划','让另一组拿到同一任务、比较标准和测试次数。','在桌面打开邮件，查看附件，在研究程序设置次数并提交。'],
 [60,'pitch','到讲台参加讨论','让 John 和 Andrej 试着复现计划，带走反馈。','走到会议区讲台，听两位同事的意见。']],
 [[168,'dario','找 Dario 看失败样本','同样到达终点，两次运行却截然不同。','找 Dario，他带着两段小车记录。'],
 [37,'lab','在白板比较两段轨迹','人可以表达偏好，即使很难写出完整的评分规则。','点轨迹投票，拖动权重点，比较预测分数，再保存。'],
 [167,'ilya','与 Ilya 复核结果','要向团队说明样本是否足够、模型究竟学到了什么。','找 Ilya。你们会另外看一项语言预训练研究。'],
 [60,'present','向研究组演示','把实际结果和不确定性一起交给下一组。','带上白板图表，在讲台选择讲解重点。']],
 [[166,'greg','和 Greg 查看资源请求','两项工作要共用有限的计算资源。','向 Greg 领取模拟机时表。'],
 [125,'budget','在机房分配机时','训练、验证和预留容量会互相影响。','在研究程序拖动两个控制点，至少给验证组两份，保留一份空闲。'],
 [165,'debate','向 Sam 说明预算取舍','把你选择的代价写进交接表。','找 Sam 讨论训练与验证的先后。']],
 [[168,'handover','与 Dario 交接评测','GPT-3 研究公布后，组内要交出可重复的少样本示例。','找 Dario，选择留下完整示例或失败样本。'],
 [28,'archive','把研究副本交给下一组','在人员变动之前，把实验和限制一同归档。','打开电脑的终端，输入 save 或点保存命令。'],
 [32,'empty','查看空下来的工位','到了年底，原本约好的同事不在了。','去开放办公区检查空椅旁的交接单。'],
 [167,'ask','向 Ilya 了解人员变化','分清组织公告与未经证实的离开原因。','向 Ilya 询问 Dario 的去向。'],
 [28,'sources','对照两家机构的公告','时间来到 2021 年，记录两边各自公开了什么。','电脑文件夹里分别查看两份公告，选择可以核实的事实归档。']],
 [[169,'shift','向 Mira 接班','ChatGPT 开放研究预览。你负责模拟反馈队列。','找 Mira 了解反馈队列。'],
 [28,'feedback','处理两份反馈','把错误回答和排队超时分给不同小组。','电脑聊天窗口逐条看附件，再选处理方式。'],
 [125,'load','调节服务负载','临时扩容不能耗尽验证所需资源。','在研究程序调节并发与单批容量，让吞吐量达到要求。'],
 [169,'report','和 Mira 完成交班','交接时同时报告服务状况和未解决的问题。','把两类结果交给 Mira。']],
 [[169,'march','和 Mira 试读 GPT-4 发布说明','先了解三月的技术进展，再进入十一月的值班。','与 Mira 交谈。'],
 ...newsDays.flatMap(([day,title,note,q,a,b,j],d)=>[[153,'phone','查收 11 月 '+day+' 的消息','根据手机附件更新值班记录。','打开手机，查看当天附件并回复。也可直接按 Q。'],[165+j,'brief','找 '+shortName(j)+' 讨论消息',q,'本人交谈后，选择当天的记录方式。每天的消息按西岸时间更新。']]),
 [53,'digest','在电脑汇编五天记录','厘清协议和正式公告之间的差别。','打开文件夹，查看已收集的五份记录，补入 29 日公告。']],
 [[167,'bye','向 Ilya 道别','把早年的实验结果和一起工作的经历带来。','五月，听他的告别。'],
 [87,'keepsake','给纪念册留一页','选一件你们共同留下的东西，写一句话给下一位同事。','可以先用手机拍照，也可直接选一份研究成果。'],
 [154,'wake','从旧楼南门离开','档案已经完整，六月的后记也已收录。','推门后在今天的工位醒来，仍能查看历史。']],
 [[172,'today','找 Tibo，或自由探索','工作、休息或聊天都由你决定。南门下班才进入片尾。','和 Tibo 讲梦、聊 Codex、做结对调试，或直接去南门。']]
]
const hist=()=>state.history
function eventNow(){
 if(todayPage())return dayEvent()
 let h=hist()
 if(state.days&&awake()&&trail73())return trail73()
 if(awake()&&life().done.tiboMeal&&life().done.tiboFix&&life().done.toolTalk&&life().done.dreamTalk)return [179,'leave','下班或继续探索','办公室没有截止时间。','南门播放片尾，看完可以回来。']
 return shifts[state.chapter][h.pos]
}
function dayNo(){return Math.max(0,Math.min(4,Math.floor((hist().pos-1)/2)))}
function stamp(){
 if(breakDay())return breakDay()[0]
 if(todayPage())return todayPage()[0]
 let c=state.chapter,p=hist().pos
 return c===0?['雨夜','2015.12','2016.04','2016.04'][p]:c===1?p===0?'2016 年末':p===1?'2017.06':'2018.06':c===3?['2020.06','2020.06','2020 年末','2020 年末','2021.05'][p]:c===5?p===0?'2023.03':p===11?'2023.11.29':'11 月 '+newsDays[dayNo()][0]:c===6?p===2?'2024.06':'2024.05':eras[c][0]
}
function present(j){
 if(todayPage()){
  if(j===3&&played('lastmeal')||j===2&&played('farewell'))return false
  if(j===6&&breakDay()?.[0]==='2017.03')return false
  if(j===6&&breakDay()?.[0]==='2024.03')return false
  if(state.chapter===5&&j===6)return true
  if(ruins()||pageKey()==='boot')return false
  if(state.chapter===3&&hist().pos>=3&&j===3)return false
  if(state.chapter===5&&hist().pos>0&&hist().pos<6&&[0,1].includes(j))return false
  if(state.chapter===6&&hist().pos>=2&&j===2)return false
  return eras[state.chapter][3].includes(j)
 }
 const c=state.chapter,p=hist().pos
 if(!c&&!p||c===3&&j===3&&p>=2||c===5&&p>0&&p<11&&(j===0||j===1)||c===6&&p>=2&&j===2)return false
 return eras[c][3].includes(j)
}
function sourceLink([title,path]){
 const url=path.startsWith('https')?path:OAI+path+'/'
 return '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a>'
}
function sources(c=state.chapter,close=play){
 deskUI(eras[c][0]+'　'+eras[c][1],()=>'<p>'+eras[c][2]+'</p><div class="links">'+eras[c].slice(5).map(sourceLink).join('')+'</div>'+(c===5?newsDays.map(r=>'<section><b>11 月 '+r[0]+'　'+r[1]+'</b><br>'+r[2]+'</section>').join(''):'')+'<p>以上为公开资料概述。员工身份、交谈、消息、实验数字、人物关系和建筑均属虚构。外部原文需联网。</p><details><summary>人物背景与表达参考</summary>'+voices.map(([v,url],j)=>'<p>'+sourceLink([crew[j].name,url])+'　'+v+'</p>').join('')+'</details><hr>'+eras.map((e,i)=>btn(e[0],()=>sources(i,close),i===c?'active':'')).join(''),close,'史实档案 · 含后续事件')
}
function beginHistory(name){
 state=fresh();state.history={pos:0,log:[],results:{},calls:[],photos:[],mail:{},answers:{},files:[],events:{},notes:[],inbox:[],apps:{},score:0}
 if(name){state.days={book:{},recalled:[]};state.name=name;applyProfile()}
 locate(0,288,280);save()
 if(name)return sequence([[null,'雨夜。你在废弃的办公室醒来，手里攥着一条空挂绳。'],[-1,'工牌呢？我记得第一天，Greg 亲手把它交给我。'],[null,'点左上目标或按 Q 到前台接通电源。史实可在「史实」里查阅，人物私下的对话和生活均为虚构。']],play)
 sequence([[null,'雨夜。你是这栋楼的前员工，在废弃的旧总部醒来。前台只剩一台终端亮着。'],[-1,'七份工作记录，全是离线状态。最后一项写着我的名字。我先看看配电箱。'],[null,'点左上目标或按 Q 自动前往。点「任务」可查看地点、原因和操作提示。人物对白与工作场景均为虚构。']],play)
}
function nextEvent(result,decision=''){
 if(todayPage()){
  if(pageKey()==='boot'){state.flags.power=true;return dayDone('boot','通电','灯亮起来了。门口站着一个抱着纸箱的人。')}
  return play()
 }
 let h=hist(),e=eventNow(),c=state.chapter
 if(awake())return play()
 h.log.push([stamp(),e[2],result]);h.results[e[1]]=decision||result
 if(e[1]==='brief')h.calls.push([dayNo(),decision])
 if(e[1]==='boot')state.flags.power=true
 if(e[1]==='wake'){if(h.log.at(-2)?.[1]===e[2])h.log.pop();save();return scene('wake','')}
 h.pos++
 let transition=h.pos===shifts[c].length
 if(transition){state.chapter++;h.pos=0}
 if(e[1]!=='boot'){life().turn++;for(let colleague of crew){let a=rel(colleague.j);if(a.promised&&a.promised.due<life().turn)miss(colleague.j)}}
 if(eventNow()[1]==='phone'){h.inbox.push(dayNo());fx(740,.2,.15);fx(990,.18,.12,false,.17)}
 save();bell()
 let s=eventNow(),lead=transition?eras[state.chapter][0]+'　'+eras[state.chapter][1]:stamp()+'　工作记录'
 dialog(lead,'<b>'+safe(result)+'</b><br><br>'+s[3]+'<br><br>下一步　'+s[2]+' · '+destination(),[['继续探索',play],['直接前往',()=>historyGo()]],play,'虚构演绎　/　进度已保存')
 mainAction=play
}
function destination(){if(afterStory())return '今天的日记';let e=eventNow();return e[1]==='phone'?'手机':pair(names[obj(e[0]).r])+' · '+label(e[0])}
function historyGo(){if(afterStory())return sunset();let [i,key]=eventNow();if(key==='phone')return mobile();navigate(i)}
function logbook(){
 if(todayPage())return dayJournal()
 let [id,key,title,why,help]=eventNow(),h=hist()
 deskUI(eras[state.chapter][1],()=>'<div class="tip"><b>'+title+'</b><p>'+why+'</p>'+btn('前往 · '+destination(),historyGo,'active')+'</div><details><summary>具体怎么做？</summary>'+(obj(id).k==='guest'?'当前在'+pair(names[obj(id).r])+'，点击前往会自动找到对方。':help)+'</details><ul class="progress">'+shifts[state.chapter].map((e,i)=>'<li class="'+(h.pos===i?'now':'')+'">'+(h.pos>i?'✓ ':h.pos===i?'◆ ':'○ ')+e[2]+'<small>'+(e[1]==='phone'?'手机':pair(names[obj(e[0]).r]))+'</small></li>').join('')+'</ul>'+btn('史实与来源',()=>sources(state.chapter,logbook))+btn('档案伙伴',helperChat)+btn('同事',roster)+(awake()?btn('南门下班',()=>navigate(179)):'')+(awake()&&h.photo?'<details><summary>纪念册里的照片</summary><img style="width:100%" src="'+h.photo[2]+'"></details>':'')+'<details><summary>已完成的工作 · '+h.log.length+'</summary>'+h.log.slice().reverse().map(([d,title,item])=>'<section>'+d+' · '+title+'<br>'+safe(item)+'</section>').join('')+'</details>',play,stamp()+'　/　任务与行程')
}
// One persistent scene box. Enter reveals a line before advancing it.
let typer=0
function sequence(lines,done=play,choices=[],leave=play){
 reset();mode='panel';openPage='speech';route=[];target=null;speed=0;back=leave
 layer.innerHTML='<div class="speech"><div class="face"><canvas width="52" height="56" id="face"></canvas><b id="speaker"></b></div><div class="speechText"><small>'+stamp()+'　·　虚构演绎</small><div id="utter"></div><div id="answers"></div></div></div>'
 let n=0
 function show(){
  let [j,line]=lines[n],box=$('utter'),area=$('answers'),letters=Array.from(line),i=0
  let who=j===null?'旁白':j===-1?playerName():typeof j==='string'?j:shortName(j)
  $('speaker').textContent=who
  let old=g;g=$('face').getContext('2d');R(0,0,52,56,'#16353c');glow(26,32,38,'#efc7886e')
  g.save()
  if(typeof j==='number'){g.translate(-26,-15);g.scale(2,2)}
  if(j===null||typeof j==='string'){slab(12,16,28,27,wood,dark,paperC);sheet(17,21,18,16)}
  else if(j<0)person(26,51,0,0,0,0)
  else resident(26,52,j,0,0,0,/[?？]/.test(line)?'reach':'')
  if(state.days&&typeof j==='number'&&j>=0){
   let y=52-22*[1.04,1,1.14,1.07,1,1,1,1.09][j]
   if(/[谢笑！吃]/.test(line)){R(24,y,5,1,'#853f37');R(23,y-1,1,1,'#853f37');R(29,y-1,1,1,'#853f37')}
   if(/[？]/.test(line))lineBrow()
   function lineBrow(){R(22,y-6,3,1,dark)}
  }
  g.restore();g=old;box.textContent='';area.innerHTML='';actions=[]
  function advance(){
   if(i<letters.length){i=letters.length;box.textContent=line;finish();return}
   if(n+1<lines.length){n++;show()}else if(!choices.length)done()
  }
  function finish(){
   clearInterval(typer)
   if(n===lines.length-1&&choices.length){mainAction=null;area.innerHTML=choices.map(([s,f],idx)=>btn(s,f,idx?'':'active')).join('')}
   else area.querySelector('button').textContent=n===lines.length-1?'结束对话':'继续  ›'
  }
  area.innerHTML=btn('显示全文',advance);mainAction=advance
  let pause=0
  typer=setInterval(()=>{if(!box.isConnected)return clearInterval(typer);if(pause-->0)return;let ch=letters[i++];box.textContent+=ch;if(state.days&&/[。，？！…]/.test(ch))pause=ch==='，'?2:4;if(i>=letters.length)finish()},25)
 }
 show()
}
function chapterTalk(key){
 let h=hist(),r=h.results
 function decide(j,title,items){
  return items.map(([button,text,value])=>[button,()=>{
   let a=rel(j);a.you+=button===items[0][0]?1:2;a.them++;a.help++;remember(j,'我们在 '+stamp()+' 一起做了「'+title+'」。你选了'+button+'。')
   nextEvent(text,value||button)
  }])
 }
 const end=(j,name,results)=>[...decide(j,name,results),['先聊点别的',()=>chatScene(j)]]
 switch(key){
 case 'meet':return sequence([[0,'你是来帮我们整理实验的吧？我们刚公布成立消息。现在两组人都说自己的小车跑得好，可他们连终点都没设在同一个地方。'],[1,'我能搭个公用测试场。你先定一项大家都报的指标。'],[-1,'要是只看速度，跑得快但总翻车也算好吗？'],[0,'所以要把没跑完的也记下。你想先看哪一项？']],play,end(0,'定义实验',[['到达率','大家先统计有多少次到达终点，再记录用时。','到达率'],['平均用时','先比较用时，没跑完的单独列出。','平均用时']]))
 case 'pitch':return sequence([[5,'收到你的计划了。Gym 刚开放测试，终于能用同一个环境比较算法。'],[6,'我按你的设置跑了 '+r.plan+' 轮。两辆车都到了，一辆却总擦着墙过去。'],[-1,'我们的主指标是'+r.meet+'，看不出哪条路线更稳。'],[5,'把两段轨迹留着。下一次可以请人直接比较。']],play,end(5,'团队讨论',[['保留原始轨迹','两条路线随计划归档。下一组想知道人会偏好哪条。'],['附上碰撞次数','你补上了碰撞统计，下一组会把它同人的判断比较。']]))
 case 'dario':return sequence([[3,'你上次选了「'+r.pitch+'」。我们把那两段记录找出来了。一个快，一个稳。'],[-1,'我很难说擦一次墙应该罚多少分。'],[3,'那就先别写罚分。给人看两段行为，问更喜欢哪一段。我们试着用选择来估计评分。'],[2,'也记下你调过什么。一个例子还说明不了模型能不能举一反三。']],play,end(3,'偏好实验',[['先看安全距离','你会先比较贴墙和绕行，再看评分的变化。'],['先看完成速度','你先看耗时，再检查是否把速度权重放得太大。']]))
 case 'ilya':return sequence([[2,'你的实验单写着「'+r.lab+'」。如果起点和终点换了呢？'],[-1,'只有这一对轨迹，还不能说我们学到了普遍偏好。'],[2,'对。还有另一件事要分清。今天那篇语言研究先用大量文字预训练，再用任务样例微调。'],[3,'那和刚才的偏好打分是两条研究路线。做展示时把两张图分开。']],play,end(2,'复核',[['提出新场景','你把更换起点列入下一轮实验。'],['记录样本限制','你在图表上注明只比较了一对轨迹。']]))
 case 'present':return sequence([[-1,'我们看了两条路线。'+r.lab+'。权重是我手动设的，只用来解释偏好的影响。'],[3,'那语言模型的结果能放这张表里吗？'],[-1,'不能。预训练和微调得用另一组语言任务评估。'],[2,'两类实验都需要时间，得有人替下一轮做机时预算了。']],play,end(2,'成果展示',[['优先复验','你为复验申请了一组独立的机时。'],['先扩大训练','你计划扩大训练，同时保留小规模复验。']]))
 case 'greg':return sequence([[1,'三月公布了由非营利组织控制、回报设有上限的 OpenAI LP。七月微软宣布投资十亿美元，双方合作建设超算。'],[-1,'那我们申请的机时够了吗？'],[1,'合作是长期的。这周模拟排班只有十二份。上次你选了「'+r.present+'」，这回得给训练、验证和临时任务都留位置。']],play,end(1,'资源会议',[['接手机房排班','机房开放了 12 份演示机时。验证至少两份，备用至少一份。']]))
 case 'debate':return sequence([[0,'我看到你的表了。'+r.budget+'。要是今晚临时来一组测试呢？'],[1,'挪用验证的时间，报告会推迟。少跑一轮训练，明早就少一组新结果。'],[-1,'我会把取舍和数字一起留下。']],play,end(0,'预算复盘',[['先保住验证','你留下了优先验证的交接规则。下一组据此安排语言任务。'],['先保住训练','训练照常，新增验证排入下一窗口。交接单保留了这笔代价。']]))
 case 'handover':return sequence([[3,'GPT-3 论文出来了。你排机时的时候选了「'+r.debate+'」，今天我们拿到了一批结果。'],[3,'看这个例子。给模型几组输入和答案，不改参数，再让它接着答。只保留答对的那页，下一组会高估表现。'],[-1,'我把提示和输出一起交出去。想让接手的人先看到哪一份？']],play,end(3,'研究交接',[['失败样本','交接单标出了一个答非所问的例子。'],['完整上下文','演示输入、示例和原始输出一起装订。']]))
 case 'empty':return sequence([[null,'2020 年末。靠垫还在，工牌架空了。显示器旁只留着你存下的「'+r.handover+'」。'],[-1,'交接完成了，可明天的评审还写着 Dario 的名字。我去问问 Ilya。']],()=>nextEvent('工位已经空置。先核对公告，暂不填写离开原因。'))
 case 'ask':return sequence([[-1,'Dario 不在工位上了。我们这份交接还交给谁？'],[2,'研究组接手。公告已经说他要离开，和几位同事筹备新项目。'],[-1,'有人说是因为某一次争论。'],[2,'公告没有给出这样的结论。你可以把不同团队公开说过的研究重点并排放，别替任何人猜原因。']],play,end(2,'核对交接',[['等新团队公开说明','时间来到 2021 年 5 月。新公司的公开资料已收入文件夹。']]))
 case 'shift':return sequence([[4,'今天是 11 月 30 日，ChatGPT 开放研究预览。过去演示时我们能看到每个例子，现在要从用户反馈里找问题。'],[5,'还记得小车轨迹吗？这里也会用人对不同回答的排序，但对话还有人工示范等训练环节。'],[4,'先把两份工单分开。排队很久和答错了话，处理的人不同。']],play,end(4,'发布交班',[['打开值班队列','两份模拟反馈抵达办公电脑。一份要找评测组，一份要找服务组。']]))
 case 'report':return sequence([[4,'排队情况怎么样？'],[-1,r.load+'。但机器跑得再快，也不会把编出来的书名变成真的。'],[4,'是的。把那条反馈留在评测集里，下次发布前先测。']],play,end(4,'发布复盘',[['附上错误回答','验证集新增一条错误引用。三月的发布准备会复用这条反馈。'],['附上等待曲线','你保留了峰值负载曲线，供下轮发布做准备。']]))
 case 'march':return sequence([[4,'今天是 3 月 14 日。GPT-4 研究介绍写的是可以接收图像和文字，输出文字。不要把研究能力写成每个用户已能使用的功能。'],[-1,'上次我交了「'+r.report+'」。这次我把发布说明和实际开放范围分开记。'],[4,'以后值班消息也这样写。每条保留日期和出处。']],play,end(4,'三月发布',[['建立交接日志','八个月后，手机上来了第一条领导层变动通知。按当地日期逐日记录。']]))
 case 'brief':{
  let [day,title,note,q,a,b,j]=newsDays[dayNo()]
  return sequence([[j,q],[-1,'我查到的是「'+title+'」。'+note],[j,['先按公布的临时安排交班。别替任何人补写私人原因。','报道里是可能回归。明天换人值班，也得看得出还没定。','把周末两条都留着。否则明早的人会以为中间什么都没发生。','把公开表态和实际任职分成两栏。联署也不等于每个人都已经辞职。','今天先写原则性协议。正式公告发了再补日期。'][dayNo()]]],play,end(j,day+'交接',[[a,'已存档 · '+a+'。'+(dayNo()<4?'次日的通知已抵达。':'11 月 29 日公告已到。')],[b,'已存档 · '+b+'。'+(dayNo()<4?'请查看次日消息。':'等待正式公告的记录可以更新了。')]]))
 }
 case 'bye':return sequence([[2,'我要离开了。收拾东西的时候翻到了你在白板上那次比较。你还记得选了哪条路吗？'],[-1,r.lab+'。你问我，要是换个起点怎么办。'],[2,'你当时选了「'+r.ilya+'」。'+(rel(2).kept.length?'还有我们一起做的「'+crew[2].jobs[rel(2).kept[0]][0]+'」，那天谢谢你。':'我希望接手的人也能看到那一页。')],[-1,'我再放一份副本在纪念册里。谢谢你那天没让我直接擦掉白板。']],play,end(2,'五月告别',[['再见，Ilya','他把实验副本留给了你。现在轮到你决定给后来的人看什么。'],['请保留我的批注','你的批注和实验图放在了一起。你可以再给同事留一句话。']]))
 }
}
function historyBar(){
 let h=hist(),e=eventNow(),notify=e[1]==='phone'
 actions=[];hud.dataset.dest=afterStory()?'日记':notify?'手机':pair(names[obj(e[0]).r])
 hud.innerHTML='<button id="goal" onclick="nextObjective()"><small>'+stamp()+' · '+pair(names[state.room])+'</small><strong>'+e[2]+'</strong><span id="quick"></span></button><div>'+btn('任务',logbook)+btn('地图',()=>mapMenu())+btn(notify||state.days?.morning?.unread.length||groupUnread()||state.days&&state.days.network?.pulse?.fresh||state.days&&hotline[netDay()]&&!netState().read.includes(hotline[netDay()][1])?'手机 ●':'手机',()=>mobile(),notify?'active':'')+btn('同事',peopleHere)+(outingsAllowed()?btn(leisure().post?'邀约 ●':'外出',()=>outings()):btn('史实',()=>sources()))+btn('菜单',menu)+'</div>'
 touch.hidden=!opt.pad
}
function historyUse(o,skip=false){
 if(!skip&&state.days&&awake()&&use73(o))return
 if(todayPage()&&dayUse(o))return
 let [id,k]=eventNow(),i=o.i,h=hist()
 if(i===id&&!(skip&&k==='trace')){
  if(k==='boot'){
   block('旧总部 · 档案配电箱',()=>'<div class="breaker"><i></i><i></i><i></i><i></i>'+btn('接通总闸',()=>{
    let el=layer.querySelector('.breaker');el.classList.add('live');el.querySelector('button').disabled=true;fx(140,.32)
    setTimeout(()=>{if(el.isConnected)nextEvent('走廊重新亮了。第一份档案是 2015 年 12 月的成立公告。你走进了当时的办公室。Sam 和 Elon Musk 担任联合主席，Ilya 负责研究，Greg 任 CTO。')},660)
   })+'</div><p>这是档案终端的备用电源。接通后，灯光和各年份的工作记录将一起恢复。</p>')
   return
  }
  if(k==='phone')return mobile()
  if(['plan','budget','archive','sources','feedback','load','digest'].includes(k))return desktop()
  if(k==='lab'){disc(6);block('研究白板',()=>plotUI(k));wirePlot(k);return}
  if(k==='keepsake'){
   let opts=['轨迹比较','算力方案','五天记录',...(h.photos.length?['最近的照片']:[])]
   block('团队纪念册',()=>'<p>挑一件你参与过的事，留给下一位同事。</p>'+opts.map((title,n)=>btn(title,()=>{
    h.selection=n;let info=[h.results.lab,h.results.budget,h.calls.map(v=>v[1]).join(' · '),h.photos[0]?.[1]][n]
    $('souvenir').innerHTML=n===3?'<img src="'+h.photos[0][2]+'" alt="照片">':safe(info)
   })).join('')+'<div id="souvenir">尚未选择</div>'+field()+btn('留下「明天见」',()=>keep('明天见')))
   h.selection=null
   function keep(v){
    if(h.selection==null){$('souvenir').textContent='请先选择纪念物。';return}
    state.favorite=[35,125,53,87][h.selection];life().letter=v
    if(h.selection===3)h.photo=h.photos[0]
    nextEvent('你留下了「'+opts[h.selection]+'」。六月，Ilya 等人公布了 SSI。七份档案已恢复，给你自己的最后一条提醒是准时去吃午饭。',opts[h.selection])
   }
   bindText(keep,'给下一位同事写句话');return
  }
  if(k==='wake')return dialog('旧楼 · 大厅南门','带着「'+safe(h.results.keepsake)+'」回去。醒来后可以继续查看史实与个人纪要。',[['推开门',()=>nextEvent('回到今天')],['再逛逛',play]])
  if(k==='today')return talk(7)
  if(k==='leave')return leaveToday()
  return chapterTalk(k)
 }
 if(i>=165)return devices(o)
 if([157,159,162].includes(i))return officeTalk(i)
 if(i===154)return logbook()
 if(o.k==='pc'||o.k==='keyboard')return desktop()
 let options=[]
 let side=sides[o.r]
 if(side&&side[2]===i&&!sideDone(o.r)&&side.slice(0,2).every(seen))options.push([pair(side[4]),()=>sidePuzzle(o.r,side,play)])
 if(i===37||i===55)options.push(['实验模拟',()=>{block('白板练习',()=>plotUI('free'));wirePlot('free')}],['自由绘画',()=>board()])
 if(i===71)options.push(['冲咖啡',coffee])
 if([18,77,142].includes(i))options.push(['玩街机',()=>arcade()])
 if(['plant','pot'].includes(o.k))options.push(['浇水',()=>water(i)])
 if(['light','lamp'].includes(o.k))options.push([life().lights[i]?'开灯':'关灯',()=>{life().lights[i]=!life().lights[i];stepLife('调整'+label(i));play()}])
 if(['chair','sofa','bench'].includes(o.k))options.push(['休息一会儿',()=>{stepLife('短暂休息');play()}])
 if(i===87&&h.results.keepsake)options.push(['我留下的那页',()=>dialog(h.results.keepsake,safe(life().letter))])
 if(i===17&&!h.events.cake)options.push(['分享点心',()=>{h.events.cake=true;life().bag.push('生日蛋糕');stepLife('领取蛋糕');play()}])
 options.push(['收起',play])
 dialog(label(i),o.a[2+opt.en],options,play,'生活速写 · 虚构')
}
