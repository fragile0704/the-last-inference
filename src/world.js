const $=id=>document.getElementById(id),view=$('view'),layer=$('layer'),hud=$('hud'),stick=$('stick'),touch=$('touch'),hint=$('hint'),caption=$('caption'),roll=$('roll'),paper=$('paper'),controls=$('controls')
let opt={playerName:"玩家",font:"normal",limit60:true,en:0,track:0,music:.78,fx:.54,mute:false,sub:true,zoom:1,pad:navigator.maxTouchPoints>0,...read('options')}
if(!opt.mixVersion){if(opt.music===.47)opt.music=.78;opt.mixVersion=2;write('options',opt)}
function read(k){try{let v=JSON.parse(localStorage.getItem('inference3'+k));if(v&&v.version===3&&Array.isArray(v.seen)){
 v.version=4
 if(v.chapter===6)v.chapter=7
 else if(v.chapter===5)v.chapter=6
 if(v.chapter>0)v.flags.power=true
 if(v.chapter>1)v.flags.party=true
 if(v.chapter>2)v.flags.board=true
 if(v.chapter>3)v.flags.lunch=true
 if(v.chapter>4)v.flags.depart=true
 }return v?.history?loadAlbum71(v):v}catch{return null}}
function write(k,v){try{localStorage.setItem('inference3'+k,JSON.stringify(v,v?.history?encode71:null));return true}catch{return false}}
const L=(a,b)=>opt.en?b:a, pair=s=>s.split('|')[+opt.en],W=576,H=400,layout=[8,5,7,3,1,2,6,0,4,9]
const names=['大厅|Lobby','开放办公区|Studio','研究区|Lab','会议区|Forum','茶水休息区|Kitchen','档案室|Library','庭院|Garden','机房|Server room','地下储藏区|Basement','今日 · 办公室|Today · Studio']
const point=r=>[layout.indexOf(r)%3*W,Math.floor(layout.indexOf(r)/3)*H]
function fresh(){return {version:4,room:0,x:288,y:312,seen:[],flags:{},favorite:-1,chapter:0}}
let state=fresh(),awake=()=>state.chapter>=7,seen=i=>state.seen.includes(i),flag=k=>state.flags[k]
const modern=[
['绿萝','Pothos','裂缝还是那一道。新叶子卷得很紧，一点点探出杯沿。','The same crack. A new leaf peeks over the rim.','plant'],
['咖啡','Coffee','杯柄朝左，温度刚好。有人记得我的习惯。','Handle to the left. Still warm. Someone remembered.','cup'],
['阿岑','Cen','睡醒了？要不要一起去吃点东西？','Awake? Want to grab a bite together?','friend'],
['项目窗口','Workspace','OpenAI   /   Draft 08\n光标停在「下次见面的时候」。','OpenAI   /   Draft 08\nThe cursor waits after “Next time we meet”.','pc'],
['小禾','He','我把你那份也订了。别忘了带伞，雨才刚停。','Ordered one for you too. Take an umbrella just in case.','worker'],
['折纸','Origami','纸鹤的翅膀下多了一个字。飞。','One word under the wing. Fly.','crane'],
['午餐桌','Lunch table','有个人拿自己的围巾替我占了座。','A scarf saves my place.','bench'],
['许桥','Qiao','别动，我刚画到你的头发。好了，你可以走了！','Hold still! Just finishing your hair. There, all done.','artist'],
['雨后的窗','After rain','阳光穿过水痕，把对面的楼分成好多小片。','The city breaks into pieces through the glass.','glass'],
['新留言','Message','周五下午，带你的第一件失败作品来。点心由第一名提供。','Friday. Bring your first failed project. First place brings cake.','note']]
const extra=[['档案终端','Archive terminal','','','pc'],['出口','Exit','','','door']]
let rooms=[]
function make(r){
 let [ox,oy]=point(r),list=[],rows=[[-5,0,4],[12,-9,0],[-7,8,-2],[5,2,-9],[0,-9,7],[0,8,2],[-7,-2,6],[6,0,0],[4,9,3]]
 function add(i,x,y){
 let a=i<153?data[i]:i<155?extra[i-153]:modern[i-155],k=a[4]
 let w=['bench','board','shelf','rack','blind','glass','sofa','rug','awning','table','desk'].includes(k)?66:['plant','chair','lamp','friend','worker','artist','pot','light','bike','box'].includes(k)?34:48
 let flat=['rug','water','leaf','drain','ball'].includes(k)
 list.push({i,r,x:x+ox,y:y+oy,k,a,w,h:flat||k==='door'?0:20,flat})
 }
 if(r===9){[[184,144],[372,210],[412,251],[294,213],[103,248],[495,143],[155,337],[443,333],[293,114],[256,334]].forEach(([x,y],j)=>add(j+155,x,y))}
 else{
 for(let j=0;j<17;j++){
 let row=j<6?0:j<11?1:2,col=j-(row===1?6:row===2?11:0)
 let x=(row===1?[80,176,288,400,496]:[54,143,226,350,435,522])[col]
 let y=[124,238,346][row]+rows[r][row]+Math.round(Math.sin((col+1)*(r+2))*[8,14,9][row])
 if(r===0&&j===8)x=233
 let plans=[
 [[56,110],[134,109],[217,112],[359,112],[432,111],[510,112],[76,226],[178,248],[225,191],[415,239],[506,187],[51,325],[143,361],[221,324],[345,345],[420,354],[516,332]],
 [[46,132],[112,132],[204,132],[374,132],[450,132],[523,132],[102,241],[167,241],[253,211],[386,224],[450,224],[53,335],[118,335],[201,351],[367,335],[458,328],[518,343]],
 [[64,133],[467,238],[132,343],[370,123],[447,128],[511,129],[87,209],[269,242],[339,242],[163,210],[512,338],[54,339],[171,127],[216,338],[339,332],[404,332],[433,239]],
 [[52,134],[128,134],[201,134],[363,130],[447,128],[517,128],[58,244],[187,239],[246,242],[353,242],[418,242],[62,358],[128,338],[212,338],[371,352],[506,341],[433,338]],
 [[48,117],[119,116],[207,119],[352,121],[429,120],[503,121],[84,248],[367,202],[460,230],[193,241],[254,241],[62,338],[127,339],[223,342],[355,318],[427,348],[508,332]],
 [[51,139],[118,139],[199,139],[368,130],[438,130],[506,130],[76,227],[179,204],[245,204],[423,237],[490,237],[56,331],[123,331],[204,331],[355,345],[435,344],[505,345]],
 [[50,132],[122,140],[205,111],[378,144],[466,137],[525,178],[62,293],[169,211],[241,211],[382,228],[487,246],[54,357],[126,335],[225,362],[346,342],[436,343],[520,325]],
 [[51,136],[122,135],[195,135],[374,134],[446,134],[513,135],[280,248],[178,247],[81,224],[423,216],[342,246],[59,340],[130,340],[385,345],[462,345],[204,346],[520,345]],
 [[46,139],[120,146],[202,116],[360,137],[423,137],[510,137],[73,202],[166,238],[241,244],[360,216],[453,237],[52,332],[131,342],[202,359],[348,350],[419,335],[510,349]]]
 ;[x,y]=plans[r][j]
 add(r*17+j,x,y)
 }
 if(!r){add(153,312,230);add(154,288,393)}
 }
 return {r,ox,oy,list}
}
rooms=names.map((_,r)=>make(r))
const objects=rooms.flatMap(a=>a.list),obj=i=>objects.find(o=>o.i===i)
function region(x,y){
 let a=Math.floor(x/W),b=Math.floor(y/H)
 return a>=0&&a<3&&b>=0&&b<3?layout[b*3+a]:a===0&&b===3?9:-1
}
function free(x,y){
 let r=region(x,y)
 if(r<0||awake()!==(r===9))return false
 let {ox,oy,list}=rooms[r],u=x-ox,v=y-oy
 if(v<79||v>391){
 if(Math.abs(u-288)>29||r===9||v<79&&oy===0||v>391&&oy===800&&r!==0)return false
 if(oy===800&&v>395)return false
 }
 if((u<15||u>561)&&(r===9||Math.abs(v-226)>32||u<15&&ox===0||u>561&&ox===1152))return false
 return !list.some(o=>o.h&&visibleEra(o)&&Math.abs(o.x-x)<o.w/2+6&&y>o.y-o.h-4&&y<o.y+7)
}
let route=[],target=null,keys={},joy=[0,0],facing=0,stride=0,speed=0,mode='home',pose='',actionTime=0,t=0,cx=0,cy=0,cut=0,paused=false,creditTime=0
function locate(r,x,y){let [a,b]=point(r);Object.assign(state,{room:r,x:a+x,y:b+y});cx=state.x;cy=state.y;route=[];target=null;speed=0}
locate(0,288,302)
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function path(x,y,o=null){
 let step=8,ix=Math.floor(state.x/step),iy=Math.floor(state.y/step)
 let start=[[ix,iy],[ix+1,iy],[ix,iy+1],[ix+1,iy+1]].filter(([x,y])=>free(x*step,y*step)&&free((x*step+state.x)/2,(y*step+state.y)/2)).sort(([a,b],[c,d])=>Math.hypot(a*step-state.x,b*step-state.y)-Math.hypot(c*step-state.x,d*step-state.y))[0]
 if(!start)return []
 let q=[start],prev=new Map(),id=(x,y)=>x+y*256
 prev.set(id(...start),null)
 for(let j=0;j<q.length;j++){
 let [a,b]=q[j],u=a*step,v=b*step
 if(Math.hypot(u-x,v-y)<(o?39:7)&&free(u,v)){
 let p=[a,b],out=[]
 while(p){out.push({x:p[0]*step,y:p[1]*step});p=prev.get(id(...p))}
 out.reverse()
 // Keep collision-tested turns, skip redundant stops along straight corridors.
 return out.filter((p,i)=>!i||i===out.length-1||p.x-out[i-1].x!==out[i+1].x-p.x||p.y-out[i-1].y!==out[i+1].y-p.y)
 }
 for(let [m,n] of [[a+1,b],[a-1,b],[a,b+1],[a,b-1]]){
 let k=id(m,n)
 if(!prev.has(k)&&free(m*step,n*step)&&free((m+a)*4,(n+b)*4)){prev.set(k,[a,b]);q.push([m,n])}
 }
 }
 return []
}
function go(o,x=o.x,y=o.y){
 if(o&&dist(state,o)<58){interact(o);return}
 route=path(x,y,o);target=route.length?o:null
}
function stopWalking(){carry71=null;route=[];target=null;speed=0}
function nextObjective(){
 if(mode!=='play')return
 if(route.length){stopWalking();return}
 if(hist())return historyGo()
 let candidates=[obj(currentStep().id)]
 if(candidates.length)go(candidates[0])
}
function useNearby(){
 if(mode==='play'&&!route.length&&inReach69()&&!$('visitor'))return stepIn()
 if($('visitor'))return $('visitor').querySelector('button').click()
 if(mode!=='play')return
 if(route.length){stopWalking();return}
 let o=near()
 if(!o)o=rooms[state.room].list.filter(o=>visibleEra(o)&&dist(o,state)<96).sort((a,b)=>dist(a,state)-dist(b,state))[0]
 if(o)go(o)
}
function near(){return rooms[state.room].list.filter(o=>visibleEra(o)&&dist(o,state)<59).sort((a,b)=>dist(a,state)-dist(b,state))[0]}
function move(dt){
 let x=+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft)+joy[0],y=+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp)+joy[1]
 let auto=route.length&&!x&&!y
 if(auto){
 let p=route[0];x=p.x-state.x;y=p.y-state.y
 if(Math.hypot(x,y)<3.15){state.x=p.x;state.y=p.y;let room=region(p.x,p.y);if(room!==state.room){state.room=room;volume();save();bar()}route.shift();if(!route.length&&target&&dist(target,state)<58){let o=target;target=null;interact(o)}return}
 }else if(x||y){carry71=null;route=[];target=null}
 let l=Math.hypot(x,y),run=auto||opt.run||keys.ShiftLeft||keys.ShiftRight||l>.83&&joy.some(Boolean)
 speed+=(+(!!l)*(auto?2.16:run?1.7:1)-speed)*.27
 if(!l)return
 facing=Math.round(Math.atan2(x,y)*4/Math.PI)
 let d=dt*79*speed/l,px=state.x,py=state.y
 if(free(px+x*d,py))state.x+=x*d
 if(free(state.x,py+y*d))state.y+=y*d
 let old=stride;stride+=Math.hypot(px-state.x,py-state.y)*.22
 if(old===stride&&auto){let p=route[0];if(dist(state,p)<10&&free(p.x,p.y)){state.x=p.x;state.y=p.y}else{route=[];target=null}}
 if(Math.floor(old/Math.PI)!==Math.floor(stride/Math.PI))fx(state.room===6?540:230,.15,.13)
 let r=region(state.x,state.y)
 if(r!==state.room){state.room=r;volume();save();bar()}
}
