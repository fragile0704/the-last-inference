let ac,bgm,env,rain,noise,track=-1,channel,index,epoch,stepDur,wet
const tunes=['Beethoven · Moonlight I','Satie · Gymnopédie I','Bach · Goldberg Aria','Chopin · Op. 28 № 4','Debussy · Clair de lune']
function gain(dest,v){let a=ac.createGain();a.gain.value=v;a.connect(dest);return a}
function unlock(){
 if(ac){if(!paused)ac.resume();return}
 ac=new AudioContext()
 let limiter=ac.createDynamicsCompressor();limiter.threshold.value=-3;limiter.knee.value=3;limiter.ratio.value=8;limiter.release.value=.24;limiter.connect(ac.destination)
 bgm=gain(limiter,0);env=gain(limiter,0)
 let impulse=ac.createBuffer(2,ac.sampleRate*2,ac.sampleRate)
 for(let c=0;c<2;c++){let d=impulse.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**4}
 wet=ac.createConvolver();wet.buffer=impulse;wet.connect(gain(bgm,.21))
 noise=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate)
 let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 rain=gain(env,.16)
 for(let f of [240,4200]){
 let src=ac.createBufferSource(),filter=ac.createBiquadFilter();filter.frequency.value=f;src.buffer=noise;src.loop=true;src.connect(filter);filter.connect(f>500?rain:gain(env,.045));src.start()}
 for(let f of [57,58.4,116]){let o=ac.createOscillator();o.frequency.value=f;o.connect(gain(env,.003));o.start()}
 volume();music(opt.track);setInterval(schedule,80)
}
function volume(){if(!ac)return;for(let [n,v] of [[bgm,opt.music*1.65],[env,opt.fx],[rain,awake()?.0:state.room===6?.075:.021]])n.gain.setTargetAtTime(opt.mute?0:v,ac.currentTime,opt.mute?.016:.08)}
let disks=new Map(),playingDisc=-1
function disc(i){
 if(!ac)return
 if(track===-2&&playingDisc===i){if(disks.get(i)?.audio.paused)disks.get(i).audio.play().catch(()=>{});channel.gain.setTargetAtTime(.77,ac.currentTime,.25);return}
 let old=channel,oldDisc=disks.get(playingDisc)
 if(old){old.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(()=>{if(oldDisc){if(channel!==old)oldDisc.audio.pause()}else old.disconnect()},2600)}
 if(!disks.has(i)){
 let audio=new Audio(tracks[i][6]);audio.loop=true
 let bus=gain(bgm,0),trim=[3.6,1.45,1.85,1.39,.68,.94,2.7,1.22,1.54,.32,.91][i];ac.createMediaElementSource(audio).connect(gain(bus,trim))
 disks.set(i,{audio,bus})
 }
 let rec=disks.get(i);channel=rec.bus;track=-2;playingDisc=i
 rec.audio.play().catch(()=>{if(playingDisc===i)$('songStatus')&&($('songStatus').textContent='无法播放 · 请点曲名重试')})
 channel.gain.setTargetAtTime(.77,ac.currentTime,.45)
}
function music(i){
 if(i!==4)return disc(i)
 if(playingDisc>=0){let prior=disks.get(playingDisc);prior.bus.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(()=>{if(channel!==prior.bus)prior.audio.pause()},2600);playingDisc=-1;channel=null}
 if(!ac||track===i)return
 if(channel){let old=channel;old.gain.setTargetAtTime(0,ac.currentTime,.52);setTimeout(()=>old.disconnect(),4200)}
 track=i;channel=gain(bgm,0);channel.connect(wet);channel.gain.setTargetAtTime(1,ac.currentTime,1)
 index=0;epoch=ac.currentTime+.06;stepDur=60/[53,69,55,56,66][i]/960;schedule()
}
const clocks=scores.map((seq,i)=>{
 let times=[0],beat=[4,3,3,4,4.5][i],end=seq.at(-1)[0]/960,elapsed=0
 for(let k=1;k<=Math.ceil((end+12)*12);k++){
 let q=k/12,bar=q/beat,phrase=bar/4%1
 let rubato=1+.025*Math.cos(bar*1.57)+.065*phrase**6+.013*Math.sin(q*2.7)
 if(i===4)rubato*=bar<26?1.12:bar<36?.91:bar<42?.78:bar<50?.94:1.13
 if(i===3&&bar>16&&bar<19)rubato*=.89
 if(q>end-5)rubato+=.44*((q-end+5)/5)**2
 elapsed+=rubato*80;times.push(elapsed)
 }
 return n=>{let j=Math.floor(n/80),f=n/80-j;return times[j]+(times[j+1]-times[j])*f}
})
function schedule(){
 if(track<0||ac.state!=='running')return
 let seq=scores[track]
 for(;;){
 let [tick,n,v,d]=seq[index],start=epoch+clocks[track](tick)*stepDur
 if(start>ac.currentTime+.35)return
 let q=tick/960,f=440*2**((n-69)/12)
 if(start>=ac.currentTime-.05&&!opt.mute){
 let t=Math.max(ac.currentTime,start+.013*Math.sin(q*1.4)+Math.random()*.008)
 let swell=track===4?(q<115?.69:q<211?1.18:.78):track===0?(q<48?.83:q<160?1.06:.92):1
 let strength=swell*(.079+.014*Math.sin(q*.41)+.01*Math.cos(q*.16))*(v/105)**.65*(n>66?1.13:n<48?.76:.84)*(d>=700?1.13:.88)
 let pedal=[2,3,1,1,1.5][track],release=Math.ceil((q+.01)/pedal)*pedal-q
 let hold=Math.min(6,Math.max(d*stepDur+.24,release*960*stepDur*.86))
 strike(n,f,t,hold,strength)

 }
 if(++index===seq.length){index=0;epoch=start+d*stepDur+3}
 }
}
function fx(f=800,len=.08,v=.12,tone=false,delay=0){
 if(!ac)return
 let t=ac.currentTime+delay,s=tone?ac.createOscillator():ac.createBufferSource(),g=gain(env,0),b=ac.createBiquadFilter()
 if(tone){s.frequency.value=f;s.connect(g)}else{s.buffer=noise;b.type='bandpass';b.frequency.value=f;s.connect(b);b.connect(g)}
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.start(t);s.stop(t+len)
}
function keysound(){for(let i=0;i<5;i++)fx(1300+Math.random()*1800,.065,.085,false,i*.09)}
function bell(){[784,1569,2312].forEach((f,i)=>fx(f,1.4,.064/(i+1),true))}


// Modal string bank. The felt attack and the sustained string decay separately.
function strike(n,f,t,hold,strength,bus=channel){
 const pan=ac.createStereoPanner()
 pan.pan.value=Math.max(-.42,Math.min(.42,(n-60)*.014))
 pan.connect(bus)
 let dynamics=Math.min(1.45,strength/.075)
 let stretch=.00009+.00033*Math.pow(2,(n-72)/13)+.00013*Math.max(0,39-n)/12
 let tail=Math.max(.56,2.1*Math.pow(.5,(n-40)/40))
 let partials=[1,.61,.38,.245,.144,.082,.041,.018,.024,.044,.038,.023,.012,.008]
 function string(hz,level,decay,attack){
  let s=ac.createOscillator(),amp=gain(pan,0),g=amp.gain
  s.frequency.value=hz
  let end=Math.min(hold,7*decay)
  g.setValueAtTime(0,t)
  g.linearRampToValueAtTime(level,t+attack)
  g.exponentialRampToValueAtTime(level*.68,t+.075)
  g.exponentialRampToValueAtTime(Math.max(.0000001,level*.68*Math.exp(-(end-.075)/decay)),t+end)
  g.setTargetAtTime(0,t+end+.001,Math.min(.23,decay*.25))
  s.connect(amp);s.start(t);s.stop(t+end+1.25)
 }
 for(let k=1;k<=partials.length;k++){
  let hz=f*k*Math.sqrt((1+stretch*k*k)/(1+stretch))
  if(hz>8800)break
  let board=1+.14*Math.sin(hz*.027)+.085*Math.cos(hz*.009)
  let level=strength*partials[k-1]*board*(k===1?1:Math.pow(dynamics,.55))*Math.min(1,2700/hz)
  let decay=tail/(1+.24*(k-1)**1.37),atk=.002+Math.min(.009,.98/hz)
  if(k<=3&&n>34){
   string(hz*.9994,level*.56,decay,atk)
   string(hz*1.00073,level*.44,decay*.81,atk+.0009)
  }else string(hz,level,decay,atk)
 }
 let hammer=ac.createBufferSource(),filter=ac.createBiquadFilter(),amp=gain(pan,0)
 hammer.buffer=noise;filter.type='bandpass';filter.frequency.value=Math.min(3500,530+f*2.7);filter.Q.value=1.6
 hammer.connect(filter);filter.connect(amp)
 amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(strength*.32,t+.002);amp.gain.exponentialRampToValueAtTime(.00001,t+.052)
 hammer.start(t,Math.random());hammer.stop(t+.055)
}
