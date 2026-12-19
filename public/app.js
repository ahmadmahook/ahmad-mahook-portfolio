const one=s=>document.querySelector(s)
const html=document.documentElement
const get=k=>{try{return localStorage.getItem(k)}catch{}}
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const system=matchMedia('(prefers-color-scheme:dark)')
function sync(){
 const night=html.dataset.mode?html.dataset.mode==='dark':system.matches
 const button=one('#theme')
 button.firstElementChild.style.display=night?'none':'block'
 button.lastElementChild.style.display=night?'block':'none'
 button.dataset.tip=night?'Light mode':'Dark mode'
 button.setAttribute('aria-label',button.dataset.tip)
 button.onclick=()=>{
  html.dataset.mode=night?'light':'dark'
  set('mode',html.dataset.mode)
  sync()
 }
}
system.onchange=sync
sync()
one('#copy').onclick=async function(){
 const out=one('output')
 try{await navigator.clipboard.writeText(this.dataset.email);out.value='Copied'}
 catch{out.value=this.dataset.email}
 setTimeout(()=>out.value='',3000)
}
const toggleTop=()=>one('#up').hidden=scrollY<320
addEventListener('scroll',toggleTop,{passive:true})
toggleTop()
addEventListener('load',()=>{
 const id=html.dataset.analytics
 if(!id)return
 const notice=one('#notice')
 one('#privacy').hidden=false
 one('#privacy').onclick=()=>notice.hidden=false
 notice.hidden=!!get('consent')
 function start(){
  if(window.clarity)return
  window.clarity=function(){(clarity.q=clarity.q||[]).push(arguments)}
  const script=document.createElement('script')
  script.async=true
  script.src='https://www.clarity.ms/tag/'+id
  document.head.append(script)
 }
 if(get('consent')==='yes')start()
 one('#notice button').onclick=()=>{
  set('consent','no')
  notice.hidden=true
  if(window.clarity){clarity('consent',false);location.reload()}
 }
 one('#notice .pill').onclick=()=>{set('consent','yes');notice.hidden=true;start()}
})