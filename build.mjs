import fs from 'node:fs'
import sharp from 'sharp'
import {projects,qualities,quotes,interests,socials,email,intro} from './content.mjs'
const base=(process.env.SITE_URL||'https://ahmadmahook.github.io/ahmad-mahook-portfolio').replace(/\/$/,'')+'/'
fs.cpSync('public','dist',{recursive:true})
for(const [dir,file,name] of [
 ['@fontsource-variable/inter','inter-latin-wght-normal','inter'],
 ['@fontsource/jetbrains-mono','jetbrains-mono-latin-400-normal','mono']]){
 fs.copyFileSync(`node_modules/${dir}/files/${file}.woff2`,`dist/${name}.woff2`)
 fs.copyFileSync('node_modules/'+dir+'/LICENSE','dist/'+name+'.txt')
}
fs.copyFileSync('node_modules/@phosphor-icons/core/LICENSE','dist/phosphor.txt')
const icon=n=>fs.readFileSync(`node_modules/@phosphor-icons/core/assets/light/${n}-light.svg`,'utf8').replace('<svg','<svg aria-hidden="true" fill="currentColor"')
const brand='<a class="brand" href="./"><img src="logo.png" alt="" width="36" height="36"><span>Ahmad Mahook</span></a>'
const tip=t=>`aria-label="${t}" data-tip="${t}"`
const cv=`<a class="cv" download href="Ahmad-Mahook-CV.pdf" ${tip('Download CV')}>${icon('download-simple')}<span>Download CV</span></a>`
const links=`<div class="links">${socials.map(([label,i,url])=>`<a href="${url}" ${tip(label)}>${icon(i)}</a>`).join('')}<button data-copy="${email}" ${tip('Copy email')}>${icon('copy')}</button><span role="status"></span></div>`
const tags=p=>`<div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>`
const preview=p=>`<aside class="preview" aria-hidden="true">${p.image?`<img loading="lazy" src="${p.image}" alt="">`:`<strong>${p.name}</strong>`}${p.line}</aside>`
const rows=projects.map(p=>`<a class="row" href="${p.id}.html"><small>${p.year}</small><div><h2>${p.name} — ${p.subtitle}</h2>${p.line}<p>${p.summary}</p>${tags(p)}</div>${icon('arrow-up-right')}${preview(p)}</a>`).join('')+[1,2].map(i=>`<div class="soon"><small>0${projects.length+i}</small> Coming soon ${icon('hourglass')}</div>`).join('')
const form=`<section class="contact"><h2>Have something in mind about a project, or feedback on this website?</h2><form novalidate data-key="${process.env.WEB3FORMS_KEY||''}">
<label>Your email<input type="email" name="email" required placeholder="you@example.com"></label>
<label>Message<textarea name="message" required placeholder="What’s on your mind?"></textarea></label>
<input hidden type="checkbox" name="botcheck"><button class="primary">Send message ${icon('paper-plane-tilt')}</button>
<div role="status"></div><a id="fallback" href="mailto:${email}">${email}</a></form></section>`
function page(id,title,desc,body){
 const current=projects.some(p=>p.id===id)?'projects':id
 fs.writeFileSync('dist/'+id+'.html',`<!doctype html><html lang="en" data-clarity="${process.env.CLARITY_ID||''}"><head>
<meta charset="utf-8">${id==='404'?`<base href="${base}">`:''}<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:url" content="${base}${id==='index'?'':id+'.html'}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${base}share.jpg"><meta name="twitter:card" content="summary_large_image">
<script>try{document.documentElement.dataset.theme=localStorage.theme||''}catch{}</script>
<link rel="icon" href="logo.png"><link rel="stylesheet" href="style.css"><script defer src="app.js"></script></head>
<body id="top"><header>${brand.replace('class="brand"','class="brand" aria-label="Ahmad Mahook home"')}<nav>${['Home','Projects','About'].map((t,i)=>{
 const key=i?t.toLowerCase():'index'
 return `<a href="${i?key+'.html':'./'}" ${key===current?'aria-current="page"':''}>${t}</a>`
}).join('')}</nav>${cv}<button id="theme" ${tip('Toggle theme')}>${icon('moon')}${icon('sun')}</button></header>
<main>${body}</main><footer>${brand}<p>Zero to one, by me. Still getting better.</p>${links}<button hidden id="privacy">Cookies</button></footer>
<a id="up" href="#top" ${tip('Back to top')} hidden>${icon('arrow-up')}</a>
<div id="cookies" hidden>Allow Microsoft Clarity cookies and session recordings to help me improve this site? <button>Decline</button><button>Allow</button></div></body></html>`)
}
page('index','Ahmad Mahook — Product Designer',intro,`<section class="hero"><div><small>Product designer · B2B</small><h1>Hey, I’m<br>Ahmad Mahook<em>.</em></h1><p>${intro}</p>I’m a designer, but nobody is perfect.<div class="actions">${cv}${links}</div></div><img src="portrait.jpg" width="640" height="640" fetchpriority="high" alt="Ahmad Mahook"></section>
<section class="qualities">${qualities.map(([i,t,d])=>`<article>${icon(i)}<h2>${t}</h2><p>${d}</p></article>`).join('')}</section>
<h2 class="heading">Selected projects</h2>${rows}
${quotes.length?'<h2>Testimonials</h2>'+quotes.map(([q,a])=>`<blockquote>${q}<cite>${a}</cite></blockquote>`).join(''):''}${form}`)
page('projects','Projects — Ahmad Mahook','Selected product and service design work across manufacturing, productivity and customer support.','<h1>Projects<em>.</em></h1>'+rows)
projects.forEach((p,i)=>{
 const jump=(label,n)=>`<a href="${projects[n].id}.html">${label} · ${projects[n].name}</a>`
 page(p.id,p.name+' — '+p.subtitle+' | Ahmad Mahook',p.summary,`<small>${p.year} / ${p.line}</small><h1>${p.name} — ${p.subtitle}</h1><p>${p.summary}</p>${tags(p)}
 ${p.sections.map(({title,text,image})=>`<section><h2>${title}</h2><p>${text}</p>${image?`<img loading="lazy" src="${image.src}" alt="${image.alt}">`:''}</section>`).join('')||'<section>Full case study coming soon.</section>'}
 <div class="between">${jump('Previous',(i+projects.length-1)%projects.length)}${jump('Next',(i+1)%projects.length)}</div>`)
})
page('about','About — Ahmad Mahook','My approach to B2B design, the story behind my name and what I enjoy beyond work.',`<small>About me</small><h1>I love problems<br>bigger than me<em>.</em></h1><p>B2B is where I’ve done most of my work. I’m open to new kinds of problems, too.</p>
<section class="split"><div><h2 class="heading">Designing for invisibility</h2><p>A bad chair makes you notice it. A good chair makes you say “wow.”</p><p>The best chair? You sit down, do what you came for and leave without giving it a thought.</p>That’s the design I want to make.</div>
<svg class="chair" viewBox="0 0 240 220" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M65 197L76 105 54 29Q91 8 145 23L159 86 209 107 199 188M76 105L159 86 154 157M76 105L131 130 209 107M131 130L128 209M62 57Q105 37 152 50"/></svg></section>
<section class="split"><div><h2 class="heading">Little moon</h2><p>My father was born in a small village called Mahook. That’s where my name comes from. It means “little moon.”</p></div>
<a class="moon" href="https://maps.google.com/?q=33.178444,59.375917"><img src="logo.png" alt="Open Mahook in Maps" loading="lazy"><small>33°10′42.4″N 59°22′33.3″E ↗</small></a></section>
<section><h2 class="heading">Beyond work</h2>${interests.map(([t,url])=>url?`<a class="interest" href="${url}">${t} ${t==='Chess'?'<span id="rating"></span>':''}${icon('arrow-up-right')}</a>`:'<p>'+t+'</p>').join('')}</section><h2>I’m not afraid of failure. I look at everything with a designer’s eye. Designing is what I love most.</h2>`)
page('404','Page missing — Ahmad Mahook','Return to Ahmad Mahook’s portfolio.','<small>404</small><h1>This page wandered off.</h1><a class="primary" href="./">Back home</a>')
const resize=(file,w)=>sharp('public/'+file).resize(w).png().toBuffer()
await sharp({create:{width:1200,height:630,channels:3,background:'#08090a'}}).composite([
 {input:await resize('portrait.jpg',630),left:570,top:0},
 {input:await sharp(await resize('logo.png',80)).negate({alpha:false}).png().toBuffer(),left:50,top:136},
 {input:Buffer.from('<svg width="570" height="630"><g font-family="sans-serif"><text x="50" y="320" fill="white" font-size="59">Ahmad Mahook</text><text x="52" y="382" fill="#e4f222" font-size="32">Product Designer</text></g></svg>'),left:0,top:0}
]).jpeg().toFile('dist/share.jpg')
