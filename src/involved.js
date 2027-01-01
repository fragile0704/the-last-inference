// Each action has a public recollection and a different, private one.
const moments69={
 rift:['话越说越重','再念一遍？你刚才当着我的面把那一行划了。',
 ['站到中间，请两人轮流说','peace','先别抢。那行字我来念，两位都听完。','好。刚才那张纸我再打一份。','谢谢你刚才站过来。我都忘了自己手里还攥着笔。'],
 ['陪左边的人缓一缓','care','先松手。纸都皱了。跟我喘口气。','刚有人把窗推开了。总算能透气了。','你没问谁对谁错。那两分钟，我其实特别需要。'],
 ['给他们留点空间','pass','你退开一步，两个人先后转过了身。','那一行先空着吧。明早再说。','我看见你了。刚刚那样子……是不是有点吓人？']],
 box:['最后一箱','当心，底下快开了。那本书别掉出来。',
 ['托住箱底，一起搬','carry','给我这边。数到三，一起抬。','箱子到门口了。最重的那一箱有人替我托住了。','你接过去那会儿，我才发现自己两只手都在抖。'],
 ['先陪他歇一会儿','care','箱子放下吧。不急着今天把这儿搬空。','桌边还留着两只杯子，晚点收。','谢谢你肯坐下来。别人一直在问我几点走。'],
 ['绕过纸箱','pass','你侧身让开。箱底擦过地板。','底下的胶带开了。谁捡到蓝皮书了？','你从旁边过去的时候我差点叫住你。后来想想，还是算了。']],
 photo:['快门还没响','先别拍！每回拿相机的人都不在照片里。',
 ['挤进中间，一起拍','pose','开倒计时。往里挤挤，我也要进来。','中间那位挤进来以后，大家总算都笑了。','给我留张原图吧。你跑进来那一下，我差点笑岔了。'],
 ['我来掌镜','snap','手机给我。别看镜头，互相看一下。','这回总算有人帮忙按快门了。','刚才应该换我给你拍一张的。你又没在里面。'],
 ['从镜头后绕开','pass','你弯腰从镜头后走了过去。','我们俩中间怎么还空着一块？','那块空位其实是给你留的。下次别躲。']],
 chair:['空下来的椅子','他以前总说轮子响。现在倒安静了。',
 ['一起把椅子推回去','help','慢点，别撞着桌腿。','椅子收好了。走道一下子宽了好多。','你跟我一起推的那一下，轮子又响了。我差点回头叫他。'],
 ['陪他站一会儿','care','先不收了。我在这儿陪你。','椅子还在原地，今天先别搬。','后来我在那儿站了很久。还好你没催我。'],
 ['轻轻走开','pass','你绕过空椅子，脚步放轻了。','有人知道这把椅子该放哪儿吗？','你走过去的时候也看了那儿一眼。原来不只我。']],
 ring:['第三次来电','又响了。能替我记一下这个号码吗？',
 ['接过下一通电话','help','给我吧。这次我接。','有人接走了下一通，我总算喝上水了。','你接过去前我已经想拔线了。真的。'],
 ['让她先喘口气','care','先把手放下来。电话等十秒没关系。','我离开前台两分钟，别再转过来了。','你刚才挡在我面前的那两分钟，够我把眼泪擦掉了。'],
 ['不打扰他们','pass','你往旁边让了让。听筒里又传出说话声。','前台还缺一个人，谁有空？','刚才想喊你。看你也忙，我就没开口。']],
 wave:['走到门口','就送到这儿吧。别跟出来了。',
 ['把手举高一点','wave','到了发条消息。你还记得敲几下吧？','有人一直举着手，我拐过弯还看得见。','你一直没放下手。我只好也一直挥，挺傻的。'],
 ['再陪他一会儿','care','等下。再站一会儿，好吗？','刚刚在门口多待了一会儿。','谢谢你叫住我。说完再见还能多待一会儿，真好。'],
 ['目送他离开','pass','你没有喊他的名字。那只手慢慢放了下去。','到门口了。大家回去吧。','我知道你在后面。我没敢回头。']]
}
function scene69(k){
 return moments69[k]||[({return:'又见面了',tea:'换班的热饮',rush:'传到一半的纸',toast:'临时碰杯'})[k]||'同事碰面',
 k==='rush'?'这叠刚印出来，还得有人送到隔壁。':k==='return'?'好久不见。你也过来啊。':'要不要过来一起歇两分钟？',
 k==='rush'?['接过材料','help','这份我送过去。','文件已经有人帮忙带过去了。','刚才多亏你搭手，我差点把正反面订反。']:['一起打个招呼','wave','这边！我也在。','刚才在走廊凑齐了三个人。','你一过来，我就想起第一天咱们挤在门口的样子。'],
 ['问他还好吗','care','今天怎么样？别急，我听着。','刚在走廊聊了两句，心情好多了。','刚才那一声「怎么样」，我差点没接住。'],
 ['先不打扰','pass','你从两人身边走过去。','散了。回座位了。','刚刚好像看见你了。下次一起坐坐？']]
}
const encountersLog=()=>state.days.witnessed??={}
function inReach69(radius=88){
 return duet&&duet.age>=0&&duet.mid.r===state.room&&!duet.outcome&&dist(state,duet.mid)<radius
}
function settle69(h,option,walked=false){
 let day=netDay(),logs=encountersLog()
 if(logs[day])return logs[day]
 let [choice,act,line,group,dm]=option,[j,b]=h.pair.map(o=>o.j),key=pairOf(j,b)
 let record=logs[day]={day,date:stamp(),kind:h.kind,choice,act,j,b,dm,group,walked}
 let book=threadBook(),quiet=act==='pass'
 if(act==='peace')book.pairs[key]=Math.max(1,teamTie(j,b)+1)
 else if(h.kind==='rift')book.pairs[key]=-1
 else if(!quiet)book.pairs[key]=(book.pairs[key]||0)+1
 for(let n of [j,b]){
  let r=rel(n)
  if(!quiet&&(act!=='care'||n===j)){r.them++;r.help++}
  remember(n,stamp()+' · '+scene69(h.kind)[0]+' · '+choice)
 }
 let a=lounge()
 ;(a.followups??=[]).push({at:a.time+3,j,group,day},{at:a.time+6,j:b,group:otherSide(record),day},{at:a.time+9,j,dm,day})
 ;(dayData().staged??={})[day]=true
 save()
 return record
}
function sceneAftermath(a){
 let f=a.followups?.[0]
 if(!f||a.time<f.at)return
 a.followups.shift()
 if(f.dm)whisperRoom(f.j,f.dm,null)
 else roomPost(f.j,f.group,{event:f.day})
 save()
}
function eventAnswer(j,text){
 if(!/刚才|那天|之前|还记得|上次|吵架|劝架|箱子|安慰|合照|帮忙/.test(text))return
 let topic=/箱子/.test(text)?'box':/吵架|劝架/.test(text)?'rift':/合照/.test(text)?'photo':null
 let m=Object.values(encountersLog()).findLast(x=>(x.j===j||x.b===j)&&(!topic||x.kind===topic))
 if(!m)return
 if(m.j===j)return m.dm
 if(m.act==='care'||m.act==='pass')return otherSide(m)
 return ({peace:'那会儿你让我听完。我回去才发现他说的其实是另一张纸。',care:'你陪着他的时候，我在旁边站了一会儿。',carry:'你托住的那只箱子，底下就剩一条胶带了。',pass:'你那天没停下来。我还以为你没看到我们。',pose:'你挤在中间的那张，给我也发一份吧。',snap:'你拍的那张我记得。下次换我给你拍。'})[m.act]||'记得。那天你也在。'
}
function stepIn(){
 if(!inReach69(180)||mode!=='play')return
 let h=duet,k=h.kind,info=scene69(k),mid=h.mid
 let p=[16,8,24,0,-8].map(d=>({x:mid.x,y:mid.y+d})).find(p=>free(p.x,p.y)&&free(p.x,p.y-5))||mid
 let steps=path(p.x,p.y)
 if(!steps.length){p=mid;steps=path(mid.x,mid.y)}
 if(!steps.length)return
 reset();mode='panel';openPage='involved';target=null;route=steps;pose='';held=null
 h.part={p,phase:'approach',elapsed:0}
 layer.innerHTML='<div class="joinScene" id="joinScene"></div>'
 $('joinScene').textContent='走向 '+h.pair.map(o=>shortName(o.j)).join(' 和 ')+'…'
 back=()=>{if(h.part.phase==='perform')return;h.part=null;stopWalking();play()}
}
function sceneChoice(h){
 let info=scene69(h.kind),[x,y]=h.pair
 stopWalking();h.part.phase='pick';facing=0
 $('joinScene').innerHTML='<small>'+shortName(x.j)+' × '+shortName(y.j)+'　·　'+info[0]+'</small><div>'+info[1]+'</div>'+info.slice(2).map((v,i)=>btn(v[0],()=>takePart(h,v),i?'':'active')).join('')
}
function takePart(h,v){
 let p=h.part
 if(p.phase!=='pick')return
 p.phase='perform';p.option=v;p.elapsed=0
 $('joinScene').textContent=v[2]
 foley(v[1]==='carry'?'paper':'step')
 if(v[1]==='carry'){
  $('joinScene').textContent='托住箱底 · 点附近的空地或按方向键搬过去，不操作会自动帮忙。'
  layer.onpointerdown=e=>{if(e.target===layer)setDown(cameraX+vw*(e.clientX/innerWidth-.5),cameraY+vh*(e.clientY/innerHeight-.5))}
 }
 if(v[1]==='pass')route=path(p.x,p.y+24)
 if(v[1]==='care')route=path(h.pair[0].x+9,h.mid.y+8)
 if(v[1]==='snap')route=path(h.mid.x,h.mid.y+40)
 if(v[1]==='pose')route=path(h.mid.x,h.mid.y)
}
function tickPart(dt){
 let h=duet,p=h.part
 p.elapsed+=dt
 if(route.length){move(dt);if(p.elapsed<3)return;stopWalking()}
 speed=0
 if(p.phase==='approach')return sceneChoice(h)
 if(p.phase!=='perform')return
 let act=p.option[1],u=p.elapsed
 facing=act==='snap'?4:act==='care'?-2:0
 if(act==='carry'&&u>1.9&&!p.moved)setDown(state.x,state.y+30)
 if(['pose','snap'].includes(act)&&!p.shot){
  if(u<3){$('joinScene').textContent=p.option[2]+'　'+Math.ceil(3-u);return}
  p.shot=true;foley('key')
  p.photo=takeFrame(h,act)
 }
 if(u<3.25)return
 if(act==='carry')layer.onpointerdown=null
 let m=settle69(h,p.option);p.phase='done'
 let box=$('joinScene')
 let done=()=>{releasePair(dayData());stopWalking();play()}
 back=mainAction=done
 box.innerHTML='<small>'+shortName(m.j)+'</small>　'+m.group+'<div>'+(p.shot?(p.photo?btn('查看照片',()=>{done();mobile('photos')}):'存储空间不足，未能保存照片。'):'')+btn('回到办公室',done,'active')+'</div>'
}
function playerPart(){
 let p=duet?.part
 if(!p?.option||p.phase==='done'||p.phase==='approach')return false
 let a=p.option[1],u=p.elapsed
 if(a==='pass')return false
 let pose=a==='care'?'bend':'reach',wave=a==='wave',lifting=a==='carry'
 person(28,54,0,facing,speed,stride,pose,wave?.85+.24*sin(6*u):.78,a==='pose'||wave?'smile':a==='peace'?'worry':'')
 if(lifting){
  let y=round(42-6*Math.min(1,u))
  slab(17,y,23,14,'#bf8548',ink,'#efbd77',2);R(26,y,4,6,paperC);R(30,y+6,7,4,paperC)
 }else if(a==='peace'||wave){
  for(let s of wave?[1]:[-1,1]){
   let x=28+s*(wave?10+3*sin(6*u):13),y=wave?24:37+2*sin(u*4)
   line(28+s*5,36,x,y,'#597692',4);R(x-1,y-2,4,4,'#efb485')
  }
 }else if(a==='care'){
  line(23,35,16,36,'#597692',4);line(16,36,13,33,'#edb084',3);R(10,32,4,3,'#edb084')
 }else if(a==='snap'){R(31,24,9,6,ink);R(33,25,6,4,mint)}
 else if(a==='help'){R(32,32,10,11,paperC);R(34,34,6,2,edge)}
 return true
}

// A second colleague remembers a different detail. Used by the log and later conversations.
function otherSide(m){
 if(m.act==='pass')return ({
  box:'蓝皮书找到了，掉在门后面。',photo:'空着吧，别把中间裁掉。',ring:'我接下一班。你先去喝口水。',wave:'我到现在还在门口，等你报平安。',chair:'让我再坐一会儿。',rift:'行。明天我先听你说。'
 })[m.kind]||'刚才没叫住你，改天再一起坐坐。'
 if(m.act==='care')return ({
  box:'我把胶带放回抽屉了。明天再封也来得及。',chair:'我也看见你们站在那儿，没好意思走过去。',ring:'你陪她透气的工夫，我把留言都记下来了。',rift:'你陪着他的那一会儿，我把那行字重新读了三遍。',wave:'你们多站那一会儿，我差点也跟过去。'
 })[m.kind]||'你们聊的时候，我替你们把门带上了。'
 return ({peace:'刚才我也抢话了。重印那份给我留一张。',carry:'那本书保住了。我一直在底下扶着它。',snap:'掌镜的那位，发张原图吧。',pose:'发出来之前先让我看一眼，我好像眨眼了。',wave:'你们挥手的时候，我也跟着举了一下。'})[m.act]||'你来得正好。那会儿还真腾不出手。'
}
function sceneGreeting(j){
 let m=Object.values(encountersLog()).findLast(m=>m.day!==netDay()&&[m.j,m.b].includes(j)&&!m.greeted?.includes(j))
 if(!m)return
 ;(m.greeted??=[]).push(j);save()
 return m.j===j?m.dm:otherSide(m)
}
function setDown(x,y){
 let p=duet.part
 if(p.phase!=='perform'||p.option[1]!=='carry'||p.moved)return
 let dx=x-state.x,dy=y-state.y,n=Math.min(1,54/(Math.hypot(dx,dy)||1))
 for(let [a,b] of [[dx*n,dy*n],[32,0],[-32,0],[0,32],[0,-32]]){
  let px=state.x+a,py=state.y+b
  if(region(px,py)!==state.room||!free(px,py))continue
  let trail=path(px,py)
  if(!trail.length||trail.length>6)continue
  p.moved=true;route=trail;p.elapsed=1.3
  $('joinScene').textContent='慢点，门边还有一摞书。'
  return
 }
 p.moved=true
}
