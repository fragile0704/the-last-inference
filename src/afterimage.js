// Photos are referenced by id. Do not copy data URLs into the chat log or the reel.
const albumYear70=d=>Number(String(d).match(/20\d\d/)?.[0]||0)
function negatives70(){
 let list=[...Object.values(roll69().kept),...hist().photos.slice().reverse()]
 return list.filter(p=>p?.[2]&&albumYear70(p[0])).sort((a,b)=>albumYear70(a[0])-albumYear70(b[0])||Number(printInfo(a).id.slice(1))-Number(printInfo(b).id.slice(1)))
}
function oldPrint70(k){
 let j=k==='farewell'?2:k==='lastmeal'?3:-1,year=albumYear70(stamp())
 let a=negatives70().filter(p=>(albumYear70(p[0])<year||j>=0&&printInfo(p).day&&netRank(printInfo(p).day)<netRank(netDay()))&&(!printInfo(p).day||inPast(printInfo(p).day)))
 let used=Object.values(roll69().found||{})
 if(j>=0)return a.find(p=>!used.includes(printInfo(p).id)&&printInfo(p).people.includes(j))||a.find(p=>printInfo(p).people.includes(j))||a.find(p=>printInfo(p).day===['','', 'sentence','rain'][j])
 return a.find(p=>year-albumYear70(p[0])>=2&&!used.includes(printInfo(p).id))
}
function resurface70(k){
 let r=roll69(),seen=r.found??={}
 if(seen[k])return findPrint(seen[k])
 let p=oldPrint70(k)
 if(!p)return
 let m=printInfo(p),cast=company().map(c=>c.j),leaving=k==='farewell'?2:k==='lastmeal'?3:-1
 let speaker=[...m.people,5,1,...cast].find(j=>cast.includes(j)&&j!==leaving)??cast[0]
 if(speaker==null)return
 let b=leaving>=0&&present(leaving)?leaving:cast.find(j=>j!==speaker)
 let years=albumYear70(stamp())-albumYear70(p[0])
 let [first,answer]=k==='lastmeal'?['Dario，你要找的原图。别裁右边，你说过要洗一张大的。','收到。我刚想说，明早放我桌上就行。……还是发我邮箱吧。']:
 k==='farewell'?['Ilya，找到一张。你还要我把日期打在背面吗？',played('sentence')?.value==='把灯留下'?'要。下面空一行，我想写「把灯留下」。':'嗯。还想把那天在镜头后面的人也写上去。']:
 k==='album'?['手机问我要不要清掉相似照片。它管这些叫相似。','先别删。我想一张一张看。']:
 k==='launch'?['搜今天的合影，跳出来这张。差了整整 '+years+' 年。','把两张放一块儿看看。原来我们那时候还肯让别人按快门。']:
 k==='revisit'?['翻到这张，手一滑差点给当年的消息点了个赞。','点吧。我还留着那部手机。']:
 ['谁把这张的年份改了？怎么已经 '+years+' 年了。',m.self===false?'那天拿手机的人也在群里吧？下次换我。':'我还记得拍完那一秒。大家都围过去，要看自己有没有闭眼。']
 seen[k]=m.id
 let row=roomPost(speaker,first,{frame:m.id,old70:k})
 if(b!=null&&b!==speaker)roomPost(b,answer,{reply:row.id})
 save();return p
}
function oldClock70(a,day){
 if(a.oldDay!==day){a.oldDay=day;a.oldAt=a.time+10}
 if(a.time<a.oldAt||!['toast','lastmeal','launch','revisit','farewell','album'].includes(day))return
 a.oldAt=a.time+86400;resurface70(day)
}
function recollection70(m){
 let event=m.day&&encountersLog()[m.day],poses=Object.values(m.poses||{})
 if(event&&event.kind===m.kind){
  let byAct={
   peace:['那行字后来改成什么，我忘了。还记得我说「一个一个来」，两个人又同时开了口。','I forgot the line we fought over. They both started again at once.'],
   carry:['箱底往下一沉。我伸手托住，里面有本书滑了一下。','The bottom gave way. I caught it. A book shifted inside.'],
   care:['那天我陪他坐了一会儿。手机一直亮，我们都没去碰。','We sat there and let the phone light up.'],
   pass:['我从旁边走了过去。那会儿真以为下午还能碰见。','I walked past. I thought we’d meet again that afternoon.'],
   pose:['数到二，我才挤进去。那天大家硬是给我让出了一个位置。','They made room for me just before the shutter clicked.'],
   snap:['那次我掌镜。后来有人问，怎么少了一个。','I took this one. Someone asked who was missing.']
  }
  if(byAct[event.act])return byAct[event.act]
 }
 if(poses.includes('avoid'))return ['边上留了一道空。我举着手机，没再叫他们靠近一点。','I saw the gap. I didn’t ask them to move closer.']
 if(poses.includes('walk'))return ['人还没站好，我就按了。倒是这张，最像他们平时的样子。','I pressed too soon. This is how I remember them.']
 if(poses.includes('stay')||poses.includes('quiet'))return ['拍完没有人说再来一张。我们在原地多站了一会儿。','Nobody asked for another. We stayed a little longer.']
 if(poses.includes('lean'))return ['肩膀挨着肩膀。明明两边都还有地方。','Shoulder to shoulder, with room to spare.']
 if(m.kind==='rift')return ['那天门外都听得见。现在盯着这张，反而想不起是谁先开的口。','You could hear them down the hall. Who spoke first?']
 if(m.day==='party'||m.kind==='party')return ['好像还能听见倒数。三，二……有人忍不住先笑了。','Three, two… someone laughed too soon.']
 if(!m.people.length)return m.self?['那时候我还认不全工位。后来闭着眼也能走回去。','Eventually, I could find my way back with my eyes closed.']:['我竟然还拍过这里。那时候天天经过，没觉得有什么。','I used to pass this spot every day.']
 if(m.self===false||m.action==='snap')return ['他们看的是镜头。这么多年以后才发现，他们看着我。','All these years later, I see them looking at me.']
 return ['翻到这里，手指停了一下。差点按了「转发给所有人」。','My thumb stopped just short of “Send to all.”']
}
function strips70(){
 let a=negatives70()
 if(a.length<=5)return a
 let sel=[a[0],a.at(-1)]
 let marked=a.find(p=>printInfo(p).note);if(marked&&!sel.includes(marked))sel.push(marked)
 for(let j of [3,2]){let p=a.find(p=>printInfo(p).people.includes(j));if(p&&!sel.includes(p))sel.push(p)}
 for(let p of [...a.filter(p=>encountersLog()[printInfo(p).day]),...a])if(sel.length<5&&!sel.includes(p)&&!sel.some(q=>q[0]===p[0]))sel.push(p)
 return a.filter(p=>sel.includes(p))
}
function reel70(k,resume){
 if(!['lastmeal','farewell','album'].includes(k))return false
 let r=roll69(),done=r.played??={}
 if(done[k])return false
 let p=resurface70(k),cards=[],add=(date,pic,name,zh,en='',sound='paper')=>cards.push({date,pic,name,zh,en,sound})
 let rain=played('rain'),sentence=played('sentence'),gift=played('gift'),end=k==='album',me=playerName()
 let photo=q=>{let m=printInfo(q);add(q[0],q,m.people.map(shortName).join(' · ')||m.place,...recollection70(m),'key')}
 if(!end){
  let d=k==='lastmeal',name=d?'Dario':'Ilya'
  if(p){
   photo(p)
   let m=printInfo(p),years=Math.max(0,albumYear70(stamp())-albumYear70(p[0]))
   let c=cards.at(-1)
   c.name=name
   if(d){
    c.zh=(years?years+' 年前。':'才拍了没多久。')+'那会儿拍完就走，反正明天还能问你要原图。今天……你现在就发我一份吧。'
    c.en='I always thought I could ask tomorrow. Could I have it now?'
   }else{
    c.zh=m.people.includes(3)?'等一下，别划过去。Dario 也在。\n……看着看着，差点把今天要来干什么忘了。':'这张能停一会儿吗？我想试试，能不能按当时的顺序把名字念出来。'
    c.en=m.people.includes(3)?'Wait. Dario’s in this one too.':'Let me try to name everyone in order.'
   }
  }
  let shared=p&&printInfo(p).visits?.findLast(x=>x.j===(d?3:2)&&x.shared)
  if(shared)add(shared.date,p,name,'你那天念的是「'+shared.shared+'」。我没记错吧？','I still remember what you read to me.')
  if(d&&rain){
   let lent=rain.value==='把伞借给他'
   add(rain.date,p,name,lent?'你把伞塞给我，自己退回店里。隔着玻璃还在比划，叫我快走。':'一路上我们把那把伞推来推去。到车站一看，两个人外侧的袖子全湿了。',lent?'You waved me on from behind the glass.':'We kept passing the umbrella back and forth. Both our sleeves got wet.','wind')
   add(stamp(),null,me,lent?'今天又看了一眼椅背。明知道你早就把伞还了。':'今天到门口，我又往边上让了半步。外面根本没下雨。',lent?'I checked the back of my chair again today.':'I made room for you out of habit. It wasn’t even raining.')
  }else if(!d&&sentence){
   add(sentence.date,p,'Ilya','「散会后，最后一个人走到门边……」','“After the meeting, the last person walked to the door…”','wind')
   add(stamp(),null,me,'「'+sentence.value+'。」',sentence.value==='把灯留下'?'“And left the light on.”':'“And looked back.”')
   add(stamp(),null,'Ilya',sentence.value==='把灯留下'?'我先走。今天能不能……等我下了楼再关？':'那时候我问你，他在看谁。今天走到门口就知道了。',sentence.value==='把灯留下'?'Could you wait till I get downstairs?':'Today, at the door, I knew who he was looking at.','step')
  }
 }else{
  let used=new Set()
  for(let q of strips70()){
   let m=printInfo(q);photo(q)
   if(m.note&&!used.has('note')){used.add('note');add(m.written||q[0],q,me,'背面，是我自己的字。\n「'+m.note+'」','My handwriting, on the back.')}
   if(used.has(cards.at(-1).zh)){cards.pop();continue}
   used.add(cards.at(-1).zh)
   if(m.people.includes(3)&&!used.has(3)&&played('lastmeal')){
    used.add(3);add(played('lastmeal').date,q,me,played('lastmeal').meal?'那顿午饭，我点了'+(played('lastmeal').food||'吃的')+'。现在再走进店里，我得重新数一遍人数。':'我没进去吃那顿饭。握完手，Dario 又回头挥了一次。',played('lastmeal').meal?'I still count him when I ask for a table.':'He turned back and waved once more.','cup')
   }
  }
  if(!cards.length&&rain)add(rain.date,null,me,rain.note)
  if(!used.has(3)&&played('lastmeal'))add(played('lastmeal').date,null,me,played('lastmeal').note)
  if(gift?.who!=null&&gift.who>=0)add(gift.date,null,me,'那年送给 '+shortName(gift.who)+' 的'+gift.value+'，以前随手就能做。现在想再做一个，第一步就忘了。','I tried to make it again. I couldn’t remember the first fold.')
  let last=played('farewell')
  if(last)add(last.date,null,me,last.detail?.letter?'我在卡片上写的是「'+last.detail.letter+'」':'那天我送 Ilya 到了'+last.value+'。再走这条路，还是会在那里停一下。',last.detail?.letter?'I remember every word.':'I still stop there.','step')
  let gathering=hist().photos.find(p=>p[4]?.reunion72)
  if(gathering&&!cards.some(c=>c.pic===gathering))add(gathering[0],gathering,me,'John 在背后喊「原班人马」。这一次，门口没有人赶着走。','For once, nobody rushed for the door.','cup')
  cards.sort((a,b)=>albumYear70(a.date)-albumYear70(b.date))
  let second=hist().photos.find(p=>p[4]?.from72&&findPrint(p[4].from72)&&albumYear70(p[0])!==albumYear70(findPrint(p[4].from72)[0]))
  if(second){
   let firstTake=findPrint(second[4].from72)
   add(firstTake[0],firstTake,me,'这两张，我总是连着翻。','I always look at these two together.')
   add(second[0],second,me,'从这一张翻回去，只要一秒。走回去，花了 '+(albumYear70(second[0])-albumYear70(firstTake[0]))+' 年。','A second to turn the page. Years to get back there.','key')
  }
  let first=cards.find(c=>c.pic&&printInfo(c.pic).blank)?.pic||cards.find(c=>c.pic)?.pic
  if(first)add(stamp(),first,me,'我把日期挡住了一秒。\n差一点就信了，明早还会见。','For a second, I thought I’d see them in the morning.','wind')
 }
 if(!cards.length)return false
 reset();mode='panel';openPage='reel';let i=0,timer,finished=false
 function finish(){if(finished)return;finished=true;clearTimeout(timer);done[k]=true;save();resume()}
 function advance(){if(++i===cards.length)finish();else render()}
 function render(){
  clearTimeout(timer);let c=cards[i];actions=[]
  let title=end?'最后一卷':k==='lastmeal'?'午饭之前':'到门口为止'
  layer.innerHTML='<div class="reel70"><header>'+title+'　 /　'+(i+1)+'　·　'+cards.length+'</header><div class="negative70">'+(c.pic?'<figure><img alt="旧照" src="'+safe(c.pic[2])+'"><figcaption>'+safe(c.pic[0])+'　 /　'+safe(printInfo(c.pic).people.map(shortName).join(' · '))+'</figcaption></figure>':'<div class="door70"><i></i><b></b></div>')+'</div><section><small>'+safe(c.date+'　·　'+c.name)+'</small><div>'+safe(c.zh)+'</div><em lang="en">'+safe(c.en)+'</em></section><footer>'+btn(i===cards.length-1?'回到此刻':'下一张',advance,'active')+btn('略过回忆',finish)+'</footer></div>'
  foley(c.sound)
  let el=layer.firstChild
  if(end&&i===cards.length-1&&c.pic&&printInfo(c.pic).blank){
   let old=el.querySelector('img'),wrap=document.createElement('div')
   wrap.className='dissolve70';old.replaceWith(wrap);wrap.append(old)
   let empty=new Image();empty.src=printInfo(c.pic).blank;empty.alt='同一个机位，人已散去';wrap.append(empty)
  }
  el.classList.toggle('calm70',!!stillCamera())
  timer=setTimeout(()=>{if(el.isConnected&&!document.hidden)advance()},Math.max(6100,c.zh.length*245))
 }
 mainAction=advance;back=finish;render();return true
}
let contact70=[]
function loadCredits70(){
 contact70=state.days?strips70().map(p=>{let img=new Image();img.src=p[2];return {img,date:p[0]}}):[]
}
function project70(i){
 let f=contact70[i%contact70.length]
 if(!f?.img.naturalWidth)return false
 let h=Math.min(67,88*f.img.naturalHeight/f.img.naturalWidth),w=h*f.img.naturalWidth/f.img.naturalHeight
 g.drawImage(f.img,-w/2,-3-h/2,w,h);txt(0,40,f.date,dark,8);return true
}
