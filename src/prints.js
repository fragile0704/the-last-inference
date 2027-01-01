const roll69=()=>hist().prints??={next:0,kept:{}}
function printInfo(photo){
 if(!photo[4]){
  let label=photo[1],type=photo[3]||''
  let people=crew.filter(c=>label.split(/[ ·、]+/).includes(shortName(c.j))).map(c=>c.j)
  photo[4]={id:'f'+(++roll69().next),kind:type.includes('circle')||type==='party'?'party':type||people.length?'photo':'place',people,place:label,date:photo[0]}
 }
 return photo[4]
}
function findPrint(id){
 return hist().photos.find(p=>p[4]?.id===id)||roll69().kept[id]
}
function addSnap(cv,details){
 let h=hist()
 let photo=[stamp(),details.place,cv.toDataURL('image/webp',.89),null,{...details,id:'f'+(++roll69().next),date:stamp(),day:netDay()}]
 h.photos.unshift(photo)
 
 if(save())return photo
 h.photos.shift();return null
}
function lensContext(){
 let halfW=Math.min(vw/2,vh*8/9),halfH=Math.min(vh/2,vw*9/32)
 let visible=o=>Math.abs(o.x-cameraX)<halfW-4&&Math.abs(o.y-22-cameraY)<halfH-5
 let people=workers.filter(o=>o.k==='guest'&&isWorking(o)&&visible(o)).map(o=>o.j)
 let h=duet?.age>=0&&duet.pair.every(visible)?duet:null
 let nearItem=rooms[state.room].list.filter(o=>o.k!=='guest'&&visible(o)).sort((a,b)=>dist(state,a)-dist(state,b))[0]
 return {people:h?h.pair.map(o=>o.j):people,kind:h?.kind||'place',place:pair(names[state.room]),subject:nearItem&&label(nearItem.i),parted:h?.kind==='rift'&&h.age>6,action:h?.part?.option?.[1]}
}
function takeFrame(h,act){
 // Crop the same camera layers used by play. Behind the lens the photographer is out of frame.
 let cv=document.createElement('canvas');cv.width=480;cv.height=270
 let ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false
 let scale=480/Math.min(124,vw*.94,vh*1.6)
 for(let el of act==='pose'?[view,hero,front]:[view,front]){
  let r=el.getBoundingClientRect()
  let x=(r.left/innerWidth-.5)*vw+cameraX-h.mid.x,y=(r.top/innerHeight-.5)*vh+cameraY-h.mid.y+16
  ctx.drawImage(el,240+x*scale,135+y*scale,r.width*vw/innerWidth*scale,r.height*vh/innerHeight*scale)
 }
 return addSnap(cv,{people:h.pair.map(o=>o.j),kind:'photo',place:act==='pose'?'办公室 · 三人合影':'办公室 · 我掌镜',action:act})
}
function printTitle(p){
 let m=printInfo(p),people=m.people.map(shortName).join('、')
 return m.date+' · '+(m.action?m.place:m.kind!=='place'?(m.kind==='party'?'聚会合影':scene69(m.kind)[0]):m.place)+(people?' · '+people:'')
}
function picture(id){
 let p=findPrint(id)
 return p?'<img class="sharedShot" alt="'+safe(printTitle(p))+'" src="'+safe(p[2])+'">':''
}
function album69(p){
 let id=printInfo(p).id
 return '<figure>'+picture(id)+'<figcaption>'+safe(printTitle(p))+'</figcaption>'+
 (!ruins()?btn('发到群聊',()=>openRoom(()=>mobile('photos'),id)):'')+
 btn('发到 Twitter',()=>timelineUI('write',null,()=>mobile('photos'),0,id))+'</figure>'
}
function photoInput(form,id,update){
 let box=document.createElement('div');box.className='attach69'
 let select=document.createElement('select');select.setAttribute('aria-label','选择相册照片')
 select.add(new Option(hist().photos.length?'＋ 照片':'相册为空',''))
 for(let p of hist().photos)select.add(new Option(printTitle(p),printInfo(p).id))
 let preview=document.createElement('div');preview.className='preview69'
 box.append(select,preview);form.prepend(box)
 if(id)select.value=id
 function refresh(){
  preview.innerHTML=select.value?picture(select.value):''
  box.classList.toggle('hasShot',!!select.value)
  update?.()
 }
 select.onchange=refresh;refresh()
 return select
}
const comments69={
 rift:['你连那张被揉皱的纸都拍进去了。','我记得这几秒。我们谁都没听完对方的话。','这张就别往外转了。图上有两个人，评论里已经有六个版本。','那张纸上只有一个问号，别拿它当结果。'],
 box:['看左下角，胶带就剩那么一点。','我说怎么少了本书。箱子底下那块蓝的！','大家都在问箱里装了什么。答案是书，重得要命的书。','还有个杯子。我裹了三层报纸。'],
 photo:['等一下，放大看。我是不是又闭眼了？','你那叫眨眼。我才是全程闭着的那个。','终于有一张大家没盯着屏幕的照片了。','拍完第一件事，就是围着屏幕看这张。'],
 party:['我以为拍的是视频，站那儿挥了半天。','还有人刚跳完舞，鞋都没换回来。','那晚有人说只待五分钟。你们看这背景，灯都快关了。','我作证，最后是店员帮忙开的门。'],
 ring:['看见那只手没有？挂了又拿起来。','那天我到家以后，还觉得口袋在震。','只看照片真听不见当时几部电话一起响。','有一部后来一直没人接。'],
 chair:['那个位置空出来以后，我才看见地板上有划痕。','他以前总往后蹬那一下。','之前拍照总嫌这把椅子挡镜头。','现在反而第一眼就看见它。'],
 wave:['我还以为你早就走了。原来你看见我回头了。','我那个时候才敢抬手。','怎么照片里像是在打招呼呢。','我也愿意这么记。'],
 tea:['那杯没加糖。你拿对了吧？','拿对了。就是已经凉了。','这两杯在桌上凉了三次。','第四次我替你喝了。'],
 toast:['杯沿那一角，当时还好好的。','我知道谁碰掉的。我不说。','这张看着挺像在庆功。其实杯子里是水。','我的不是。我的空了。'],
 return:['你看，手终于碰上了。','差一点就打到我鼻子。','那天走进来的时候，我手都不知道往哪放。','后来就很自然地抬起来了。'],
 rush:['手里那摞纸，居然拿倒了。','谁让你边走边看的。','那晚跑得最快的是这叠纸。','从一楼传到了三楼。']
}
function readPrint(id,publicly){
 let m=printInfo(findPrint(id)),cast=company().map(c=>c.j)
 let witnesses=m.people.filter(j=>cast.includes(j))
 let j=witnesses[0]??cast[0]??11,b=witnesses[1]??cast.find(x=>x!==j)??(j===11?10:11)
 let past=m.day&&encountersLog()[m.day],rows=comments69[m.kind]
 let first=rows?.[publicly?2:0]||('这是'+m.place+'吧？'+(m.subject?'我先认出来的是'+m.subject+'。':'那扇窗的光我认得。'))
 let reply=rows?.[publicly?3:1]||'我记得那天。你举着手机在那儿找了好久角度。'
 let last=publicly?'原图留一份给我，别只剩网上这张。':'先别往上刷，我还想多看两眼。'
 if(m.action==='pose'){first=publicly?'中间这位跑进画面只用了两秒。':'你挤进来的时候差点踩到我的鞋。';reply=publicly?'两秒半。我按的倒计时。':'你还往中间挪了半步，别装了。'}
 if(m.action==='snap'){first=publicly?'拍照的人在镜头后面逗我们笑。':'你说互相看一眼，结果我俩都笑场了。';reply='下次换你站中间，我来拍。'}
 if(m.poses&&Object.keys(m.poses).length){
  let poses=Object.values(m.poses)
  if(poses.includes('avoid')){first='看这站位。我们俩中间还能塞张办公桌。';reply='我看见了。下回我先过来打招呼。'}
  else if(poses.includes('walk')){first='我还在跑啊！';reply='这张别删，下一秒就全站直了。'}
  else if(poses.includes('stay')||poses.includes('quiet')){first='那天谁都没喊茄子。';reply='我记得有人轻轻拍了我一下。'}
  else if(poses.includes('lean')){first='我说怎么肩膀上多了只手。';reply='那会儿以为站不下。两边明明还有这么多空。'}
  else if(!m.self){first='你又没进来。';reply='下回把手机架起来，按完就跑。'}
 }
 if(m.parted)first='都背过身了。其实我还在等对方先回头。'
 if(m.kind==='place'&&witnesses.length){first=publicly?'这张拍的是'+m.place+'。我当时连镜头都没发现。':'我在'+m.place+'站得那么靠边，你居然也拍进去了。';reply=m.subject?'我先认出了旁边的'+m.subject+'。':'还真是你。'}
 if(past?.kind===m.kind){
  if(past.act==='peace')last=publicly?'照片没拍到后半段。后来有人让我们把话说完了。':'后来你站到我们中间，才听清那行字。'
  if(past.act==='carry')last='还好你托了一把。要不这张照片里就全是散在地上的书了。'
  if(past.act==='pass')last=publicly?'这张只拍到了一小段，后来的事就别猜了。':'我还以为你没看见。原来你就在旁边。'
  if(past.act==='care')last='我记得你后来陪我坐了很久。那段就别发了。'
 }
 if(!witnesses.length&&m.people.length){
  first=m.people.map(shortName).join('、')+'。突然又看见那天的样子。'
  reply=m.kind==='box'?'那是最后一箱书吧？':'看看日期。已经这么久了。'
  last='我把这张存下来了。'
 }
 return {j,b,first,pair:[reply,last],base:'picture',topic:'photo',source:'album',angry:false}
}
function groupPrint(id,text,reply){
 let a=lounge(),v=readPrint(id,false)
 let row=roomPost(-1,text,{frame:id,reply})
 for(let [i,line] of [v.first,...v.pair].entries()){
  let j=i===1?v.b:v.j
  if(j<8)a.queue.push({day:netDay(),at:a.time+1.6+i*2.6,j,text:line,meta:{reply:row.id}})
 }
 if(!save()){a.log.pop();a.queue=a.queue.filter(q=>q.meta?.reply!==row.id);dialog('未能发送','本机存储空间不足。',[],play)}
}
