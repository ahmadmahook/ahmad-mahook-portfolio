const one=s=>document.querySelector(s)
const html=document.documentElement
const get=k=>{try{return localStorage.getItem(k)}catch{}}
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const system=matchMedia('(prefers-color-scheme:dark)')
function sync(){
 const night=html.dataset.mode?html.dataset.mode==='dark':system.matches
 theme.dataset.tip=night?'Light mode':'Dark mode'
 theme.setAttribute('aria-label','Dark mode')
 theme.setAttribute('aria-pressed',String(night))
}
const theme=one('#theme')
theme.onclick=()=>{
 html.dataset.mode=theme.getAttribute('aria-pressed')==='true'?'light':'dark'
 set('mode',html.dataset.mode)
 sync()
}
system.onchange=sync
sync()
one('#copy').onclick=async function(){
 const out=one('output')
 try{await navigator.clipboard.writeText(this.dataset.email);out.value='Copied'}
 catch{out.value=this.dataset.email}
 setTimeout(()=>out.value='',3000)
}
const up=one('#up')
const rail=one('.rail')
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
let distance=0
let frame=0
function updateScroll(){
 frame=0
 up.hidden=scrollY<Math.min(innerHeight*.9,html.scrollHeight-innerHeight)||scrollY<1
 if(!rail||reduce.matches)return
 const t=Math.min(1,Math.max(0,scrollY/distance))
 const value=Math.round(100*(1-t))+'%'
 const counter=rail.querySelector('span')
 if(counter.textContent!==value)counter.textContent=value
 if(!CSS.supports('animation-timeline:scroll()')){
  rail.style.setProperty('--loose',1-t)
  rail.style.setProperty('--visibility',Math.max(.09,1-5*t,5*t-4))
 }
}
function arrange(){
 rail.classList.remove('moving')
 if(reduce.matches){
  rail.querySelector('span').textContent='0%'
  return
 }
 const portrait=one('.portrait').getBoundingClientRect()
 const band=rail.getBoundingClientRect()
 distance=Math.max(1,band.top+scrollY)
 const parts=[...rail.querySelectorAll('svg')]
 const boxes=parts.map(el=>el.getBoundingClientRect())
 parts.forEach((el,i)=>{
  const box=boxes[i]
  const x=+el.style.getPropertyValue('--x')
  el.style.setProperty('--dx',band.left+band.width*x/100-box.left-box.width/2+'px')
  el.style.setProperty('--dy',portrait.top+portrait.height/2-box.top-box.height/2+'px')
 })
 rail.style.setProperty('--distance',distance+'px')
 rail.classList.add('moving')
 updateScroll()
}
if(rail){
 new ResizeObserver(arrange).observe(one('.intro'))
 reduce.addEventListener('change',arrange)
 arrange()
}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(updateScroll)},{passive:true})
addEventListener('resize',()=>rail?arrange():updateScroll())
updateScroll()
const chess=one('.chessdotcom')
if(chess)addEventListener('load',async()=>{
 try{
  let saved=JSON.parse(get('chessProfile')||'null')
  if(!saved||Date.now()-saved.time>3600000){
   const [user,stats]=await Promise.all(['','/stats'].map(async path=>{
    const response=await fetch('https://api.chess.com/pub/player/ahmadmahook'+path,{signal:AbortSignal.timeout(6000)})
    if(!response.ok)throw Error()
    return response.json()
   }))
   const ratings=['Rapid','Blitz','Bullet','Daily'].flatMap(mode=>{
    const score=stats['chess_'+mode.toLowerCase()]?.last?.rating
    return score?[mode+' '+score]:[]
   })
   saved={time:Date.now(),avatar:user.avatar,text:ratings.join(' · ')}
   set('chessProfile',JSON.stringify(saved))
  }
  if(saved.text)one('.chessdotcom p').textContent=saved.text
  if(saved.avatar?.startsWith('https://')){
   const img=new Image(34,34)
   img.alt=''
   img.onload=()=>chess.querySelector('div').append(img)
   img.src=saved.avatar
  }
 }catch{}
})
