// Dates on public clippings are separate from the fictional playable scenes.
const days=[
[
 ['雨夜',153,'boot','接通前台电源','旧楼','雨把工牌上的字泡花了。前台有一盏灯还亮着。'],
 ['2015.12',166,'seat','跟 Greg 领工牌','办公室','Greg 在门口等你，第一张桌牌还没写。',[1,0]],
 ['2015.12 · 周末',165,'future','和 Sam 走到街角','夜街','灯都关了。Sam 招手问你要不要一起走一段。',[0]],
 ['2016.04',171,'route','看 Andrej 的小车','办公室','Gym 测试版发布了。Andrej 想把一个小例子讲给从没写过代码的人听。',[6,5]],
 ['2016.05',170,'supper','赴 John 的晚餐','餐馆','John 找到一家关门很晚的小店，给你留了两个位置。',[5,6,1]]
],[
 ['2017.06',168,'rain','给 Dario 带把伞','夜街','门边只剩一把折伞。Dario 抱着两张小车轨迹图，正准备冒雨回去。',[3]],
 ['2017.12',167,'party','参加冬日聚会','聚会','Ilya 把相机搁在书上。往年负责拍照的人总不在照片里。',[2,3,5,0]],
 ['2017.12 · 次日',168,'gift','交换冬日礼物','聚会','桌上还剩几张彩纸。你可以把小礼物亲手交给一个人。',[3,2]],
 ['2018.06',167,'sentence','在天台接一句话','天台','语言预训练研究公布后，Ilya 带着两张半截的纸条来找你。',[2]]
],[
 ['2019.03',165,'lp','跟 Sam 聊聊新公告','天台','组织结构的公告挂在内网首页。Sam 把手机递过来，问你先看到了什么。',[0]],
 ['2019.07',166,'toast','给 Greg 分一块蛋糕','聚会','微软投资的消息出来了，Greg 正试着用一把塑料勺切蛋糕。',[1,4]],
 ['2019.08',168,'seatmate','和 Dario 换个位子','餐馆','店里换了菜单，Dario 还记得上次大家坐的那桌。',[3,2]]
],[
 ['2020.06',168,'postcard','听 Dario 读明信片','办公室','一张由模型续写的明信片落到了你桌上。寄件地址看起来很眼熟。',[3]],
 ['2020 年末',168,'pack','看一眼纸箱里的东西','办公室','Dario 说自己快要离开，想问你桌上的东西该留给谁。',[3]],
 ['2020 年末 · 最后一天',168,'lastmeal','与 Dario 道别','餐馆','Dario 把午饭时间空了出来。也可以只在门口说声再见。',[3]],
 ['2020.12.29',32,'empty','看看空下的座位','办公室','离任公告已经发布。椅背上还有一块被靠垫挡住的浅色布面。',[2]],
 ['2021.05.28',167,'letter','和 Ilya 看新消息','天台','Anthropic 公布首轮融资。你翻到了离别那天的旧消息。',[2]]
],[
 ['2022.11.30',169,'preview','坐到 Mira 身边','办公室','ChatGPT 开放研究预览。Mira 想和你一起读第一批使用体验。',[4,5]],
 ['2022.12',165,'launch','邀请 Sam 一起入镜','聚会','办公室里有人第一次用聊天机器人写家信。Sam 还记得那晚的街角。',[0,4,5,1]],
 ['2022.12 · 次日',169,'after','和 Mira 去吃早餐','餐馆','Mira 发来一张面包店的定位。今天她只带了一本纸书。',[4]]
],[
 ['2023.03.14',169,'marchLight','陪 Mira 看窗外','天台','GPT-4 的研究介绍公布了。Mira 问你，有什么东西特别想让模型看一眼？',[4,6]],
 ['2023.11.17',169,'fri','接 Mira 的电话','办公室','董事会公告后，Mira 发来一条短消息。',[4]],
 ['2023.11.18',170,'sat','陪 John 去街口','夜街','John 说他一直在刷新网页，想把手机收起来走一走。',[5]],
 ['2023.11.19',170,'sun','给周日留一盏灯','办公室','换班的人还没到。John 问你要不要把靠窗那盏灯留下。',[5]],
 ['2023.11.20',167,'mon','到天台陪 Ilya','天台','公开信传开了。Ilya 坐在天台最背风的地方。',[2]],
 ['2023.11.21',170,'tue','和 John 等末班车','夜街','晚间收到原则性协议的消息，车站还有两个人没走。',[5]],
 ['2023.11.29',165,'returnSam','和 Sam 再走一次','夜街','正式回归公告发布。Sam 约你走当年下班的那条路。',[0,1]]
],[
 ['2024.05',167,'revisit','陪 Ilya 再看一处地方','天台','Ilya 想在离开前多走几步。路线由你挑。',[2]],
 ['2024.05.14',167,'farewell','把最后一句话说完','夜街','Ilya 宣布离开。一起走到街角，或在门边告别。',[2]],
 ['2024.06.19',87,'album','翻开纪念册','办公室','SSI 的消息传来。合上纪念册时，办公室里的灯一盏盏灭了。',[]],
 ['旧楼 · 雨夜',21,'badge','寻找初代工牌','旧楼','自由探索旧工位、餐桌、白板和相册。准备好后去办公区找工牌。',[]],
 ['旧楼 · 天亮前',154,'wake','从南门回去','旧楼','工牌已经在手里。你可以再逛一会儿，随时从南门离开。',[]]
]]
const chapterNames=['第一张桌牌','照片里的人','换一把椅子','最后一顿午饭','街角的回答','五个晚上','灯灭以后','今天']
const todayPage=()=>state.days&&!awake()?days[state.chapter][hist().pos]:null
const pageKey=()=>todayPage()?.[2]
const ruins=()=>['badge','wake'].includes(pageKey())
const played=k=>state.days?.book[k]
const seatName=()=>played('seat')?.value||'靠窗'
function dayEvent(){
 if(afterStory()&&breakDay()){
  let l=leisure(),d=breakDay(),j=d[1],target=littleThings[d[0]][0],spot=corners[d[2]][target][0],name=shortName(j)
  if(l.post)return [154,'closeDay',name+' 约你去'+spot,d[3],'点「邀约 ●」回复，或者按 Q 打开日记。']
  let follow=l.notes['after'+dayCode()]
  if(follow&&!follow.done)return [154,'closeDay',name+' · '+follow.title,follow.detail,'外出时约上 '+name+' 到'+venueNames[follow.v]+'，或按 Q 翻页。']
  if(l.notes[dayCode()])return [154,'closeDay','记下今天的'+spot,l.notes[dayCode()],'按 Q 可以结束今天。']
  if(!l.declined)return [154,'closeDay','和 '+name+' 去'+spot,d[3],'可从外出里约人，也可以按 Q 翻页。']
 }
 if(sideNow())return [154,'closeDay','✦ '+sideNow()[0],'还有一段可选插曲。下一段主线 · '+tomorrow()[3],'回办公室走走，留意来找你的同事。也可以按 Q 翻日记。']
 if(afterStory())return [154,'closeDay',breakDay()?'自由日 · 外出或结束今天':'自由探索 · 今天的日记','今天的故事已经记下，可以留在这里，约同事出去，或主动翻到下一天。','按 Q 打开日记。点击外出可独自散步或约人同行。']
 let [date,id,key,title,place,why]=todayPage()
 let work=pendingBrief()
 if(work)return [workSite[key],key,'主线 1/2 · '+work[2],work[3],'按 Q 到现场，先查看材料，再决定怎么处理。']
 if(briefs[key])title='主线 2/2 · '+title
 return [id,key,title,why,ruins()?'按 Q 前往。也可以先打开手机相册，或去旧桌、白板和午餐邀请旁看看。':'按 Q 或点击左上角的目标前往。到场后跟随对话，也可以先自由探索。']
}
function nameCard(old){
 reset();mode='panel';openPage='naming';back=home
 layer.innerHTML='<div class="sheet naming"><small>OPENAI　 /　2015　 ·　虚构员工</small><h2>'+(old?'补写旧工牌':'第一天，你叫什么？')+'</h2><form id="sign"><label for="signName">工牌姓名</label><input id="signName" autocomplete="off" maxlength="20" value="'+safe(old?.name||opt.playerName||'玩家')+'"><p role="status" id="nameHint">中文或英文，最多 10 个字。以后可以在设置里修改。'+(!old&&read('auto')?'确认后覆盖自动进度，手动档保留。':'')+'</p><button type="submit" class="active">确认姓名</button></form>'+btn('返回',home)+'</div>'
 let input=$('signName');input.focus();input.select()
 $('sign').onsubmit=e=>{
  e.preventDefault();let v=input.value.trim().normalize('NFC')
  if(!/^[\p{L}\p{M} ·._\d-]{1,10}$/u.test(v)||!/[\p{L}\d]/u.test(v)){$('nameHint').textContent='请填写 1 至 10 个字，不能留空。';input.focus();return}
  opt.playerName=v;write('options',opt)
  if(old){old.name=v;resume(old);save()}else beginHistory(v)
 }
}
function dayJournal(){
 const c=state.chapter,d=dayEvent(),h=hist()
 deskUI(chapterNames[c],()=>'<section><b>'+d[2]+'</b><p>'+d[3]+'</p>'+btn('前往 · '+destination(),historyGo,'active')+'<p>'+d[4]+'</p></section>'+(outingsAllowed()?btn('外出或约人',()=>outings()):'')+btn('相册',()=>mobile('photos'))+btn('同事',peopleHere)+btn('史实与来源',()=>sources(c,dayJournal))+btn('档案伙伴',helperChat)+(ruins()?[[28,'旧工位'],[70,'餐桌'],[37,'研究白板'],[87,'纪念册']].map(([i,s])=>btn(s,()=>navigate(i))).join(''):'')+(outingsAllowed()?btn('人物参考',peopleSources):'')+'<h3>这一章</h3>'+days[c].map(([date,,k,title],i)=>'<p>'+(i<h.pos?'✓ ':i===h.pos?'◆ ':'○ ')+date+'　'+title+'</p>').join('')+sideButton()+'<h3>私下的事</h3>'+sideSummary()+'<h3>团队动态</h3>'+Object.keys(teamIntro).filter(k=>played(k)||k===pageKey()).map(teamCard).join('')+'<h3>工作交接</h3>'+Object.values(state.days.desk||{}).reverse().map(m=>'<section>'+m.date+' · '+m.title+'<br>'+m.choice+'<br>'+m.result+'</section>').join('')+'<h3>聚会记忆</h3>'+reunion().log.slice().reverse().map(m=>'<p>'+m.date+' · '+safe(m.note)+'</p>').join('')+'<h3>走过的日子</h3>'+h.log.slice().reverse().map(([date,title,line])=>'<section>'+date+'　'+title+'<br>'+safe(line)+'</section>').join(''),play,stamp()+' · 私人日记')
}
function bond(j){
 let a=rel(j),b=a.events
 return safe(a.space?'我们约好给彼此一点时间。':b.at(-1)|| (a.talk.length?'已经聊过天了。':'还没有单独相处过。'))
}
function companyAnswer(j,q){
 let event=eventAnswer(j,q);if(event)return event
 let party=lastParty(j)
 let work=Object.values(state.days.desk||{}).findLast(m=>m.pair?.split('/').includes(String(j)))
 if(work&&/交接|分歧|那次工作|值班/.test(q))return '你还记得「'+work.title+'」吗？'+(work.owner===j?'那回我接了你的安排。':'当时我们商量了很久。')+work.result
 if(party&&/聚会|跳舞|拍照|聊天|上次|记得/.test(q))return party.date+'，我们一起'+party.kind+'。你说「'+party.choice+'」 '+party.response
 let a=rel(j),d=todayPage(),last=a.events.at(-1),gift=played('gift')
 if(/记得|礼物|那天|上次|合影|照片/.test(q)){
  a.follow=last||'你想去哪儿走走？'
  if(gift?.who===j)return '你送的'+gift.value+'我一直带着。那天彩纸掉了一地。'
  if(played('party')?.photo&&[0,2,3,5].includes(j))return '相册里那张合影我记得。相机差点从书上滑下来。'
  return last||'我们还没好好聊过。要从今天开始吗？'
 }
 if(/为什么|后来|然后|继续/.test(q)&&a.follow)return a.follow
 if(/你好|最近|今天|工作|还好吗|一起|吃饭|心情|聊聊/.test(q)){
  let pair=[
   ['我想听听你的看法。'+(played('future')?'你那晚说的「'+played('future').value+'」，现在还会这样选吗？':'下班以后一起走一段？'),'有些话坐在会议桌前反而不好说。'],
   ['桌牌还在'+seatName()+'那边。要是灯太亮，我把它往旁边挪。','第一批桌牌是我自己裁的，背面还有铅笔线。'],
   ['你有没有发现，走到天台的时候，大家说话都会慢一点？','楼下随时有人来找。在上面，一个问题可以想很久。'],
   ['我还在想那两条路。天晴时我会走近路，下雨就想有个屋檐。','问别人怎么选的时候，很容易忘了先问天气。'],
   ['想出去吃点什么吗？我今天看屏幕看得眼睛疼。','找个有窗户的地方吧。我们可以先把手机收起来。'],
   ['我想找个人吃饭。一个人去，那家的汤总剩下半锅。','要是今天没空，我把店名发给你。'],
   ['我画了一辆小车，试着只用一张纸把它讲明白。','你要是看不懂，我先改图。']
  ][j]
  if(!afterStory()&&d[6]?.[0]===j&&!/你好/.test(q))pair=[inviteLine(d),pair[0]]
  if(afterStory()&&leisure().post?.j===j)pair=[leisure().post.text,'在外出里就能回复我。']
  let side=leisure().notes['personal'+j]
  if(side)pair=[manner[j][side.pick+8],manner[j][side.pick+6]]
  if(j===0&&a.space)pair=['你说还需要些时间。我记得。想坐会儿吗？','不用现在回答。']
  if(j===6&&state.chapter===5)pair=['我回来以后，发现那张小车图还在。你当初选了「'+played('route').value+'」。','图可以重新画，边上的批注我想留下。']
  a.follow=pair[1];return playerName()+'，'+pair[0]
 }
}
function dayDone(key,value,note,who,extra={}){
 let d=todayPage()
 if(!d||key!==d[2]||played(key))return
 let h=hist(),m=state.days,c=state.chapter,date=stamp()
 m.book[key]={value,note,who,date,...extra}
 h.log.push([date,d[3],note]);h.results[key]=value
 let closeness={seat:1,future:1,rain:2,sentence:2,lp:1,postcard:1,mon:1,returnSam:1}
 if(extra.photo)for(let friend of d[6])if(friend!==who)remember(friend,date+' · 我们一起拍了合影。')

 if(who!=null){let a=rel(who);
  let shared=extra.meal||extra.photo||extra.packed||key==='gift'||key==='mon'&&value.includes('陪')
  a.them+=shared?2:closeness[key]||0
  if(shared){a.you++;a.help++}
  if(key==='returnSam'&&value.includes('时间'))a.space=true
  if(key==='lastmeal'||key==='farewell'||key==='future'||key==='sentence'||key==='rain'||key==='gift'){
   let inbox=h.answers[who]??=[]
   let replies={future:'到家了吗？下次走这条路，记得提醒我今天的问题。',sentence:'我把你接的那一句夹在书里了。',rain:'到家了。伞还在，别担心。',gift:'谢谢你的'+value+'，我会留着。',lastmeal:extra.meal?'下次别忘了提前约。':'记得带伞。',farewell:'再见，'+playerName()+'。谢谢你送我。'}
   inbox.push([value,replies[key]])
  }
  if(key==='letter'&&value.includes('吃饭'))h.answers[3].push(['有空吃饭。','（未读）'])
 a.follow='';remember(who,date+' · '+note);a.talk.push(['@me',value],[shortName(who),note])}
 if(key==='boot')state.flags.power=true
 if(key==='empty')h.results.empty=true
 if(key==='badge'){state.favorite=21;h.results.keepsake='写着'+playerName()+'的初代工牌';life().letter=value}
 if(c===5&&h.pos>=1&&h.pos<=5){let i=h.pos-1;h.calls.push([i,value]);h.events['reply'+i]=value}
 if(!['boot','album','badge'].includes(key)){
  let l=leisure()
  l.story=false
  if(['lastmeal','farewell'].includes(key)){l.party=[];l.out=null;l.post=null}
  stepLife(note);foley('paper')
  if(!l.declined&&!l.post&&!l.party.length)spontaneous()
  dialog(stamp()+' · 仍是今天',safe(note)+'<br><br>'+(sideNow()?'<b>✦ '+sideNow()[0]+'</b>　'+shortName(sideNow()[2][0])+' 还没走。回办公室逛逛，说不定会碰上。<br>':'')+'下一段主线　'+tomorrow()[0]+' · '+tomorrow()[3]+'<br>按 Q 翻日记。结束今天才会推进日期。',[
    ...(sideNow()?[['去看看 · '+sideNow()[0],()=>extraNight()]]:[]),
    ...(l.out!=null?[['继续逛'+venueNames[l.out],walkAround]]:[]),['回办公室',returnInside],['外出或约人',()=>outings()],['今天的日记',sunset]
  ],returnInside,'已记入日记')
  return
 }
 markNewDay();stepLife(note);turnPage(note)
}
function turnPage(note){
 let h=hist(),c=state.chapter
 h.pos++
 let change=h.pos>=days[c].length
 if(change){state.chapter++;h.pos=0}
 let next=todayPage(),actor=next[6]?.[0]
 if(['empty','album'].includes(next[2]))actor=null
 for(let x of crew)rel(x.j).follow=''
 if(actor!=null){let a=h.answers[actor]??=[];a.push([next[0]+' · '+playerName(),inviteLine(next)])}
 save();foley('message')
 let lead=next[0]+'　'+(change?chapterNames[state.chapter]:next[4])
 sendHeadline()
 let intro=teamCard(next[2]),w=pendingBrief()
 if(intro)for(let [j,name,line] of teamIntro[next[2]])messagesFor(j).push([stamp()+' · '+name,line])
 save()
 dialog(lead,intro+(hotline[netDay()]?'<b>手机 · '+shortName(hotline[netDay()][0])+'</b>　'+hotline[netDay()][2]+'<br><br>':'')+(w?'<b>主线 · '+w[2]+'</b><br>'+w[3]+'<br><br>':'')+'<small>'+safe(note)+'</small><br><br>'+(actor!=null?'<b>'+shortName(actor)+'　·　'+playerName()+'</b><br>':'')+(actor!=null?inviteLine(next):next[5]),[[w?'前往 · '+w[2]:actor!=null?'去赴约':'前往 · '+next[3],historyGo],['先自由探索',play]],play,'私人日记 · '+playerName())
}
function echoAt(i){
 let list=state.days.recalled
 let scenes=[
 [[28,22,20,29],'seat','桌牌下面还有 Greg 裁纸留下的铅笔印。'+playerName()+'，'+seatName()+'。'],
 [[70,76,71,54],'lastmeal',played('lastmeal')?.meal?'有人把另一双筷子摆到了我对面。':'门口的风铃响了。那天我们只在门边停了一会儿。'],
 [[37,41,45],'route','白板角落有两道细线。Andrej 当时等着我伸手指给他看。'],
 [[32],'pack','纸箱挪走了。地毯上有一圈颜色更深的方框。'],
 [[55,60],'party',played('party')?.photo?'快门响的时候，大家同时看向正在往回跑的我。':'那晚没按快门。有人把歪掉的彩灯又挂了一遍。']]
 .find(a=>a[0].includes(i))
 if(!scenes)return false
 let [,id,text]=scenes
 if(!list.includes(id)){list.push(id);save()}
 sequence([[null,text],[-1,played(id)?.note||'雨滴敲在窗上。']],play)
 let memory=days.flat().find(d=>d[2]===id)
 if(memory){
  let at=played(id)
  mountStage({place:memory[4],key:id,cast:memory[6],seat:at.seat,food:at.food,memory:true})
  layer.querySelector('.dateline').textContent='回忆　/　'+memory[0]+'　'+memory[4]
 }
 return true
}
function dayUse(o){
 let d=todayPage(),key=d[2],i=o.i
 if(afterStory()&&i===154){sunset();return true}
 if(ruins()&&i!==d[1]&&i!==154){
  if(i===87){mobile('photos');return true}
  if(echoAt(i))return true
 }
 if(i===21&&key!=='badge'&&played('seat')){showBadge(false);return true}
 if(pendingBrief()){
  if(i===workSite[key]){handleBrief(d);return true}
  if(i===d[1]){dialog('先处理 · '+briefs[key][2],briefs[key][3],[['前往'+label(workSite[key]),historyGo],['稍后再去',play]]);return true}
 }
 if(afterStory()||i!==d[1]||key==='boot')return false
 if(key==='wake'){dialog('南门','玻璃上映着工牌上的名字。雨声里夹进了一串敲键盘的声音。',[['推开门',()=>scene('wake','')],['再看看',play]]);return true}
 if(key==='badge'){showBadge(true);return true}
 let v=venues.indexOf(d[4])
 if(v>=0)leaveOffice(v,d[6],true)
 else runDay(d)
 return true
}
function showBadge(end){
 block('第一张工牌',()=>'<div class="plastic"><small>OPENAI　 /　 2015</small><canvas id="passPic" width="44" height="42"></canvas><b>'+safe(playerName())+'</b><small>'+seatName()+' · 初代员工证</small></div><p>'+(end?'翻到背面，你认出了自己的笔迹。给醒来后的自己添一句话。':'塑封边缘有个小缺口，和第一天一样。')+'</p>'+(end?['记得出来吃饭','有空再一起走走','明天见'].map(v=>btn(v,()=>dayDone('badge',v,'我带走了写着「'+playerName()+'」的工牌。背面写着「'+v+'」。'))).join(''):''))
 let old=g;g=$('passPic').getContext('2d');person(22,41);g=old
}

function inviteLine(d){
 return ({
 seat:'我是 Greg，工牌做好了。我抱着一叠纸箱，进门就能看见我。',
 future:'我今晚走路回去。要一起走到街角吗？',
 route:'画了两条小车路线，想找个没听过讲解的人。你愿意看看吗？',
 supper:'小街上有家开到半夜的店。我订了四个位置，算你一个？',
 rain:'下雨了。我手上全是纸，你出门时能顺便带把伞吗？',
 party:'有人带了相机。你来吗？这次得让摄影师也拍进去。',
 gift:'彩纸还在桌上，我没扔。要来把昨天那只鸟折完吗？',
 sentence:'在天台等你。我有句话只写了一半，想听听你的结尾。',
 lp:'今天那份组织公告你看了吗？我上楼透口气，一起来？',
 toast:'微软投资的消息出来了。还有件急事，蛋糕到了，没刀。',
 seatmate:'那家店换菜单了。我订了老位子，来试试吗？',
 postcard:'有封明信片像是寄给咱们俩的。过来念给你听。',
 pack:'要跟你说件事。我准备离开了。你有空来一下吗？',
 lastmeal:'今天是最后一天。给你留了个位置。没空的话，过来打个招呼也好。',
 letter:'看见 Dario 新团队的消息了吗？天台上有空椅子。',
 preview:'ChatGPT 刚刚发布。你能来我旁边坐会儿吗？我想给你看两条留言。',
 launch:'记得咱俩第一次下班走的那条街吗？有件事想问你。大家都在。',
 after:'早饭一起吃？书我带了，手机今天就不看了。',
 marchLight:'GPT-4 的介绍发出来了。上楼看看吧，还有个老朋友。',
 fri:'刚看到公告。你在吗？想听听熟悉的声音。',
 sat:'我已经刷了十几遍网页。能不能陪我到街上走走？',
 sun:'换班的人还没到。你能来窗边一下吗？',
 mon:'我在天台。要是方便，过来坐一会儿吧。',
 tue:'车站还有两个座位。刚刚有了新消息。',
 returnSam:'正式公告发了。下班一起走走？还是以前那条路。',
 revisit:'想在走之前再看看这栋楼。地方你挑，我跟着你。',
 farewell:'钥匙已经交了。我还欠你一句当面说的再见。'
 })[d[2]]||d[5]
}
