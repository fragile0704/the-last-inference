// Short exchanges have a specific speaker order. They can be overheard without initiating a quest.
function overhear(p,q,recent){
 let id=p.i-165,other=q.i-165
 if(id<0||id>6||other<0||other>6)return
 let pair=[id,other].sort().join('/'),z=subplot(),k=netDay()
 let stories={
  '0/1':state.chapter<2?[0,'你说今天能拼出几把椅子？','先告诉我你今天要请几个人来。','我刚才问得太具体了。换个问题，站着能开多久？']:[1,'你列的十件要事有十一件。','删掉最后一条。','最后一条是删掉前面九条。'],
  '0/2':inPast('returnSam')?[2,'……还是两下？','我以为你忘了。','我问的是要几块糖。']:[0,'你有没有读我给你发的那一长段？','读到「简单说」了。','那是开头啊。'],
  '0/4':[4,'你把聚餐时间填成了七分钟。','日历默认的。我改成一小时。','谢谢。现在是凌晨一点。'],
  '1/2':[1,'桌子往左歪，你为什么往右坐？','我在找平衡。','给我十五秒。我有扳手。'],
  '1/4':z.lp?[4,'还记得那张回程票吗？','记得。我现在只买单程。','你当时也只买了单程。两张。']:[4,'有只风扇在唱降 B。','我听了五分钟，什么都没听出来。','因为你刚把它拔了。'],
  '1/5':[5,'我抽查了十二根线，十一根上面写着 Greg。','最后一根是你的。','它写着「借给 John」。'],
  '2/3':inPast('pack')?[2,'热水在你左边。','我以为你今天不跟我说话。','我没有说话。我只是……小心，烫。']:[3,'你为什么把两个杯子都摆左边？','昨天你说你习惯用左手。','我说的是你。'],
  '2/5':[2,'你沉默这么久，说明你同意？','说明我刚咬了一口苹果。','好。我撤回这个推论。'],
  '3/5':z.seatmate?[5,'老板又问我几个人了。','今天别替明天订桌。','嗯。我只订今天。']:[5,'让我猜，你会挑靠窗那桌。','厨房那桌。','好，我把刚才那张预测撕了。'],
  '4/5':inPast('fri')?[4,'你回家的车还有吗？','还有一班。','上次问你的时候也只剩一班。']:[5,'你刚刚把书倒着拿了。','我在看玻璃里的你。','……你继续看书吧。'],
  '4/6':[6,'猜一猜今天我写了几行。','十行。','把删掉的也算上行不行？'],
  '5/6':z.route?[5,'我们这次还抄近路吗？','我把地图打印出来了。','嗯，还是那堵墙。']:[6,'我画了两个路口，你选一个。','两个都通向同一家餐馆。','对，这样我就不用猜你的偏好了。']
 }
 let echo=afterComments(pair)
 let quote=echo&&!recent.includes(echo[1])?echo:stories[pair]
 if(!quote||recent.includes(quote[1]))return
 return {flip:id!==quote[0],lines:quote.slice(1)}
}
function socialStories(){
 let z=subplot(),a=netState(),extra=[]
 function add(k,id,j,text,comments){extra.push({id,day:k,date:dayLabel(k),by:j,text,comments,serial:1})}
 function dayLabel(k){return days.flat().find(d=>d[2]===k)?.[0]||k}
 if(z.seat)add('seat','screw',1,z.seat.i?'今天第一次要给一颗螺丝报销。金额为零，系统不允许。':'更新。第七颗螺丝有家了。警告：咖啡里请勿添加标注「极硬」的糖。',[[0,'早上才发警告可能比较合适。']])
 if(z.route)add('route','station',6,z.route.i?'公共交通教程 01：在出租车里如何固定一只氦气球。':'地图提供了三种步行速度，没有一种考虑到墙。',[[11,'很高兴看到你们还在研究路线。']])
 if(z.party&&inPast('gift'))add('gift','ticket',2,z.party.i?'演出结束了。观众走了。钟还停在六点半。':'鸭子有没有权利怕水？',[[11,'我是不是错过了什么？'],[1,'他们连我都没叫。']])
 if(z.rain)add('rain','coin',2,'一枚硬币从门底下滚过去。请问它属于门的哪一边？',[[1,'楼下。地板有缝。']])
 if(z.lp)add('lp','train',1,'今天两个人三张票，回来了两个人。总体上还不错。',[[4,'四张。你落了一张在我书里。']])
 if(z.preview)add('preview','midnight',4,'睡得很早。',[[5,'是的。我可以作证，我们在同一家店睡的。'],[4,'John。']])
 if(z.marchLight)add('marchLight','fan',6,z.marchLight.i?'做了一个判断风扇是否是人类的小测验。人类赢了。':'今日收到的评语：「散热不错，感情不够。」',[[4,'好评。建议下一版试试静音。']])
 if(z.returnSam)add('returnSam','tea',0,'找到了。',[[11,'什么找到了？'],[10,'人家也可能只是在找一根充电线。']])
 let old=a.mine.find(p=>!p.parent&&netRank(p.day)<netRank('party'))
 if(old&&inPast('fri'))add('fri','dug',11,'有人翻出了 @you 当年写的「'+Array.from(old.text).slice(0,42).join('')+'」。真希望大家先看日期，再猜它是不是在说今天。',[[10,'我那年的菜单价也不算数了。']])
 return extra
}
