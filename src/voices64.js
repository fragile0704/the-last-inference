function tableVoices(a,b){
 let k=pageKey(),who=guestKey(a),work=state.days.desk||{}
 let story=partyTopic()
 if(['fri','sat','sun','mon','tue','pack','lastmeal','empty','letter','revisit','farewell','album'].includes(k)||awake())return story
 let axis=state.chapter
 if(axis===0&&[1,2].includes(who)||axis===1&&[3,6].includes(who)||axis===2&&[4,1].includes(who)||axis===4&&[4,5].includes(who))return story
 let theme=[
 ['我还在想你会把我们做的东西先给谁用。','说给家人听跟站在台上讲，可是两回事。你会怎么开头？','请他先给我出道题','让他挑一句最像套话的','我可以当那个一直问为什么的人。','那我先把开场白删掉。'],
 ['谁用纸胶带把音箱开关贴住了？','刚刚有人想找音量，一下把全屋的灯关了。','把开关画成小太阳','拿两种颜色区分','好，旁边再给音量画只耳朵。','明早谁要是拿错了，我请喝咖啡。'],
 ['有个问题一直想问。我们合影时，怎么老有人往最后一排站？','谁都想把中间让给别人，最后中间反倒空了。','这回让拍照的人站中间','大家围一圈，不分前后','三脚架交给我，你去叫人。','得站高点拍。等我把桌面收干净。'],
 ['刚才两个人尝了同一块蛋糕，一个说甜，一个说苦。','你不会又要给我们发打分表吧？','让他们再换一口','问问谁吃到了橙皮','这才发现他们尝的根本不是同一层。','原来都在找那一片。盘边还有半片呢。'],
 ['我刚把手机扣下，还是觉得桌子在振。','是低音，刚才我也摸了三次口袋。','把手机放一起，去跳支舞','给值班的留一部就够了','好，谁先回来拿，谁收杯子。','我听铃声。你们去玩，十分钟后换我。'],
 ['你发现没有？写着「失败」的那叠纸看的人最多。','大家都想知道到底是哪一步没走通，可写的人有点不好意思。','我先讲自己的那次','把名字翻到背面','那我接着讲。这样就没人一个人难堪了。','留个空位给人补充，明天再看。'],
 ['从这边看，窗户正好把人和夜景叠在一起。','你刚才一直拿手在比划，准备画下来吗？','把人画成倒影','只画还亮着的窗户','我来站一会儿，别把我画成路灯。','那盏是我们办公室。我认得那盆歪掉的绿萝。']
 ][who]
 if(!theme)return story
 if(who===0&&played('future'))theme[0]='你从前说想「'+played('future').value+'」。现在想法变了吗？'
 if(who===5&&work.route)theme[0]='从你选了「'+work.route.choice+'」那天起，我就开始收集没讲明白的例子。'
 theme[1]=guestName(a)+'，'+theme[1]
 return theme
}
function nightStrip(k){
 let nights=['fri','sat','sun','mon','tue']
 if(!nights.includes(k))return ''
 return '<div class="nightLine">'+nights.map((id,i)=>'<span class="'+(id===k?'now':state.days.desk?.[id]?'past':'')+'">11.'+(17+i)+'<br>'+['接线','核实','换班','公开信','更正'][i]+'</span>').join('')+'</div>'
}
function nightScene(k,html){
 let n=['fri','sat','sun','mon','tue'].indexOf(k)
 if(n<0)return
 let cv=document.createElement('canvas');cv.width=384;cv.height=52;cv.style.cssText='width:100%;max-height:105px;image-rendering:pixelated'
 html.before(cv)
 let old=g;g=cv.getContext('2d')
 R(0,0,384,52,'#141e2b')
 for(let i=0;i<41;i++){
  let h=4+(i*17+n*7)%26
  R(i*10,39-h,9,h,'#263645')
  for(let j=0;j<h-4;j+=5)R(i*10+3,37-h+j,3,2,(i+j+n)%4?'#506173':gold)
 }
 R(0,38,384,14,wood);R(0,38,384,2,'#b0835d')
 for(let x of [25,311]){
  slab(x,15,48,25,ink,dark,edge,3);R(x+3,17,42,19,'#295465')
  for(let i=0;i<5;i++)R(x+6,20+i*3,10+(n*17+i*7)%24,1,i===n?gold:mint)
  glow(x+21,24,29,'#8bdbff33')
 }
 for(let i=0;i<=n;i++){
  let x=107+i*36
  slab(x,24,26,20,paperC,dark,'#fff3cf',4)
  for(let j=0;j<4;j++)R(x+4,28+j*3,10+(i+j)%7,1,wood)
  R(x+15,21,6,4,i===n?'#bc493b':'#347265')
 }
 g=old
}
