// Offline, authored network. Identifiers are stable across save versions.
const birdLogo='<svg width="30" height="25" viewBox="0 0 32 26" aria-hidden="true"><path fill="#1da1f2" d="M31 3c-1 .5-2.3.9-3.5 1A6.3 6.3 0 0030 .7a12 12 0 01-4 1.5A6.4 6.4 0 0015 8C9.8 7.8 5.3 5.3 2.2 1.5a6.4 6.4 0 002 8.5c-1 0-2-.3-2.9-.8 0 3.1 2.1 5.7 5.1 6.3-.9.3-1.9.3-2.9.1a6.4 6.4 0 005.9 4.4A13 13 0 010 22.6 18 18 0 0028 7.1 13 13 0 0031 3"/></svg>'
const birdIcons={
 reply:'M21 11a9 9 0 01-9 9H4l2-3A9 9 0 1121 11Z',
 repost:'M2 8l4-4 4 4M6 4v12q0 3 3 3h5M22 16l-4 4-4-4m4 4V8q0-3-3-3h-5',
 heart:'M12 21C8 17 2 14 2 8a5 5 0 0110-1A5 5 0 0122 8c0 6-6 9-10 13Z',
 home:'M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9',
 bell:'M4 17h16l-2-4V9a6 6 0 00-12 0v4zM10 20q2 3 4 0',
 user:'M7 7a5 5 0 1010 0A5 5 0 007 7M3 21q0-8 9-8t9 8',
 pen:'M4 16L16 4l4 4L8 20l-5 1zM13 7l4 4'
}
const bi=k=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+birdIcons[k]+'"/></svg>'
const netAuthors=[
 ['Sam Altman','sama','投资、创业。总有一张写到背面的清单。','#486981'],
 ['Greg Brockman','gdb','工程。偶尔直播一次成功之前的五次失败。','#52675a'],
 ['Ilya Sutskever','ilyasut','研究。','#59517b'],
 ['Dario Amodei','DarioAmodei','研究。这里不常更新。','#9a673f'],
 ['Mira Murati','miramurati','技术，艺术，还有翻到一半的书。','#623a4a'],
 ['John Schulman','johnschulman2','强化学习。欢迎反例。','#256e66'],
 ['Andrej Karpathy','karpathy','从零开始，把它写出来。','#33577a'],
 ['Tibo','thsottiaux','做工具的人。','#544577'],
 ['Elon Musk','elonmusk','Tesla · SpaceX','#253a54'],
 ['湾区夜班','baynight','科技新闻摘记，原文链接在卡片下方。虚构编辑部。','#067aa1'],
 ['三明治观察员','two_slices','本地餐馆。只给汤打分。','#ba5935'],
 ['Lin / 在等车','platform_4','画画，找工作，偶尔坐过站。','#966126'],
 ['NVIDIA','nvidia','加速计算 · 发布资料剪报','#49730a'],
 ['Google DeepMind','GoogleDeepMind','研究动态剪报','#3a65be'],
 ['OpenAI','OpenAI','公开公告与发布记录','#213944']
]
const netState=()=>state.days.network??={likes:{},shares:{},mine:[],read:[],notes:[],serial:0}
const birdOrder=()=>days.flat().flatMap(d=>[d[2],...(looseDays[d[2]]||[]).map(x=>x[0])])
const netDay=()=>awake()?'wake':breakDay()?.[0]||pageKey()
const netRank=code=>birdOrder().indexOf(code)
const inPast=code=>netRank(code)<=netRank(netDay())
const netAuthor=i=>i===-1?[playerName(),'you','三藩市 · '+seatName()+'的座位。','#265672']:netAuthors[i]
function netPosts(){
 let a=netState(),timeline=wire.filter(x=>inPast(x[0])).map(([day,id,date,by,text,comments,source])=>({day,id,date,by,text,comments,source}))
 let all=timeline.concat(socialStories(),a.mine,pulseState().posts)
 return all.sort((x,y)=>netRank(y.day)-netRank(x.day)||(y.serial||0)-(x.serial||0)||y.date.localeCompare(x.date))
}
function socialLink(){
 if(!state.days||pageKey()==='boot')return ''
 let a=netState(),n=netPosts().filter(p=>!a.read.includes(p.id)&&p.by!==-1).length
 return btn((inPast('2023.08')?'𝕏':birdLogo)+' Twitter'+(n?' · '+n:''),()=>timelineUI(),'birdLink')
}
function timelineUI(tab='feed',key=null,from=null,y=0,photoId){
 let a=netState(),data=netPosts(),vintage=!inPast('rain'),classic=!inPast('toast'),late=inPast('2023.08'),limit=inPast('party')?280:140
 let thread=data.find(p=>p.id===key),me=netAuthor(-1)
 let feed=()=>timelineUI(),goBack=from||(()=>mobile()),panelEl
 const restore=()=>{let offset=panelEl.scrollTop;return ()=>timelineUI(tab,key,from,offset)}
 const go=(t,k)=>()=>timelineUI(t,k,restore())
 const cancel=()=>goBack()
 const esc=s=>safe(String(s))
 const face=i=>'<span class="av" style="background:'+netAuthor(i)[3]+'">'+(i>=-1&&i<=7?'<canvas width="36" height="36" data-face="'+i+'"></canvas>':i===12?'NV':i===14?'◎':netAuthor(i)[0].slice(0,1))+'</span>'
 const account=i=>btn(face(i)+'<span><b>'+esc(netAuthor(i)[0])+'</b> <small>@'+netAuthor(i)[1]+'</small></span>',go('profile',i),'identity')
 const label=p=>p.source?'新闻摘编 · 史实':p.by===-1?'我的帖子':'剧情虚构'
 function update(){
  let back=restore();if(!save())return dialog('未写入存档','本机存储空间不足，建议先清理旧相册。',[],back)
  back()
 }
 function toggle(type,p){
  let dict=a[type]
  if(dict[p.id])delete dict[p.id]
  else dict[p.id]={day:netDay(),date:stamp(),serial:++a.serial}
  update()
 }
 function view(p){
  let replies=data.filter(x=>x.parent===p.id),n=p.id.split('').reduce((prev,c)=>prev+c.charCodeAt(0),0)
  let mine=p.by===-1
  let likes=(mine?p.star?1:0:n%193+3)+Number(!!a.likes[p.id])
  let shares=(mine?0:n%34)+Number(!!a.shares[p.id])
  let count=p.comments.length+replies.length
  let ext=p.source?'<a class="press" target="_blank" rel="noopener noreferrer" href="'+p.source+'">查看原始报道或公告 ↗</a>':''
  let parent=p.parent&&data.find(x=>x.id===p.parent)
  return '<article data-post="'+p.id+'">'+(tab==='profile'&&key===-1&&a.shares[p.id]?'↻ 你已转推<br>':'')+account(p.by)+'<div class="twbody"><small>'+esc(p.date)+'　·　'+label(p)+'</small>'+(parent?btn('回复 @'+netAuthor(parent.by)[1],go('post',parent.id),'threadRef'):'')+btn(esc(p.text),go('post',p.id),'tweetText')+(p.frame?picture(p.frame):'')+ext+'<div class="reactions">'+btn(bi('reply')+'评论 '+count,go('post',p.id),'showReplies')+btn(bi('repost')+(a.shares[p.id]?'已转推 ':'转推 ')+shares,()=>toggle('shares',p),a.shares[p.id]?'rt':'')+btn(bi('heart')+(a.likes[p.id]?'已赞 ':'喜欢 ')+likes,()=>toggle('likes',p),a.likes[p.id]?'liked':'')+'</div></div></article>'
 }
 function profile(i){
  let [name,user,bio,color]=netAuthor(i)
  let authored=data.filter(p=>p.by===i),list=data.filter(p=>p.by===i||(i===-1&&a.shares[p.id]))
  if(i===-1)list.sort((a1,b)=>(a.shares[b.id]?.serial||b.serial||0)-(a.shares[a1.id]?.serial||a1.serial||0))
  return '<div class="profileSky" style="background:linear-gradient(120deg,'+color+',#57a5ce)">'+face(i)+'</div><div class="twbio"><b>'+esc(name)+'</b>　@'+user+'<p>'+esc(bio)+'</p><small>游戏内资料 · '+authored.length+' 条动态</small></div>'+list.map(view).join('')
 }
 function compose(reply){
  return '<form id="tweetForm"><textarea id="tweetInput" rows="3" aria-label="推文内容" placeholder="'+(reply?'回复 @'+netAuthor(thread.by)[1]:'有什么新鲜事？')+'"></textarea><div><small id="budget"></small><button type="submit" class="blue">'+(reply?'回复':'发推')+'</button></div></form>'
 }
 function comments(p){
  return p.comments.map(([by,t,to])=>'<article'+(to!=null?' class="threadStep"':'')+'>'+account(by)+'<div class="twbody"><small>'+(to!=null?'↳ 回复 @'+netAuthor(to)[1]+'　·　':'')+'虚构回复</small><p>'+esc(t)+'</p>'+btn('回复 @'+netAuthor(by)[1],()=>{let f=$('tweetInput');f.value='@'+netAuthor(by)[1]+' ';f.focus();f.oninput()},'threadRef')+'</div></article>').join('')+data.filter(r=>r.parent===p.id).map(view).join('')
 }
 function notices(){
  return a.notes.slice().reverse().map(([id,j,msg])=>btn(face(j)+esc(netAuthor(j)[0]+' · '+msg),go('post',id),'notice')).join('')||'<p class="twbio">收到喜欢或回复会显示在这里。</p>'
 }
 function news(){
  return data.filter(p=>p.source).map(view).join('')
 }
 reset();mode='panel';openPage='timeline';back=cancel
 let body=''
 let newsTab=tab==='news'
 let current=tab==='feed'
 let rail=btn(bi('home')+'首页',feed,current?'selected':'')+btn(bi('bell')+'通知 '+(a.notes.length||''),()=>timelineUI('alerts'),tab==='alerts'?'selected':'')+btn(bi('user')+'我',()=>timelineUI('profile',-1))+btn('新闻',()=>timelineUI('news'),newsTab?'selected':'')+btn(bi('pen')+'发推',go('write',null),'blue')
 if(thread&&tab==='post'&&!a.read.includes(thread.id)){a.read.push(thread.id);save()}
 if(current||newsTab){body=newsTab?news():data.filter(p=>!p.parent).map(view).join('');for(let p of data)if((!newsTab||p.source)&&!a.read.includes(p.id))a.read.push(p.id);save()}
 else if(tab==='profile')body=profile(key)
 else if(tab==='alerts')body=notices()
 else if(tab==='write')body=compose(false)
 else if(thread){
  let linked=({dug:a.mine.find(p=>!p.parent)?.id,chair2:'chair',mars:'musk',musk:'found',org:'found',leave:'fold',back:'terms',oldtable:'soup',hopper:'dgx'})[thread.id]
  let previous=data.find(x=>x.id===linked)
  body=view(thread)+(previous?btn('↶ 翻出旧帖　'+previous.date+'　'+esc(previous.text.slice(0,32))+'…',go('post',previous.id),'notice'):'')+compose(true)+comments(thread)
 }
 let header=({feed:'首页',news:'新闻剪报',profile:'个人主页',post:'推文与回复',alerts:'通知',write:'发推'})[tab]
 layer.innerHTML='<div class="network '+(classic?'classic ':'')+(vintage?'vintage ':'')+(late?'late':'')+'"><div class="netTop">'+btn('‹ '+(from?'返回':'手机'),cancel)+'<strong>'+(late?'𝕏':birdLogo)+' '+(late?'X · Twitter 档案':'Twitter')+'</strong>'+btn('回游戏',play)+'</div><div class="netLayout"><nav>'+rail+'</nav><main><header>'+header+'　<small>'+stamp()+'</small></header><div class="disclaimer">离线剧情 · 蓝色来源链接可查史实 · 发言、资料和互动数均为虚构</div>'+body+'</main><aside><b>正在发生</b>'+data.filter(p=>p.source).slice(0,3).map(p=>btn(esc(p.text),go('post',p.id))).join('')+'<b>你可能认识</b>'+company().filter(c=>c.j!==5||inPast('letter')).slice(0,4).map(c=>account(c.j)).join('')+'</aside></div></div>'
 panelEl=layer.querySelector('.network')
 let fresh=document.createElement('button');fresh.id='newWire';fresh.hidden=true
 panelEl.prepend(fresh);fresh.onclick=()=>{
  if(!thread||tab!=='post')return feed()
  let draft=$('tweetInput')?.value||''
  pulseState().fresh=0
  timelineUI('post',thread.id,from,panelEl.scrollTop,attachment?.value)
  let field=$('tweetInput')
  if(field){field.value=draft;field.oninput()}
  layer.querySelector('.threadStep:last-of-type')?.scrollIntoView({block:'nearest'})
 }
 if(current){pulseState().fresh=0;save()}
 else if(pulseState().fresh){fresh.hidden=false;fresh.textContent='↑ '+pulseState().fresh+' 条新动态或回应'}
 let old=g
 for(let c of layer.querySelectorAll('[data-face]')){
  g=c.getContext('2d');let i=+c.dataset.face;person(18,40,i===-1?0:i+4,0,0,0,'',0,'smile')
 }
 g=old;panelEl.scrollTop=y
 let input=$('tweetInput')
 if(!input)return
 let attachment
 const cost=()=>Array.from(input.value.trim()).reduce((n,c)=>n+(limit===280&&c.codePointAt(0)>4351?2:1),0)
 input.oninput=()=>{$('budget').textContent=(limit-cost())+' / '+limit+'　仅本存档可见';$('tweetForm').querySelector('button').disabled=cost()>limit||(!cost()&&!attachment?.value)}
 attachment=photoInput($('tweetForm'),photoId,()=>input.oninput())
 input.oninput()
 $('tweetForm').onsubmit=e=>{
  e.preventDefault();if(!cost()&&!attachment.value||cost()>limit)return
  let text=input.value.trim()||'分享了一张照片',parent=thread?.id,id='me'+(++a.serial)
  let posted={id,date:stamp(),day:netDay(),by:-1,serial:a.serial,text,parent,comments:[]}
  if(attachment.value)posted.frame=attachment.value
  posted.voices=posted.frame?readPrint(posted.frame,true):threadPlan(posted,thread)
  let response=posted.voices?[posted.voices.j,posted.voices.first]:audience(text,thread)
  if(response){
   let [j,msg]=response
   posted.comments.push([j,msg]);posted.star=true
   a.notes.push([id,j,'喜欢并回复了你：'+msg])
   if(j<=7&&present(j)){messagesFor(j).push([text,'你那条我回了。'+msg]);remember(j,'在时间线上 · '+text.slice(0,44))}
  }
  a.mine.push(posted);weighIn(posted,thread);tagPost(posted,thread);foley('message')
  if(!save())return dialog('无法保存','请检查浏览器的存储空间。',[],cancel)
  timelineUI('post',id,thread?()=>timelineUI('post',thread.id,from):feed)
 }
}
