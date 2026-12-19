import fs from 'node:fs'
import sharp from 'sharp'
import {socials,email,projects,interests,qualities,quotes} from './content.mjs'
const base=(process.env.SITE_URL||'https://ahmadmahook.github.io/ahmad-mahook-portfolio').replace(/\/$/,'')+'/'
fs.cpSync('public','dist',{recursive:true,filter:file=>!/(body\.woff2|display\.woff2|runde\.txt)$/.test(file)})
fs.copyFileSync('node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2','dist/inter-tight.woff2')
fs.copyFileSync('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2','dist/mono.woff2')
for(const dir of ['@fontsource-variable/inter-tight','@fontsource/jetbrains-mono','@phosphor-icons/core'])fs.copyFileSync('node_modules/'+dir+'/LICENSE','dist/'+dir.split('/')[1]+'.txt')
await sharp('public/portrait.jpg').resize(288).webp({quality:88}).toFile('dist/portrait.webp')
await sharp('public/logo.svg').resize(96).png().toFile('dist/mark.png')
const read=f=>fs.readFileSync(f,'utf8')
const icon=n=>read(`node_modules/@phosphor-icons/core/assets/light/${n}-light.svg`).replace('<svg','<svg aria-hidden="true"')
const brand=n=>read(`node_modules/simple-icons/icons/${n}.svg`).replace(/<title>.*?<\/title>/,'').replace('<svg','<svg aria-hidden="true" fill="currentColor"')
const label=t=>`aria-label="${t}" data-tip="${t}"`
const download=`<a class="pill" download href="Ahmad-Mahook-CV.pdf" ${label('Download CV')}>${icon('download-simple')}<span>Download CV</span></a>`
const links=socials.map(([name,,href])=>`<a href="${href}" class="${name}" ${label(name)}>${name==='Email'?icon('envelope-simple'):brand(name.toLowerCase())}</a>`).join('')
const logo='<a class="logo" aria-label="Ahmad Mahook home" href="./"><img src="mark.png" width="34" height="34" alt=""><span>Ahmad Mahook</span></a>'
import {extraSections} from './content.mjs'
const stories=sections=>sections.map(s=>`<section class="story"><h2>${s.title}</h2><p>${s.text}</p>${s.image?`<img width="${s.image.width}" height="${s.image.height}" loading="lazy" src="${s.image.src}" alt="${s.image.alt}">`:''}</section>`).join('')
function page(id,title,body,description='Ahmad Mahook, product designer.'){
 const nav=['Home','Projects','About'].map((name,i)=>{
 const path=i?name.toLowerCase():'index'
 return `<a href="${path}.html" ${id===path||i===1&&projects.some(p=>p.id===id)?'aria-current="page"':''}>${name}</a>`
 }).join('')
 fs.writeFileSync('dist/'+id+'.html',`<!doctype html>
<html lang="en" data-analytics="${process.env.CLARITY_ID||''}"><head><meta charset="utf-8">
${id==='404'?`<base href="${base}">`:''}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | Ahmad Mahook</title><meta name="description" content="${description}">
<meta property="og:title" content="${title} | Ahmad Mahook"><meta property="og:image" content="${base}share.jpg"><meta property="og:description" content="${description}"><meta property="og:type" content="website"><meta property="og:url" content="${base}${id}.html"><meta name="twitter:card" content="summary_large_image">
<script>try{document.documentElement.dataset.mode=localStorage.mode||''}catch{}</script>
<link rel="preload" href="inter-tight.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="mark.png"><link rel="stylesheet" href="style.css"><script defer src="app.js"></script></head>
<body id="top"><a class="skip" href="#main">Skip to content</a>
<header>${logo}<nav>${nav}</nav>${download}<button id="theme" ${label('Switch theme')}><svg aria-hidden="true" viewBox="0 0 24 24"><defs><clipPath id="disc"><circle cx="12" cy="12" r="9"/></clipPath></defs><circle cx="12" cy="12" r="10" fill="currentColor"/><g clip-path="url(#disc)"><circle class="phase" cx="12" cy="12" r="9"/></g></svg></button></header>
<main id="main">${body}${stories(extraSections[id]||[])}</main>
<footer>${logo}<p>Zero to one, by me. Still getting better.</p><div class="social">${links}<button id="copy" data-email="${email}" ${label('Copy email')}>${icon('copy')}</button><output></output></div>
<button id="privacy" hidden>Cookies</button></footer>
<a hidden id="up" href="#top" ${label('Back to top')}>${icon('arrow-up')}</a>
<aside hidden id="notice" class="card">Allow Microsoft Clarity cookies and session recordings to help me improve this site?<div><button>Decline</button><button class="pill">Allow</button></div></aside></body></html>`)
}
await sharp('public/portrait.jpg').resize(630).extend({left:570,background:'#dfe4ef'}).composite([{input:await sharp('dist/mark.png').resize(64).png().toBuffer(),left:48,top:165},{input:Buffer.from('<svg width="570" height="630"><g font-family="sans-serif" fill="#1c2333"><text x="48" y="320" font-size="59">Ahmad Mahook</text><text x="50" y="378" font-size="34">Product designer</text></g></svg>'),left:0,top:0}]).jpeg().toFile('dist/share.jpg')
page('404','Page missing','<section class="hero"><h1>This page has moved or doesn’t exist.</h1><a class="pill" href="./">Back home</a></section>')

import {home} from './content.mjs'
function drawing(id){
 const paths={
  path:'M7 45H23V34H39V23H55V12H73 M9 32Q12 11 41 10L50 10 M44 4L50 10 44 16',
  'magnifying-glass':'M14 15L31 5 48 15V35L31 45 14 35Z M60 26A15 15 0 1 1 30 26A15 15 0 1 1 60 26 M56 37L70 51',
  flask:'M10 28L30 18 50 28 30 39Z M10 28V40L30 51 50 40V28 M30 39V51 M39 12L55 4 71 12 55 20Z M55 20V26'
 }
 return `<svg aria-hidden="true" viewBox="0 0 80 56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`
}
const artwork={
 assembly:`<div class="sheet">${icon('clipboard-text')}<i></i><i></i><i></i></div><div class="connector">${icon('arrow-right')}</div><div class="panel"><b>Assembly line</b><div class="progress"><i></i><i></i><i></i></div>${['Assembly','Inspection','Packing'].map((s,i)=>`<div>${icon(i===2?'circle':'check-circle')} ${s}</div>`).join('')}</div>`,
 clarix:`<div class="chip">${icon('chat-circle')} 8 messages</div><div class="chip">${icon('calendar')} Standup</div><div class="panel timer">${icon('moon-stars')}<b>25:00</b><span class="dial"></span>Focus time</div>`,
 relooq:`<div class="panel queue"><b>Call queue</b><div class="bars">${[6,12,8,18,10,22,12,6,10,16,8,4].map(h=>`<span style="height:${h}px"></span>`).join('')}</div>${['In call','Waiting','Waiting'].map((s,i)=>`<div>${icon('phone')}<i></i><time>00:${12+i*7}</time><span>${s}</span></div>`).join('')}</div>`
}
const visual=p=>`<div aria-hidden="true" class="art ${p.visual||p.id}">${artwork[p.visual||p.id]||icon('squares-four')}</div>`
const tags=p=>`<div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>`
const cards=projects.map(p=>`<a class="card project" href="${p.id}.html">${visual(p)}<div><small>${p.year}</small>${icon('arrow-up-right')}<h3>${p.name} — ${p.subtitle}</h3>${p.line}<p>${p.summary}</p>${tags(p)}</div></a>`).join('')+
 '<div class="empty">'+`<div>${icon('folder-dashed')} Coming soon</div>`.repeat(2)+'</div>'
const key=process.env.WEB3FORMS_KEY||''
const contact=`<section class="contact"><h2>${home.prompt}</h2>
<form class="card" data-key="${key}" novalidate>
<label>Your email<input type="email" name="email" autocomplete="email" spellcheck="false" placeholder="you@example.com…" required></label>
<label>Message<textarea name="message" placeholder="What’s on your mind…" required></textarea></label>
<input hidden name="botcheck" type="checkbox">
<button class="pill">${key?'Send message':'Open email app'} ${icon('paper-plane-tilt')}</button>
<div role="status"></div><a id="direct" href="mailto:${email}" ${key?'hidden':''}>${email}</a></form></section>`
page('index','Product designer',`<section class="hero intro"><img src="portrait.webp" alt="Ahmad Mahook" width="128" height="128" fetchpriority="high"><h1>${home.title}</h1><p>${home.bio}</p>${download}<div>${home.line}</div></section>
<section class="traits">${qualities.map(([i,title,text])=>`<article class="card">${drawing(i)}<h2>${title}</h2><p>${text}</p></article>`).join('')}</section>
<section class="work"><h2>Selected projects</h2>${cards}</section>
${quotes.length?'<section><h2>Testimonials</h2>'+quotes.map(([q,a])=>`<blockquote>${q}<cite>${a}</cite></blockquote>`).join('')+'</section>':''}${contact}`)
page('projects','Projects',`<div class="hero"><h1>Projects</h1></div><section aria-label="Selected projects">${cards.replaceAll('h3>','h2>')}</section>`,'Explore my design work in manufacturing, productivity and customer service.')
projects.forEach((p,i)=>{
 const adjacent=(n,t)=>`<a href="${n.id}.html">${t} · ${n.name}</a>`
 page(p.id,p.name+' — '+p.subtitle,`<section class="hero"><small>${p.year}</small><h1>${p.name} — ${p.subtitle}</h1><p>${p.summary}</p>${tags(p)}</section>${visual(p)}
 ${stories(p.sections||[])||'<p class="pending">Full case study coming soon.</p>'}
 <div class="next">${adjacent(projects.at(i-1),'Previous')}${adjacent(projects[(i+1)%projects.length],'Next')}</div>`,p.summary)
})

import {about,profiles} from './content.mjs'
async function diary(){
 try{
  const response=await fetch(interests[2][1]+'rss/',{signal:AbortSignal.timeout(5000)})
  if(!response.ok)return ''
  const feed=await response.text()
  const films=feed.split('<item>').slice(1).filter(item=>item.includes('<letterboxd:watchedDate>'))
   .map(item=>item.match(/<letterboxd:filmTitle>(.*?)<\/letterboxd:filmTitle>/s)?.[1])
   .filter(Boolean).slice(0,3).map(s=>s.replace(/^<!\[CDATA\[|\]\]>$/g,'').replaceAll('<','&lt;').replaceAll('>','&gt;'))
  return films.length?'Recently watched · '+films.join(', '):''
 }catch{return ''}
}
const recent=await diary()
const cardsAbout=profiles.map(([name,mark,handle,info,url])=>`<article class="card ${mark}">
<div>${brand(mark)}<h3>${name}</h3></div><small>${handle}</small>
<p>${mark==='letterboxd'&&recent||info}</p>
<a href="${url}" class="pill" aria-label="Open profile on ${name}">Open profile ${icon('arrow-up-right')}</a></article>`).join('')
page('about','About',`<section class="hero"><h1>${about.title}</h1><p>${about.intro}</p></section>
<section class="split card"><div><h2>Invisible design</h2>${about.chair.map(t=>`<p>${t}</p>`).join('')}</div>
<svg class="chair" viewBox="0 0 260 270" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
<path d="M61 237L74 130 58 41 M159 108L149 27 M159 108L168 197 M74 130Q115 108 159 108L220 132Q177 138 134 162Z M74 130V139L134 171 220 141V132 M134 162V171L128 256 M220 141L228 225"/>
<path fill="var(--soft)" d="M50 39Q92 12 155 23L160 66Q111 56 57 83Z"/></svg></section>
<section class="split"><div><h2>Little moon</h2><p>${about.name}</p></div><a class="lunar" href="${about.map}" aria-label="Open Mahook in Maps"><span></span><small>${about.coords} ↗</small></a></section>
<section class="work"><h2>Beyond work</h2><p>${about.hobbies}</p><div class="profile-grid">${cardsAbout}</div></section>
<h2 class="closing">${about.close}</h2>`,about.intro)
