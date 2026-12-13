// A quiet, looping electric piano phrase. Audio starts only on request.
const button = document.querySelector('button[aria-pressed]')
let context, timer
function phrase(){
  const start = context.currentTime
  const notes = [64,71,74,78,76,74,71,null,60,67,71,74,79,76,74,null,55,62,69,71,74,71,69,null,62,66,69,76,74,69,66,null]
  notes.forEach((note,i)=>{
    if(!note) return
    const t=start+i*.42, tone=context.createOscillator(), gain=context.createGain()
    tone.frequency.value=440*2**((note-69)/12)
    gain.gain.setValueAtTime(0,t)
    gain.gain.linearRampToValueAtTime(.065,t+.025)
    gain.gain.exponentialRampToValueAtTime(.0001,t+2.4)
    tone.connect(gain).connect(context.destination)
    tone.start(t)
    tone.stop(t+2.5)
  })
  timer=setTimeout(phrase,notes.length*420)
}
button.onclick=()=>{
  if(context){
    clearTimeout(timer)
    context.close()
    context=null
  }else{
    context=new AudioContext()
    phrase()
  }
  button.setAttribute('aria-pressed',String(!!context))
  const en=document.documentElement.lang==='en'
  button.querySelector('b').textContent=en?(context?'Music on':'Music off'):(context?'Nhạc bật':'Nhạc tắt')
}
