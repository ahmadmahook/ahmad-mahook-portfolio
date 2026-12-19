const $=s=>document.querySelector(s)
const root=document.documentElement
const read=k=>{try{return localStorage.getItem(k)}catch{}}
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
const scheme=matchMedia('(prefers-color-scheme:dark)')
function theme(){
 const dark=root.dataset.theme?root.dataset.theme==='dark':scheme.matches
 $('#theme svg').style.display=dark?'none':'block'
 $('#theme svg:last-child').style.display=dark?'block':'none'
 const label='Switch to '+(dark?'light':'dark')+' mode'
 $('#theme').dataset.tip=label
 $('#theme').setAttribute('aria-label',label)
 $('#theme').onclick=()=>{
  root.dataset.theme=dark?'light':'dark'
  save('theme',root.dataset.theme)
  theme()
 }
}
theme()
scheme.onchange=theme
function scrollState(){$('#up').hidden=scrollY<350}
addEventListener('scroll',scrollState,{passive:true})
scrollState()
for(const b of document.querySelectorAll('[data-copy]')){
 b.onclick=async()=>{
  const s=b.nextElementSibling
  try{await navigator.clipboard.writeText(b.dataset.copy);s.textContent='Copied'}
  catch{s.textContent=b.dataset.copy}
  setTimeout(()=>s.textContent='',3500)
 }
}
for(const row of document.querySelectorAll('.row')){
 const card=row.querySelector('.preview')
 row.onpointermove=e=>{
  if(getComputedStyle(card).position!=='fixed')return
  const x=Math.min(innerWidth-324,e.clientX+22)
  const y=Math.max(20,Math.min(innerHeight-card.offsetHeight-24,e.clientY+16))
  card.style.transform='translate('+x+'px,'+y+'px) rotate(-4deg)'
 }
}
const form=$('form')
if(form){
 const fallback=$('#fallback'), send=$('form button'), status=$('form [role]')
 fallback.hidden=!!form.dataset.key
 if(!form.dataset.key)send.firstChild.textContent='Open email app '
 form.onsubmit=async e=>{
  e.preventDefault()
  const {email,message,botcheck}=form.elements
  if(botcheck.checked)return
  if(!email.validity.valid||!email.value.split('@').pop().includes('.')){
   status.textContent='That email doesn’t look right.'
   return email.focus()
  }
  if(!message.value.trim()){
   status.textContent='Please add a message.'
   return message.focus()
  }
  if(!form.dataset.key){
   location.href=fallback.href+'?subject=Portfolio&body='+encodeURIComponent(message.value+'\n'+email.value)
   status.textContent='Send the draft in your email app, or email me directly.'
   return
  }
  send.disabled=true
  status.textContent='Sending…'
  const data=new FormData(form)
  data.set('access_key',form.dataset.key)
  try{
   const r=await fetch('https://api.web3forms.com/submit',{method:'POST',body:data,signal:AbortSignal.timeout(15000)})
   if(!r.ok||!(await r.json()).success)throw Error()
   status.textContent='Thanks! Your message was sent.'
   fallback.hidden=true
   form.reset()
  }catch{
   status.textContent='I couldn’t receive that. Try again or email me directly.'
   fallback.hidden=false
  }finally{send.disabled=false}
 }
}
addEventListener('load',async()=>{
 const id=root.dataset.clarity
 if(id){
  const notice=$('#cookies')
  $('#privacy').hidden=false
  $('#privacy').onclick=()=>notice.hidden=false
  notice.hidden=!!read('analytics')
  function load(){
   if(window.clarity)return
   window.clarity=function(){(clarity.q=clarity.q||[]).push(arguments)}
   const script=document.createElement('script')
   script.async=true
   script.src='https://www.clarity.ms/tag/'+id
   document.head.append(script)
  }
  if(read('analytics')==='yes')load()
  notice.firstElementChild.onclick=()=>{
   save('analytics','no')
   notice.hidden=true
   if(window.clarity){clarity('consent',false);location.reload()}
  }
  notice.lastElementChild.onclick=()=>{save('analytics','yes');notice.hidden=true;load()}
 }
 const rating=$('#rating')
 if(!rating)return
 try{
  let cache=JSON.parse(read('chess')||'null')
  if(!cache||Date.now()-cache.time>3600000){
   const r=await fetch('https://api.chess.com/pub/player/ahmadmahook/stats')
   if(!r.ok)return
   const stats=await r.json()
   const mode=['rapid','blitz','bullet','daily'].find(m=>stats['chess_'+m]?.last?.rating)
   if(!mode)return
   cache={time:Date.now(),text:mode+' · '+stats['chess_'+mode].last.rating}
   save('chess',JSON.stringify(cache))
  }
  rating.textContent=cache.text
 }catch{}
})
