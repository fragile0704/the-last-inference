// Store the tripod in world coordinates, separately from the centre of the crop.
function place72(p){
 let m=printInfo(p)
 if(m.camera72)return m.camera72
 let r=names.findIndex(name=>name.split('|').includes(m.place)),v=venues.indexOf(m.place)
 if(v<0&&(m.kind==='party'||['party','launch'].includes(p[3])||p[3]?.endsWith('-3')))v=3
 if(r<0&&m.place.startsWith('办公室'))r=1
 return r>=0?{r}:v>=0?{v}:{}
}
function site72(p){
 let {v,r}=place72(p)
 return r!=null?pair(names[r]):venueNames[v]||'旧照 · 自选地点'
}
function pick72(again){
 block('带哪张回去？',()=>'<div class="pick72">'+catalog71().map(p=>btn('<img loading="lazy" alt="旧照" src="'+safe(p[2])+'">'+safe(p[0]+' · '+site72(p)),()=>prepare72(p,again))).join('')+'</div>',again,'album71')
}
function prepare72(p,again){
 let c=place72(p),m=visitData72(),o=p[4]
 let friends=m?m.cast:former71().filter(canMeet72)
 if(c.r!=null)return office72(p,again,m?.cast||[])
 if(c.v==null)return block('这张没记下地址',()=>'<p>还记得在哪儿拍的吗？</p>'+venueNames.map((n,v)=>btn(n,()=>{o.camera72={v};save();prepare72(p,again)})).join(''),again,'album71')
 function goThere(){
  let l=leisure()
  if(m){m.photo=o.id;l.out=c.v;l.party=m.cast}
  else{l.out=c.v;l.story=false;l.party=o.people.filter(present);l.repeat72=o.id}
  setupSpot72(p,c.v);save();walkAround()
 }
 if(m)return goThere()
 block('回到'+site72(p),()=>'<div class="small71">'+picture(o.id)+'</div><p>'+(c.z?'这张存着当时的机位。到了以后点「找回机位」。':'这张只记下了地点。可以在现场叠着旧照取景。')+'</p>'+
 friends.map(j=>btn('约 '+shortName(j)+' 回去重拍',()=>begin72(j,c.v,false,null,p),'active')).join('')+btn('现在过去',goThere),again,'album71')
}
function setupSpot72(p,v){
 let a=leisure().positions
 if(!a[v])a[v]={x:192,y:208,dir:0,step:0}
}
function office72(p,again,cast){
 let c=place72(p),o=p[4],can=cast.length?cast:former71().filter(j=>canMeet72(j)&&o.people.includes(j))
 if(awake()!==(c.r===9))return dialog('旧楼的门锁了','这里已经是另一间办公室。照片还在相册里。',[],again)
 let open=visitors=>finder70(null,again,p,true,visitors)
 block('回访 · '+site72(p),()=>'<div class="small71">'+picture(o.id)+'</div><p>'+(c.z?'按当时的机位架好手机。':'找不到当时的坐标，拖动画面对齐旧照。')+'</p>'+
 (can.length?btn('和 '+can.map(shortName).join('、')+' 回去重拍',()=>open(can),'active'):'')+btn('自己回去拍',()=>open([])),again,'album71')
}
function station72(s,m){
 let p=findPrint(m.photo)
 if(!p)return
 let c=place72(p),mark=document.createElement('button'),box=layer.querySelector('.district')
 let u=c.px??s.p.x,v=c.py??s.p.y
 if(!outdoorOpen(s.v,u,v)){u=s.p.x;v=s.p.y}
 mark.className='mark72';mark.textContent='◎';mark.title='拍摄点'
 mark.style.left=u/3.84+'%';mark.style.top=v/2.88+'%';box.append(mark)
 let el=document.createElement('div')
 el.className='trip72'
 el.innerHTML='<img src="'+safe(p[2])+'" alt="旧照片"><div><small>'+safe(p[0])+' · '+safe(site72(p))+'</small><br>'+btn(c.z?'找回机位':'对照旧照取景',()=>s.find72(u,v,p),'active')+'</div>'
 layer.querySelector('.walkFoot').prepend(el)
 mark.onclick=()=>s.find72(u,v,p)
}
function overlay72(p,resetView){
 let panel=layer.querySelector('.rail70'),im=new Image()
 im.className='ghost72';im.src=p[2];im.alt='当年的构图';layer.querySelector('.glass70').append(im)
 let bar=document.createElement('div')
 bar.innerHTML=btn('收起旧照',()=>{im.hidden=!im.hidden;bar.firstChild.textContent=im.hidden?'叠上旧照':'收起旧照'})+btn('还原机位',resetView)
 panel.prepend(bar);panel.querySelector('small').textContent=p[0]+'　→　'+stamp()
}
function retakes72(p,again){
 let m=p[4],previous=m.from72&&findPrint(m.from72),later=hist().photos.filter(q=>q[4]?.from72===m.id)
 return (previous?btn('对照当年',()=>compare72(previous,p,again)):'')+later.map(q=>btn('对照 '+q[0],()=>compare72(p,q,again))).join('')+
 (state.days&&!ruins()&&flag('power')&&!leisure().story?btn('回原地重拍',()=>prepare72(p,again)):'')
}
function compare72(before,after,close){
 let a=printInfo(before),b=printInfo(after),lost=a.people.filter(j=>!b.people.includes(j)),backAgain=a.people.filter(j=>b.people.includes(j))
 let quote=(a.visits||[]).findLast(x=>backAgain.includes(x.j)&&x.shared)
 let who=backAgain.find(j=>[3,2,6].includes(j))??backAgain[0]
 let namesLost=lost.map(shortName).join('、')
 let line=lost.length?'我照着老照片往旁边让了一步。那儿以前站着 '+namesLost+'。':quote?shortName(quote.j)+' 又念了一遍那行字。「'+quote.shared+'」':who===3?'Dario　「我刚才还想，怎么这回一下就站好了。上次光找你在哪儿就找了半天。」':who===2?'Ilya　「你把两张来回拨一下。……再来一次。中间这几年就这么长。」':who===6?'Andrej　「两帧就剪完了。我本来还挺得意的。现在有点舍不得按播放。」':who!=null?shortName(who)+' 低头对了半天，笑着指了指自己以前的发型。':'我把两张照片的边角对齐。以前也站在这里。'
 if(lost.length&&who===3)line='Dario　「我还按原来的人数往边上挤呢。以前这块儿是 '+namesLost+' 的位置。」'
 if(!lost.length&&who===3&&place72(before).v===0&&albumYear70(before[0])<2021&&albumYear70(after[0])>=2021)line='Dario　「原来那儿真是咖啡店。我绕了两圈，在洗衣店门口站了十分钟。早该让你把照片发来。」'
 block('同一个地方 · '+site72(before),()=>'<div class="compare72"><img alt="今天" src="'+safe(after[2])+'"><img alt="当年" src="'+safe(before[2])+'"><i></i></div><div class="dates72"><span>'+safe(before[0])+'</span><span>'+safe(after[0])+'</span></div><p>'+safe(line)+'</p><small>在照片上左右拖动，也可以按住「看当年」再松开。</small><br><button id="hold72">看当年</button>'+btn('翻回相册',()=>album71(close,{id:b.id})),close,'album71')
 let box=layer.querySelector('.compare72'),hold=$('hold72')
 const show=n=>box.style.setProperty('--cut',n+'%')
 const move=e=>{let r=box.getBoundingClientRect();show(Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)))}
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);move(e)}
 box.onpointermove=e=>{if(box.hasPointerCapture(e.pointerId))move(e)}
 hold.onpointerdown=e=>{hold.setPointerCapture(e.pointerId);show(100)}
 hold.onpointerup=hold.onpointercancel=()=>show(0)
 hold.onkeydown=e=>{if(e.code==='Space'||e.code==='Enter'){e.stopPropagation();e.preventDefault();show(100)}}
 hold.onkeyup=()=>show(0)
 foley('paper')
}
// Changes to the architecture and furniture are drawn into the world and into the new negative.
function later72(s){
 let year=albumYear70(stamp())
 if(year<2021)return
 if(s.v===0){
  slab(129,65,91,53,'#33444c',ink,'#718085',2)
  for(let y=70;y<117;y+=4)R(132,y,85,1,'#62717a')
  slab(142,47,63,16,'#2b4840',ink,mint,1);txt(173,59,'LAUNDRY',paperC,9)
  R(162,87,24,14,paperC);txt(174,97,'OPEN',ink,7)
  for(let x=-17;x<385;x+=38){
   R(x,191,33,4,'#797158');R(x,191,33,1,'#b99a60');for(let i=0;i<4;i++)R(x+3+i*8,192,4,2,'#caa268')
  }
  for(let x of [134,254]){R(x,161,5,37,'#415160');R(x,166,5,6,'#ffd582');R(x-2,196,9,3,ink);R(x+1,162,1,32,'#bcc9c6')}
  if(year>=2023){R(70,184,2,44,ink);slab(58,173,27,15,'#307497',ink,paperC,1);txt(71,184,'22',paperC,9)}
 }else if(s.v===1){
  slab(119,26,110,60,'#204346',wood,'#cfa366',3)
  txt(174,42,'SPECIALS',paperC,10)
  for(let i=0;i<4;i++){R(132,49+8*i,29+i*5,2,'#c0b794');R(202,49+8*i,12,2,gold)}
  for(let x of [46,300]){R(x,86,11,11,wood);for(let k=-3;k<=3;k++)oval(x+5+3*k,70+Math.abs(k)*4,4,9,'#478271')}
 }else if(s.v===2){
  for(let x of [118,241]){R(x,8,2,70,'#313344');R(x-23,9,69,2,'#414355');R(x+39,10,1,24,ink);R(x+36,34,7,4,gold)}
  for(let x=130;x<233;x+=13){R(x,101,11,13,'#995141');oval(x+5,96,6,8,'#498678')}
 }else{
  line(48,31,334,43,wood,2)
  for(let i=0;i<8;i++){let x=66+i*35,y=32+i*1.5;R(x,y,19,20,paperC);R(x+2,y+3,15,12,i%2?'#6b656d':'#97705a');R(x+7,y-2,4,7,wood);for(let b=0;b<3;b++)R(x+3+5*b,y+9-b%2,4,6,ink)}
 }
}
