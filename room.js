const clock=document.querySelector('time')
function tick(){
 clock.textContent='VN · '+new Date().toLocaleTimeString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit',second:'2-digit'})
}
tick()
setInterval(tick,1000)
const claw=document.querySelector('.claw'), treats=[...document.querySelectorAll('.treat')]
const statusText=document.querySelector('[role=status]'), score=document.querySelector('output'), reset=document.querySelector('.hint button')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const pause=ms=>new Promise(done=>setTimeout(done,reduced.matches?0:ms))
let busy=false, count=0
for(const item of treats){
 function aim(){
  if(!busy)claw.style.left=item.offsetLeft+'px'
 }
 item.onpointerenter=aim
 item.onfocus=aim
 item.onclick=async()=>{
  if(busy)return
  aim()
  busy=true
  await pause(360)
  claw.style.top=item.offsetTop-claw.offsetWidth*.93+'px'
  await pause(500)
  claw.classList.add('closed')
  sprinkle(item.offsetLeft,item.offsetTop,14)
  await pause(200)
  const duration=reduced.matches?0:540
  const lift={duration,easing:'ease-in',fill:'forwards'}
  const distance=-item.offsetTop-item.offsetHeight
  const animations=[claw,item].map(el=>el.animate([{translate:'0 0'},{translate:'0 '+distance+'px'}],lift))
  await Promise.all(animations.map(a=>a.finished))
  item.hidden=true
  claw.style.transition='none'
  claw.style.top='-80px'
  animations.forEach(a=>a.cancel())
  void claw.offsetTop
  claw.style.transition=''
  claw.classList.remove('closed')
  claw.style.top=''
  score.textContent=++count+' / 3'
  statusText.textContent=['','Sweet catch!','One more to go!','A full box! ♡'][count]
  reset.hidden=count!==3
  if(count===3) sprinkle(arcade.clientWidth/2,arcade.clientHeight*.62,54)
  busy=false

 }
}
reset.onclick=()=>{
 treats.forEach(item=>item.hidden=false)
 reset.hidden=true
 count=0
 score.textContent='0 / 3'
 statusText.textContent='Tap a donut to grab it'
 claw.style.left=''
}

const arcade=document.querySelector('#arcade')
const sky=arcade.querySelector('.sky')
const colors=['#f3a348','#ff869c','#9fc680','#77bedf']
const stars=[[14,19],[32,28],[68,18],[83,34],[52,44],[12,61],[74,73],[57,63],[22,78],[88,58],[63,33],[37,53]]
stars.forEach(([x,y],i)=>{
 const star=document.createElement('i')
 star.style.cssText=`left:${x}%;top:${y}%;color:${colors[i%4]};animation-delay:-${i*.63}s`
 sky.append(star)
})
function sprinkle(x,y,total){
 if(reduced.matches)return
 for(let i=0;i<total;i++){
  const bit=document.createElement('i')
  const angle=Math.PI*2*i/total
  const r=(total>20?arcade.clientWidth*.52:90)*(.5+Math.random()*.5)
  const dx=Math.cos(angle)*r, dy=Math.sin(angle)*r*.74
  bit.className='sprinkle'
  bit.style.cssText=`left:${x}px;top:${y}px;background:${colors[i%4]}`
  sky.append(bit)
  bit.animate([
   {transform:'scale(.3)',opacity:1},
   {transform:`translate(${dx*.8}px,${dy*.8-30}px) rotate(170deg)`,opacity:1,offset:.45},
   {transform:`translate(${dx}px,${dy+60}px) rotate(400deg)`,opacity:0}
  ],{duration:550+Math.random()*420,easing:'ease-out'}).onfinish=()=>bit.remove()
 }
}
arcade.addEventListener('pointermove',event=>{
 if(reduced.matches || event.pointerType!=='mouse')return
 const box=arcade.getBoundingClientRect()
 sky.style.setProperty('--x',event.clientX-box.left+'px')
 sky.style.setProperty('--y',event.clientY-box.top+'px')
})
document.querySelector('p a').onclick=()=>{
 if(!reduced.matches) treats.forEach((item,i)=>item.animate([{scale:1},{scale:1.16},{scale:1}],{duration:480,delay:250+i*120}))
}

// Keep the short bird call independent of the music toggle.
const bird=document.querySelector('.bird')
let birdAudio
bird.onclick=async()=>{
 if(bird.classList.contains('singing'))return
 bird.classList.add('singing')
 setTimeout(()=>bird.classList.remove('singing'),800)
 if(!window.AudioContext)return
 birdAudio??=new AudioContext()
 await birdAudio.resume()
 const now=birdAudio.currentTime
 for(const [delay,low,peak,end] of [[0,1850,3280,2480],[.26,2110,3650,2150]]){
  const osc=birdAudio.createOscillator(), volume=birdAudio.createGain()
  const t=now+delay
  osc.frequency.setValueAtTime(low,t)
  osc.frequency.exponentialRampToValueAtTime(peak,t+.066)
  osc.frequency.exponentialRampToValueAtTime(end,t+.145)
  volume.gain.setValueAtTime(0,t)
  volume.gain.linearRampToValueAtTime(.037,t+.018)
  volume.gain.exponentialRampToValueAtTime(.0001,t+.16)
  osc.connect(volume).connect(birdAudio.destination)
  osc.start(t)
  osc.stop(t+.17)
 }
}

const portrait=document.querySelector('.portrait')
let helloTimer
portrait.onclick=()=>{
 clearTimeout(helloTimer)
 portrait.classList.remove('happy')
 void portrait.offsetWidth
 portrait.classList.add('happy')
 helloTimer=setTimeout(()=>portrait.classList.remove('happy'),1050)
}
