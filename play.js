const kits={
Cinematic:'Sub Boom|War Drum|Taiko|Odaiko|Epic Tom|Battle Snare|Drum Army|Titan Hit',
Studio:'Kick|Snare|Floor Tom|Mid Tom|High Tom|Piccolo|Deep Kick|Fat Snare',
World:'Low Bongo|High Bongo|Tumba|Conga|Djembe|Darbuka|Bodhrán|Tabla',
Orchestral:'Bass Timpani|Low Timpani|Mid Timpani|High Timpani|Bass Drum|Field Drum|Side Drum|Gran Cassa',
Electronic:'808 Kick|909 Kick|Hard Kick|Synth Snare|Low Tom|Mid Tom|High Tom|Sub Kick'}
const keys='ASDFJKL;',ctx=new AudioContext({latencyHint:'interactive'}),gain=ctx.createGain(),lim=ctx.createDynamicsCompressor()
gain.connect(lim).connect(ctx.destination)
let bank=0,last=80
vol.oninput=()=>{gain.gain.value=vol.value/110;waves.style.display=+vol.value?'':'none';mute.ariaLabel=+vol.value?'Mute':'Unmute'}
vol.oninput()
mute.onclick=()=>{if(+vol.value){last=vol.value;vol.value=0}else vol.value=last;vol.oninput()}
const sounds={},load=i=>sounds[i]??=fetch(i+'.mp3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b))
function hit(i){
 ctx.resume()
 load(i===8?'meow':bank*8+i).then(buffer=>{let src=ctx.createBufferSource();src.buffer=buffer;src.connect(gain);src.start()})
 let el=i===8?space:pads.children[i]
 el.classList.add('hit');clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove('hit'),125)
 if(i===8){mouth.setAttribute('visibility','visible');clearTimeout(mouth.timer);mouth.timer=setTimeout(()=>mouth.setAttribute('visibility','hidden'),470)}
 else{let arm=i<4?left:right;arm.style.transformOrigin='295px 186px';arm.animate([{transform:'rotate(-48deg)'},{transform:'rotate(-48deg)',offset:.25},{transform:'rotate(0)'}],175)}
}
function bind(el,i){el.onpointerdown=e=>{if(!e.button)hit(i)};el.onclick=e=>{if(!e.detail)hit(i)}}
bind(space,8);load('meow')
const nav=document.querySelector('nav')
Object.entries(kits).forEach(([name,list],j)=>{
 let btn=document.createElement('button');nav.append(btn);btn.textContent=name
 btn.onclick=()=>{
 bank=j;Array.from(nav.children).forEach(b=>b.setAttribute('aria-pressed',b===btn))
 pads.replaceChildren()
 list.split('|').forEach((label,i)=>{let p=document.createElement('button');p.className='pad';p.innerHTML='<b>'+keys[i]+'</b>'+label;bind(p,i);pads.append(p);load(j*8+i)})
 }
})
nav.firstChild.click()
onkeydown=e=>{if(e.ctrlKey||e.altKey||e.metaKey)return
 let i=e.code==='Space'?8:e.code==='Semicolon'?7:keys.indexOf(e.key.toUpperCase())
 if(i>=0){e.preventDefault();if(!e.repeat)hit(i)}}
