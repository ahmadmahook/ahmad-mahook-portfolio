const one=s=>document.querySelector(s)
const html=document.documentElement
const get=k=>{try{return localStorage.getItem(k)}catch{}}
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const system=matchMedia('(prefers-color-scheme:dark)')
function sync(){
 const night=html.dataset.mode?html.dataset.mode==='dark':system.matches
 const button=one('#theme')

 button.dataset.tip=night?'Light mode':'Dark mode'
 button.setAttribute('aria-label',button.dataset.tip)
 button.onclick=()=>{
  const apply=()=>{
   html.dataset.mode=night?'light':'dark'
   set('mode',html.dataset.mode)
   sync()
  }
  if(document.startViewTransition)document.startViewTransition(apply)
  else apply()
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
const form=one('form')
if(form)form.onsubmit=async e=>{
 e.preventDefault()
 const {email,message,botcheck}=form.elements
 const report=one('form [role]'),send=one('form button'),link=one('#direct')
 if(botcheck.checked||send.disabled)return
 if(!email.validity.valid||!/.+@.+\..+/.test(email.value)){
  report.textContent='That email doesn’t look right.'
  return email.focus()
 }
 if(!message.value.trim()){
  report.textContent='Please add a message.'
  return message.focus()
 }
 if(!form.dataset.key){
  report.textContent='Send the draft in your email app or email me directly.'
  location.href=link.href+'?subject=Portfolio&body='+encodeURIComponent(message.value+'\n'+email.value)
  return
 }
 const data=new FormData(form)
 data.set('access_key',form.dataset.key)
 send.disabled=true
 report.textContent='Sending…'
 try{
  const r=await fetch('https://api.web3forms.com/submit',{method:'POST',body:data,signal:AbortSignal.timeout(15000)})
  if(!r.ok||!(await r.json()).success)throw Error()
  form.reset()
  report.textContent='Thanks! Your message was sent.'
  link.hidden=true
 }catch{
  report.textContent='Your message didn’t go through. Try again or email me directly.'
  link.hidden=false
 }finally{send.disabled=false}
}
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
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   target.classList.add('entered')
   observer.unobserve(target)
  }
 },{rootMargin:'0px 0px -4%'})
 document.querySelectorAll('.traits article,.project,.art,.split,.profile-grid article,.story,.contact,.closing').forEach(el=>observer.observe(el))
}
