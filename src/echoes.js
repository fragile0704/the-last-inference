const hotline={
 seat:[1,'chair','别听 Sam 的。明天坐下之前先扶一下椅背。'],
 '2016.08':[1,'dgx','新闻照片里看不出机器有多重。猜猜刚才谁要帮忙抬？那个腰还没好的。'],
 route:[6,'go','你看了第四局吗？John 在纸上给我复盘。盐罐现在是白棋，暂时没法用。'],
 party:[2,'camera','我事先声明，那个人在倒计时开始时往反方向跑了。'],
 sentence:[2,'fare','公告里的名字少了一个。前台那块旧牌子上还没改。'],
 lp:[0,'org','看到评论区那句「两篇一起读」了吗？你有空的话，我想听你读完以后的第一反应。'],
 toast:[4,'azure','大家都在转公告。我在找那把刀。你有印象吗？'],
 empty:[2,'exit','我在搜索框里打他的名字，先跳出来的是新闻。昨天还是我们的对话。'],
 letter:[2,'a','这次是个新的公司名字。你想好回他什么了吗？'],
 '2022.07':[1,'hopper','黄仁勋讲新机器的时候，你猜我听到了什么？旁边有人掏出了卷尺。'],
 preview:[4,'chat','有个做汤的账号说想周三休息。我给它点了喜欢。'],
 marchLight:[6,'musk','你睡了吗？去看 Twitter。Musk 那条下面，有人把七年前的椅子也翻出来了。'],
 '2023.08':[6,'llama','打开电脑发现群里都在跑 Llama 2。打开手机发现鸟也没了。下午睡了多久？'],
 fri:[4,'board','别转那张截图。你看得到上面的日期吗？我这里被剪掉了。'],
 sat:[5,'quiet','你也刷到了？Sam 那句话我读了八次。我现在有九种解释。'],
 sun:[5,'updates','那位「知情人士」在找洗手间。我刚把路发给他。'],
 mon:[2,'letter','我写完又删了三次。今晚你能上来一下吗？不想打字了。'],
 tue:[5,'terms','你帮我念一遍。是「原则上」，对吧？'],
 returnSam:[1,'back','这次有正式公告了。贴在上次那条下面，别把旧的盖住。'],
 '2024.03':[4,'claude','Dario 的名字又出现在手机里。你还存着那家店的地址吗？'],
 farewell:[2,'leave','收到很多祝福。暂时回不过来。先给你回一条。'],
 album:[4,'ssi','三个人的名字。你看见了吧？']
}
function sendHeadline(){
 let item=hotline[netDay()]
 if(!item)return
 let [j,id,text]=item,a=netState()
 if((a.sent??={})[id])return
 a.sent[id]=true
 messagesFor(j).push([stamp()+' · 新消息',text])
}
function privateLink(j){
 let item=hotline[netDay()]
 if(!item||j!=null&&item[0]!==j)return ''
 let [who,id,text]=item
 return '<div class="signal"><b>'+shortName(who)+'　·　私信</b><p>'+text+'</p>'+btn('查看提到的动态 ↗',()=>timelineUI('post',id,()=>mobile(j==null?'home':'chat',who)))+(j==null?btn('私下回复',()=>mobile('chat',who)):'')+'</div>'
}
function pocketAnswer(j,v){
 let event=eventAnswer(j,v);if(event)return event
 let recent=pulseState().past.findLast(m=>m.j===j)
 if(recent&&/推文|上回|上次|还记得|那天|网上|那条/.test(v))return recent.reply+'　'+recent.note
 let key=netDay(),msg=hotline[key],note=Object.entries(subplot()).reverse().find(([k,m])=>sideStories[k][2].includes(j)&&[m.choice.slice(0,2),m.name.slice(-2),'那一晚','插曲'].some(s=>v.includes(s)))
 if(note)return '你当时选的是「'+note[1].choice+'」。我连那天的日期都记得，'+note[1].date+'。'
 if(!/推|消息|新闻|看了|看到|鸟|公告|照片|Twitter|截图|螺丝|评论|外面|转发|动态|公开|猜测|名单/i.test(v))return ''
 if(msg?.[0]===j){
  let a=netState(),id=msg[1]
  if(a.mine.some(p=>p.parent===id))return '我看到你的回复了。'+({board:'谢谢。等到接班的人来，我想出去走走。',quiet:'这算第十种解释。我们还是去问本人吧。',chair:'我刚才偷偷去晃了一下你的椅子。稳的。',letter:'你肯在这么吵的地方说一句自己的话，挺难的。'}[id]||'这件事我想当面跟你说。')
  if(a.shares[id])return '你也转了。我这边刚跳出你的名字。'+(key==='fri'?'还好你转的是原始公告。':'你觉得哪句话最值得留下？')
  return ({fri:'我不确定是谁做的图。至少这边的电话还通着，刚才那通就是我接的。',sat:'你也觉得像在暗示什么？我刚才把手机给店员看，他说那人可能只是挤电梯。',mon:'名单的事，你要问我就直接问。别在评论里等。',tue:'我现在连祝贺都只敢打个草稿。',seat:'第七颗真的和你没关系。是我拆开一支笔以后多出来的。',marchLight:'最奇怪的是有人把椅子当成隐喻。我亲眼看他拧过，真的松。',empty:'他不在公司通讯录里了。你试过直接发短信吗？',farewell:'今天消息一多，手机就发热。第一次觉得关掉它有点奢侈。'}[key]||msg[2])
 }
 if(j===0&&inPast('lp'))return '评论区说我写得像谜语。我刚删了一半，读起来更像了。'
 return ''
}
function deskEcho(k){
 let key=hotline[k]?.[1],a=netState(),shared=a.shares[key],spoken=a.mine.findLast(p=>p.parent===key)
 let fallout=pulseState().past.findLast(m=>m.topic==='leak')
 if(fallout&&['fri','sat','sun','mon','tue','returnSam'].includes(k))return fallout.i?'上回那张截图还在传。这次同事把姓名遮住了才交给你。':'上回你补过更正。同事把原始记录也送来，请你一起核对。'
 if(spoken)return '你在公开回复里写过「'+safe(spoken.text.slice(0,45))+'」。'+(k==='fri'?'前台已经有人把你的话当成内部通知，打来电话核实。':'同事把这句话圈了出来。')
 if(shared)return '你转过这则消息。现在有人来问，原文究竟确认了什么？'
 if(a.likes[key])return '你在路上点过喜欢。到了现场，再读一遍原文。'
 return ''
}
function longMemory(k){
 let z=subplot(),a=netState(),lines=[]
 if(k==='route'&&z.future)lines=[[0,z.future.i?'十点零一。看表。我一秒都没早来。':'给，两块咸黄油。我记得你的要求。'],[-1,'你还记得那条半夜的消息？'],[0,'我把它记在清单上了。']]
 if(k==='rain'&&z.route)lines=[[3,z.route.i?'我在车站看见一个人抱着气球，John 跟我说你也干过。':'我刚才搜附近景点。地图上那堵叫「风景特别好」的墙是怎么回事？']]
 if(k==='lastmeal'&&z.seatmate)lines=z.seatmate.i?[[3,'服务员刚才问，多的一双筷子还要不要。'],[-1,'你怎么说？'],[3,'我说留着吧。你们总会认识新朋友。']]:[[null,'Dario 把面包撕成三粒，摆了两只眼睛和一个鼻子。'],[-1,'鼻子歪了。'],[3,'这回你来摆吧。']]
 if(k==='launch'&&z.supper)lines=[[5,z.supper.i?'汤我端过来了。实验对象这次能不能先别消失？':'六年了，我还是觉得那天应该把碗倒过来试一次。'],[1,'你负责洗桌布我就同意。']]
 if(k==='marchLight'&&z.lp)lines=[[4,z.lp.i?'我又坐了那班车。进隧道还是少一拍。':'Greg 报差旅费的时候把我画的回程票也扫进去了。'],[6,'抱歉，我应该早点回来的。我错过了什么？']]
 if(k==='fri'&&z.preview)lines=[[4,z.preview.i?'面馆打电话问今晚还要不要那只大碗。':'你还记得那晚我们装不认识吗？我现在真想回那家店。'],[null,'她刚笑了一下，第二部电话也响了。']]
 if(k==='mon'&&z.sentence)lines=[[null,'门边响了两下。Ilya 往旁边挪开半个位置。'],[2,'我以为是……'],[null,'他看了你一眼，把凉掉的那杯茶拿到自己那边。']]
 if(k==='returnSam'&&z.sat)lines=[[5,z.sat.i?'我把你那天喝过的甜咖啡又点了一杯。这次给对人了。':'那杯当然没放到今天。我重新买了一杯。'],[0,'他还记得我喝哪种？']]
 if(k==='farewell'&&z.party)lines=z.party.i?[[null,'Ilya 在门口突然把两只胳膊摆成六点半。'],[-1,'先生，你迟到了。'],[2,'你还记得。'],[null,'这一次他没有接下半句。']]:[[2,'我一直想问你，那只鸭子后来怎么样了？'],[-1,'它已经不怕了。你还要什么？'],[null,'他抿住嘴，笑了一下，把伞留给了你。']]
 if(k==='album'&&z.seat)lines=[[null,z.seat.i?'工牌背后夹着一张褪色的小票。「五金配菜，零美元。」':'工牌套里落下一包糖。纸上写着两个字：「极硬」。'],[null,'一颗螺丝滚到桌沿。你伸手接住了。']]
 if(k==='sat'&&a.read.includes('quiet'))lines.push([5,'你看到他写「屋子」了？评论里有人把公司平面图都画出来了。'])
 if(k==='fri'&&a.mine.some(p=>p.parent==='board'))lines.push([4,'刚才有个来电的人，照着你的回复从头念了一遍。你不用替所有人答。'])
 return lines
}
function sideButton(){return sideNow()?btn('✦ '+sideNow()[0],()=>extraNight(),'active'):''}
function sideSummary(){
 return Object.values(subplot()).reverse().map(m=>'<section>'+m.date+' · '+m.name+'<br>'+safe(m.choice)+'<br>'+safe(m.response)+'</section>').join('')
}
