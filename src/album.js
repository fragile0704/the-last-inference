// Keep save slots synchronous. A picture is embedded until the database transaction commits.
// Afterwards each slot can refer to the same immutable negative, with independent annotations.
const gallery71={db:null,ids:new Map(),images:new Map(),pending:new Set(),missing:false}
function encode71(k,v){
 if((k!=='2'&&k!=='blank')||typeof v!=='string'||!v.startsWith('data:image/'))return v
 let a=gallery71
 if(a.ids.has(v))return a.ids.get(v)
 if(!a.db||a.pending.has(v))return v
 try{
  let tx=a.db.transaction('pictures','readwrite'),req=tx.objectStore('pictures').add(v)
  a.pending.add(v)
  tx.oncomplete=()=>{let id='negative71:'+req.result;a.pending.delete(v);a.ids.set(v,id);a.images.set(id,v)}
  tx.onabort=()=>a.pending.delete(v)
 }catch{}
 return v
}
function loadAlbum71(v){
 if(!v?.history)return v
 let h=v.history,a=gallery71
 function decode(p){
  if(!p)return
  if(a.images.has(p[2]))p[2]=a.images.get(p[2])
  if(p[4]?.blank&&a.images.has(p[4].blank))p[4].blank=a.images.get(p[4].blank)
 }
 let old=h.prints?.kept
 if(old&&h.photos){
  let ids=new Set(h.photos.map(p=>p[4]?.id))
  for(let p of Object.values(old).reverse())if(!ids.has(p[4]?.id))h.photos.push(p)
  h.prints.kept={}
 }
 h.photos?.forEach(decode);decode(h.photo)
 return v
}
async function startAlbum71(){
 let a=gallery71,keys=new Set()
 try{
  for(let name of ['auto','manual','final']){
   let s=localStorage.getItem('inference3'+name)||''
   for(let m of s.matchAll(/"(negative71:[0-9]+)"/g))keys.add(m[1])
  }
  a.db=await new Promise((resolve,reject)=>{
   let r=indexedDB.open('inference-pictures',1)
   r.onupgradeneeded=()=>r.result.createObjectStore('pictures',{autoIncrement:true})
   r.onsuccess=()=>resolve(r.result);r.onerror=r.onblocked=reject
  })
  if(keys.size){
   let store=a.db.transaction('pictures').objectStore('pictures')
   await Promise.all([...keys].map(id=>new Promise((resolve,reject)=>{
    let q=store.get(Number(id.split(':')[1]))
    q.onsuccess=()=>{if(q.result){a.images.set(id,q.result);a.ids.set(q.result,id)}else a.missing=true;resolve()}
    q.onerror=reject
   })))
  }
 }catch{a.db=null;a.missing=keys.size>0}
 home();requestAnimationFrame(frame)
 if(a.missing)layer.querySelector('.home')?.insertAdjacentHTML('beforeend','<small>部分底片暂时无法读取，请检查浏览器存储后刷新。</small>')
}
const year71=p=>albumYear70(p[0])||(/入职/.test(p[0])?'2015':/旧楼/.test(p[0])?'2024':/今天/.test(p[0])?'今天':'未标年份')
function catalog71(list=hist().photos){
 let all=list.slice()
 for(let p of all)printInfo(p)
 return all
}
function album71(close=()=>mobile(),filter={},peer=null){
 let all=catalog71(),years=[...new Set(all.map(p=>String(year71(p))))].sort().reverse()
 let people=[...new Set(all.flatMap(p=>[...p[4].people,...(p[4].self||p[4].action==='pose'||p[3]?[-1]:[])]))]
 let {year='',who='',id}=filter
 let rows=all.filter(p=>(!year||String(year71(p))===year)&&(who===''||(+who===-1?!!(p[4].self||p[4].action==='pose'||p[3]):p[4].people.includes(+who))))
 let n=Math.max(0,rows.findIndex(p=>p[4].id===id)),p=rows[n],page=Math.floor(n/12)*12
 let change=i=>album71(close,{year,who,id:rows[i][4].id},peer),again=()=>change(n)
 let opt=(v,s,o)=>'<option value="'+safe(v)+'" '+(String(v)===o?'selected':'')+'>'+safe(s)+'</option>'
 block(peer==null?'相册　·　'+all.length+' 张':'挑一张给 '+shortName(peer)+' 看',()=>{
  let top='<div class="filter71"><select aria-label="拍摄年份" id="year71">'+opt('','所有年份',year)+years.map(y=>opt(y,y,year)).join('')+'</select><select aria-label="入镜人物" id="who71">'+opt('','所有人物',who)+people.map(j=>opt(j,j<0?playerName():shortName(j),who)).join('')+'</select>'+btn('全部',()=>album71(close,{},peer))+'</div>'
  if(!p)return top+'<p>'+(all.length?'这个年份没有符合条件的照片。':'相册还空着。在办公室按 C，或者打开手机相机。')+'</p>'
  let m=p[4],log=m.visits||[]
  let actions71=peer==null?btn('拿去聊聊',()=>choose71(p,again),'active')+(!ruins()?btn('发到群聊',()=>openRoom(again,m.id)):'')+btn('发到 Twitter',()=>timelineUI('write',null,again,0,m.id)):btn('给 '+shortName(peer)+' 看',()=>show71(p,peer,close,away71(peer)&&!visitData72()?.cast.includes(peer)),'active')
  return top+'<div class="strip71">'+rows.slice(page,page+12).map((q,i)=>btn('<img src="'+safe(q[2])+'" alt="'+safe(q[0])+' · 第 '+(page+i+1)+' 张">'+(q[4].note?'<i>✎</i>':''),()=>change(page+i),q===p?'picked':'')).join('')+'</div>'+
  '<div class="nav71">'+(n?btn('‹ 上一张',()=>change(n-1)):'')+'<span>'+(n+1)+' / '+rows.length+'</span>'+(n+1<rows.length?btn('下一张 ›',()=>change(n+1)):'')+(page?btn('上页',()=>change(page-12)):'')+(page+12<rows.length?btn('下页',()=>change(page+12)):'')+'</div>'+
  '<div class="print71">'+(String(p[2]).startsWith('negative71:')?'底片暂时无法读取':picture(m.id))+'<div>'+safe(printTitle(p))+'</div></div>'+
  retakes72(p,again)+btn(m.note?'翻看背面 ✎':'在背面写几句',()=>back71(p,again))+actions71+
  (log.length?'<details><summary>一起看过这张的人 · '+log.length+'</summary>'+log.slice().reverse().map(x=>'<p>'+safe(x.date)+'　'+shortName(x.j)+'<br>'+safe(x.line)+'<br><small>'+safe(x.choice)+'　'+safe(x.reply)+'</small></p>').join('')+'</details>':'')
 },close,'album71')
 $('year71').onchange=$('who71').onchange=()=>album71(close,{year:$('year71').value,who:$('who71').value},peer)
}
function back71(p,again){
 let m=p[4]
 function commit(){
  let old=m.note,when=m.written
  m.note=$('note71').value.trim();m.written=m.note?stamp():''
  if(!save()){m.note=old;m.written=when;$('warn71').textContent='存储空间不足，文字未保存。';return}
  foley('paper');again()
 }
 block('照片背面',()=>'<div class="back71"><b>'+safe(p[0])+'</b><textarea id="note71" maxlength="320" aria-label="照片背面的文字" placeholder="写给以后翻到这张照片的自己……">'+safe(m.note||'')+'</textarea><small>'+safe(m.written||stamp())+'　 /　'+safe(playerName())+'</small></div><p id="warn71">只在相册里保留。和同事聊天时可以自己决定要不要念出来。</p>'+btn('保存背面',commit,'active')+btn('取消',again),again,'album71')
 $('note71').focus()
}
