function runDay(d,handled=false){
 let [date,id,k,title,place,invite,cast]=d,m=played,p=playerName(),j=cast[0],gift=m('gift')
 let stage={place,cast,key:k}
 if(landing(k,stage,()=>runDay(d,handled)))return
 if(reel70(k,()=>runDay(d,handled)))return
 let replay=state.days.threads??={}
 let extra=longMemory(k)
 if(extra.length&&!replay[k]){
  let castMore=[...new Set([...cast,...extra.map(x=>x[0]).filter(n=>n!=null&&n>=0)])]
  sequence(extra,()=>{replay[k]=true;save();runDay(d,handled)},[],play)
  mountStage({...stage,cast:castMore});return
 }
 let work=state.days.desk?.[k]
 if(work&&!work.spoken){
  let speaker=k==='empty'?2:j
  sequence([[speaker,handoverLines[k][work.i]]],()=>{work.spoken=true;save();runDay(d,handled)},[],play)
  mountStage(stage);return
 }
 if(!handled&&details62[k]&&!['fri','sat','sun','mon','tue'].includes(k))return closeup(k,stage,()=>runDay(d,true))
 const finish=(v,n,who=j,more)=>{
  let detail=leisure().notes['detail-'+dayCode()+'-'+k]
  afterWork(k,()=>dayDone(k,v,n+(detail?'　'+detail.result:''),who,{...more,detail}))
 }
 function say(lines,done,choices=[]){
  if(['lastmeal','farewell','returnSam'].includes(k)&&choices.length&&sharedLine(j))lines.splice(lines.length-1,0,sharedLine(j))
  sequence(lines,done||play,choices,play)
  mountStage(stage)
 }
 function choose(lines,items){
  say(lines,null,items.map(([v,n,reply,who=j])=>[v,typeof n==='function'?n:()=>say([[-1,v],[who??null,reply]],()=>finish(v,n,who))]))
 }
 const meal=(line,reply)=>tableScene(stage,(seat,food)=>{
  let detail=seat+' · '+food
  say([[j,line],[-1,'我点了'+food+'。'+(seat==='靠窗坐'?'玻璃上起雾了。':'坐这儿正好能看见厨房。')],[j,reply]],()=>finish(detail,title+'。我选了'+seat+'，点了'+food+'。',j,{meal:true,seat,food}))
 })
 const walk=(lines,done)=>streetScene(stage,lines,done)
 const photo=(aside)=>cameraParty(stage,shot=>{
  say([[null,shot?'白光闪过，照片慢慢显了出来。':'相机放回了架子。大家挪开桌子，围成一个小圈。'],[j,shot?aside:'那就把今晚留在这间屋子里。']],()=>finish(shot?'合影':'没有拍照',shot?aside:'那天我们收起相机，聊到灯暗下来。',j,{photo:shot}))
 })
 switch(k){
 case 'seat':
  choose([[1,p+'？你好，我是 Greg。先别把外套放那儿，椅子少了一颗螺丝。'],[null,'2015 年 12 月 11 日，OpenAI 对外宣布成立。你是这一年入职的一名虚构员工。'],[1,'我领你认一圈。那边抱着一摞线的是 John。Sam，过来搭把手？'],[0,'你好。我只问一个问题。要是明天突然多来十个人，这屋里最先不够的是什么？'],[-1,'螺丝。'],[1,'好，已经能独立判断了。桌牌我写好了。想坐哪里？']],
   ['靠窗','靠过道'].map(v=>[v,()=>{stage.seat=v;say([[1,'「'+p+'」。看看有没有写错？我照着工牌抄了两遍。'],[-1,v==='靠窗'?'没错。从这里能看见回家的车站。':'没错。这样有人进来，我能第一个看见。'],[0,'快下班了。街角那家店还亮着灯，一起走？']],()=>finish(v,'Greg 把写着我名字的桌牌安在'+v+'的位置。'))}]))
  break
 case 'future':
  walk(['第一天记住几个人的名字了？','我刚才把 John 叫成了 Greg。好在他们都没听清。','我们说要让很多人用上它。你会先拿它来干什么？'],()=>choose([[0,'先想一个具体的人。比如你回家以后，第一个想打电话告诉谁？']],[
   ['帮我爸写一封信','我跟 Sam 说，父亲对着空白信纸常常一坐就是一下午。','等真有那么一天，记得问他愿不愿意把信读给我们听。'],
   ['让妹妹能问个不停','妹妹上课不敢举手，我想让她在家问到听懂为止。','那就得让它学会说不知道。小孩子很信大人的话。'],
   ['我还没想好','我告诉 Sam，我得先听听身边的人到底想用它做什么。','好。等你遇见一个好例子，咱们再来这里聊。']]))
  break
 case 'route':
  say([[6,'我把 Gym 测试环境里那个点换成了小车。你来当第一位观众。'],[5,'它俩都到终点了。你愿意坐哪辆？']],()=>routeScene(stage,v=>say([[6,v==='绕开水坑'?'你在意的是别溅湿鞋。我画图时一直盯着秒表，没想到这个。':'你赶时间啊。那我在图边上把两辆车的时间都写上。'],[5,'别走，我请你们吃饭。让我试试不用看图，能不能给你讲清楚。']],()=>finish(v,'我选了「'+v+'」。Andrej 在路边添了一个等车的人。'))))
  break
 case 'supper':
  meal('先说好，今晚谁先掏出电脑，谁洗碗。','我以前会把路画得越短越好。可今天多绕一条街，才找到这家店。下次也来吧。');break
 case 'rain':
  walk(['你选的那条路，我听 John 说了。','当时我选的「'+m('route').value+'」。今天下雨，说不定会变。','等一下。你往里站。我一个研究偏好的人，刚才一直没问你想走哪边。'],()=>choose([[3,'伞往你那边挪一点。你半边肩膀都湿了。']],[
   ['陪他走到车站','我和 Dario 共用一把伞，一直走到末班车来。','那我下次带两把。万一又有人落单呢？'],
   ['把伞借给他','我把伞留给 Dario，自己在店里等雨停。','明早我挂在你椅背上。谢谢你。']]))
  break
 case 'party':
  say([[3,m('rain').value==='把伞借给他'?'那把伞我还了。你看，挂在你的椅背上。':'今天我带了两把伞。结果一整天都没下雨。'],[2,'把快门调到倒计时。去年翻照片的时候，我发现有个人只剩半只手。'],[5,p+'，这次给你留中间。']],()=>photo('Ilya 把书往下抽了一本。第一次，我们都进了画面。'));break
 case 'gift':
  say([[3,'昨天收拾桌子时，找到你落下的彩纸。'],[2,'你折的那只鸟还能站住吗？我试了三次，都倒向左边。']],()=>parcelScene(stage,(who,v)=>{
   if(who==null)return finish('没送','我留下一张没有折过的彩纸。',null)
   say([[-1,'这个'+v+'送给你。'],[who,who===2?'谢谢。我把它夹在最常翻的那本书里，这样就不会压坏。':'我收下了。下次坐车看到它，就会想起那场雨。']],()=>finish(v,'我把'+v+'亲手交给了 '+shortName(who)+'。',who))
  }));break
 case 'sentence':
  choose([[2,'我今天讲了三个小时机器会怎么接一句话。现在我有点好奇你会怎么接。'],[2,'「散会后，最后一个人走到门边……」'],[-1,'就这么多？'],[2,'嗯。没有标准答案。']],[
  ['把灯留下','Ilya 记下我那句「把灯留下」。','你觉得还有人会回来。我原来写的是关灯。'],
  ['回头看了一眼','我给那句话接上「回头看了一眼」。','这下我想知道，他在看谁了。']]);break
 case 'lp':
  choose([[null,'2019 年 3 月 11 日，OpenAI 公布由非营利组织控制、回报有上限的 OpenAI LP。'],[0,'你把手机放下以后就没再说话。是有哪里让你不放心吗？'],[-1,'开始时屋里就几张桌子。有问题，转个身就能问。'],[0,'现在呢？']],[
  ['担心以后没人听见','我跟 Sam 说，人多了，有些问题很容易没人接。','那你也可以来敲我的门。就像今天这样。'],
  ['想多留几把椅子','我说想给新来的人也留个能问问题的地方。','把你旁边那张空桌子收拾出来吧。你愿意带第一个新人吗？']]);break
 case 'toast':
  choose([[null,'2019 年 7 月 22 日，微软宣布投资十亿美元，双方将合作建设超级计算基础设施。'],[1,'十亿美元。谁能想到今天最缺的东西是一把蛋糕刀。'],[4,'我去找过了，抽屉里只有线缆和半卷胶带。'],[1,p+'，这块带字的归谁？']],[
  ['留给晚班的人','Greg 和我给晚班留了一块写着「一起」的蛋糕。','我去找个盒子。上回那块放进冰箱就串了洋葱味。'],
  ['跟 Mira 分着吃','我和 Mira 一人一半，吃掉了歪歪扭扭的糖霜字。','给我留个角就好。奶油快滴到你手上了。',4]]);break
 case 'seatmate':
  meal('你上次点的是'+m('supper').food+'吧？我现在连菜单都得凑近了才能看清。','下回咱们还坐这儿。就算来晚了，也给对方占一把椅子。');break
 case 'postcard':
  choose([[3,'我给模型看了几封明信片，想看看它会接什么。最近那篇 GPT-3 论文里有类似的少样本例子。'],[3,'它写的地址是我们常去的餐馆，门牌号却根本不存在。'],[-1,'你真把它印出来了？'],[3,'背面还空着，写点真的吧。']],[
  ['写下店名和座位','明信片背后写着「小街尽头，'+m('seatmate').seat+'」。','这下就算门牌错了，我也找得到。'],
  ['画一把小伞','我们在明信片上画了一把歪歪扭扭的伞。','看这伞的角度，又得有一个人湿半边。']]);break
 case 'pack':
  choose([[3,'我要离开了。这几天在收东西，一个抽屉翻了快一小时。'],[-1,'那张明信片也在里面吗？'],[3,m('postcard').note+' 你要不要过来看看？']],[
   ['帮忙收拾',()=>parcelScene(stage,(_,v)=>say([[3,'你把'+v+'放最上面吧。到那边我想先拿出来。'],[-1,'知道了。我不封箱，你明天还可以检查一遍。']],()=>finish(v,'我和 Dario 把'+v+'放在纸箱最上层。',3,{packed:true})),true)],
   ['给他一点独处的时间','我在门边放下热茶，把收拾的时间留给 Dario。','谢谢。明天中午有空吗？想再去一次那家店。']]);break
 case 'lastmeal':{
  let part=gift.who===3?'你送的'+gift.value+'我没装箱，就在大衣口袋里。':m('pack').packed?'你放在最上面的'+m('pack').value+'，一开箱我就能看到。':'昨天那杯茶，等我收完东西还温着。'
  choose([[3,'店里问我要不要续那张十次的午餐卡。我说，先算一下。站在柜台前算了好久。'],[3,part],[-1,'以后午饭，怕是得提前约了。'],[3,'那就约。今天还来得及坐一会儿吗？']],[
   ['一起吃最后一顿午饭',()=>meal('我还给你占了'+m('seatmate').seat+'的位置。','以后来这条街，给我发条消息。要是正好在附近，我就来。再见，'+p+'。')],
   ['在门边说再见','我们在门边握了手。Dario 走了几步，又转身朝我挥了一次手。','好。谢谢你那天和我分一把伞。再见，'+p+'。']]);break}
 case 'empty':
  say([[null,'12 月 29 日的组织公告提到 Dario 将离开，与同事筹备新项目。'],[-1,m('lastmeal').meal?'我端着饭盒过来的时候，还是多拿了一双筷子。':'风铃响的那一刻，我差点追出去再说一遍再见。'],[2,'你要坐这儿一会儿吗？我去倒水。'],[null,'手机里的旧消息还在。Dario　「'+(m('lastmeal').meal?'下次别忘了提前约。':'记得带伞。')+'」']],()=>finish('空位','我把椅子推了回去。Dario 的旧消息还在手机里。'));break
 case 'letter':
  choose([[2,'看到名字了吗？Dario 和几位同事共同创办了 Anthropic，今天公布了 A 轮融资。'],[-1,'原来还可以这样听到老同事的消息。'],[2,'想给他写点什么吗？']],[
   ['写一句「有空吃饭」','我在旧聊天框里留下了一句问候。','就这一句，挺好。不用问他最近都忙些什么。'],
   ['留着旧对话','我没再打字，把手机放回口袋。','走吧。我们去楼下吃点东西。']]);break
 case 'preview':
  say([[-1,'屏幕上那句「'+leisure().notes['detail-'+dayCode()+'-'+k].result+'」让我想起了很久以前的事。'],[4,'研究预览已经开放了。你来看，有人让 ChatGPT 帮忙改写一封道歉信。'],[5,'还有人问一本书的出处。它给了个很像真的书名，我没查到。'],[4,'两条都值得看看。你想先读哪封？']],()=>feedbackScene(stage,v=>say([[4,v==='家信'?'他把最别扭的第一句写出来了，剩下的打算自己写。':'答得那么肯定，读者不一定会像 John 一样再查一遍。'],[-1,'我想起第一天下班时，Sam 问过我的问题。']],()=>finish(v,'我和 Mira 一起读了「'+v+'」那条模拟反馈。'))));break
 case 'launch':
  say([[0,'那天在街角，你说「'+m('future').value+'」。我今天忽然想起来了。'],[-1,{'帮我爸写一封信':'我给爸爸打了电话。他说开头可以让它帮忙，落款得自己写。','让妹妹能问个不停':'妹妹问了十几个问题。最后一道题，她反过来纠正了它。','我还没想好':'我今天读了第一批反馈。终于知道那时我想等的是什么了。'}[m('future').value]],[4,m('toast').who===4?'我又拿了两把叉子。这次蛋糕够分。':'冰箱里那一份我给晚班留好了。'],[0,'相机架好了吗？我站你旁边。']],()=>photo('Sam 在倒计时的最后一秒把蛋糕举过头顶。'));break
 case 'after':
  meal('看见这本书了吗？拿反了。为了让你知道我确实没在偷看手机。','翻到第八页了。已经有人死了，两个人结婚了，还是没人给我续咖啡。');break
 case 'marchLight':
  choose([[6,'我回来了。你们居然还留着小车那张图！当时你选了「'+m('route').value+'」，对吧？'],[4,'今天的 GPT-4 介绍里有图像和文字输入的例子。光看演示，很容易忘记有些功能还没向所有人开放。'],[4,'如果让你挑一张照片给它看，你想选哪张？']],[
   ['旧办公室的窗户','我向 Mira 描述了第一天那扇窗。','它看得见窗外的车站，可它不知道那是你回家的方向。'],
   ['一桌没吃完的早餐','我们想起那天的早餐。','它猜不到我把手机藏进了包里。']]);break
 case 'fri':case 'sat':case 'sun':case 'mon':case 'tue':{
  let n=hist().pos-1,r=newsDays[n]
  const exchanges=[
   ['消息一条接一条。我刚才好像问过你两遍，吃过晚饭没有？','给她留一份热饭','好。别放在屏幕旁，放到我一定看得见的椅子上。','陪她安静坐会儿','谢谢。我们先把手机扣过来。'],
   ['又刷新了。报道说有可能，可谁也不知道会不会成。','一起去买面包','去晚了只剩硬面包，也比盯着网页强。','把手机放进口袋','我也收起来。到下个路口之前，谁也不看。'],
   ['昨天说的事又变了。你走的时候，能留一盏灯吗？','留窗边的灯','从楼下就能看到。接班的人会知道有人在等。','在门口等下一班人','那我陪你一起等。'],
   ['今天很多人都看到了我的公开表态。你也有想问的吗？','先陪他坐一会儿','好。风有点大，坐到这边来吧。','说出自己的不安','谢谢你肯直说。我没办法替别人回答，但我会听。'],
   ['原则性协议。我读了三遍，才敢跟你念出来。','和他走到车站','看，车来了。今晚我想好好睡一觉。','先给等消息的人报平安','告诉他们先回家吧，正式公告还得等。']
  ][n]
  let [q,a,b,f,g]=exchanges
  let speak=()=>{
   let selected=leisure().notes['detail-'+dayCode()+'-'+k].level>50
   let sceneLine=[
    selected?'还有好多提示音。要不我们俩都找个安静的地方？':'我听得清了。刚才电话里头，只有你这边是安静的。',
    selected?'伞全偏到我这里了。你看看自己的肩膀。':'屋檐底下还能站一个人，往这边来。',
    selected?'灯这么亮，站在路口都能认出来。':'桌灯没关。那一点光，刚好照到窗边。',
    selected?'谢谢，杯子还是热的。':'把杯子留在中间吧，一会儿你也喝点。',
    selected?'幸好你看见了车灯，差点错过最后一班。':'我刚才看玻璃上的倒影，还以为车从反方向过来了。'
   ][n]
   return choose([[j,sceneLine],[j,n===1?'前面那家面包店还开着。':n===4?'到站了，今晚你还想做什么？':q],[-1,n===2?'昨天我们还在谈「'+m('sat').value+'」。一天竟然这么长。':[ '我刚刚回答的那两次，你一次都没听见。','你又在摸口袋了。','','你盯着杯子看了快十分钟。','我不敢把这条消息念得太肯定。'][n]]],[[a,'那天我选择了「'+a+'」。'+b,b],[f,'那天我选择了「'+f+'」。'+g,g]])}
  clipping(stage,r,()=>closeup(k,stage,speak));break}
 case 'returnSam':
  walk([m('sun')?.detail?.level>50?'从街口就看见那扇亮着的窗了。':'这条街还在。','这几天我一直想起三月那次，咱们在天台说的话。','你当时说「'+m('lp').value+'」。我记得。'],()=>choose([[null,'11 月 29 日，OpenAI 正式公布 Sam 回任 CEO 和新初始董事会。'],[1,'我去开门。你们慢慢走。'],[0,'这几天过得怎么样？']],[
   ['我还需要一点时间','我告诉 Sam，公告出来了，担心还没全过去。','我知道了。今天先走到这里。你想谈的时候，我会听。'],
   ['我想把大家约出来吃饭','我和 Sam 约好，下一顿饭谁都不带电脑。','交给我找桌子。你去问问 John 还记不记得那家店。']]));break
 case 'revisit':
  choose([[2,'我很快就要离开这里了。陪我走一段吗？不用走远。'],[-1,'你想再去看看哪里？'],[2,'你挑吧。我跟着你走。']],['天台','聚会'].map((v,i)=>[i?'回到合影的房间':'再上一次天台',()=>{
   stage.place=v
   let recall=i?(m('party').photo?'当时就把相机放在这里。你跑得那么快，最后还是拍糊了一只手。':'我们没有拍照。那晚倒下的彩灯，后来是谁扶起来的？'):'我还记得那句话。散会后，最后一个人走到门边，'+m('sentence').value+'。'
   say([[2,recall],[-1,'那时候没想到，这里也会有最后一次。']],()=>finish(v,recall))
  } ]));break
 case 'farewell':{
  let detail=gift.who===2?'你送的'+gift.value+'，还夹在书里。':m('revisit').value==='天台'?'你说「'+m('sentence').value+'」。今天我也想试试看。':'刚才我们去的那间屋子，我会记很久。'
  let end=v=>say([...(leisure().notes['detail-'+dayCode()+'-'+k].letter?[[-1,leisure().notes['detail-'+dayCode()+'-'+k].letter]]:[]),[2,'你写在卡片上的「'+leisure().notes['detail-'+dayCode()+'-'+k].value+'」，我想带走。'],[2,detail],[2,m('mon').value==='说出自己的不安'?'谢谢你在天台告诉我你也会害怕。':'谢谢你那天什么都没问，陪我坐了很久。'],[-1,'再见，Ilya。'],[2,'再见，'+p+'。以后看到一句话停在半截，记得替它想两个结尾。']],()=>finish(v,detail+' 我们在'+v+'道了别。'))
  choose([[null,'5 月 14 日，Ilya 宣布离开 OpenAI。'],[2,'钥匙交了，书也带齐了。只剩下跟你说再见。']],[['陪他走到街角',()=>walk(['街边的灯换过了。','我第一次来，是 Greg 带我认的路。','这次送到这里就好。'],()=>end('街角'))],['在门口挥手',()=>end('门口')]]);break}
 case 'album':
  say([[null,'6 月 19 日，Ilya Sutskever、Daniel Gross 和 Daniel Levy 公布 Safe Superintelligence（SSI）。'],[-1,'我把新闻夹在最后一页。再抬头，办公室已经空了。'],[null,'雨声从窗缝里钻进来。工位上的桌牌歪着，背面画了一张工牌。']],()=>lastAlbum(stage,()=>finish('纪念册','我合上纪念册，回到最初的旧楼。',null)));break
 }
}
