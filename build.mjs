import fs from 'node:fs'
import sharp from 'sharp'
import {socials,email,projects,interests,qualities,quotes} from './content.mjs'
const base=(process.env.SITE_URL||'https://ahmadmahook.github.io/ahmad-mahook-portfolio').replace(/\/$/,'')+'/'
fs.cpSync('public','dist',{recursive:true})
fs.copyFileSync('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2','dist/mono.woff2')
for(const dir of ['@fontsource/jetbrains-mono','@phosphor-icons/core'])fs.copyFileSync('node_modules/'+dir+'/LICENSE','dist/'+dir.split('/')[1]+'.txt')
await sharp('public/logo.svg').resize(96).png().toFile('dist/mark.png')
const read=f=>fs.readFileSync(f,'utf8')
const icon=n=>read(`node_modules/@phosphor-icons/core/assets/light/${n}-light.svg`).replace('<svg','<svg aria-hidden="true"')
const brand=n=>read(`node_modules/simple-icons/icons/${n}.svg`).replace(/<title>.*?<\/title>/,'').replace('<svg','<svg aria-hidden="true" fill="currentColor"')
const label=t=>`aria-label="${t}" data-tip="${t}"`
const download=`<a class="pill" download href="Ahmad-Mahook-CV.pdf" ${label('Download CV')}>${icon('download-simple')}<span>Download CV</span></a>`
const links=socials.map(([name,,href])=>`<a href="${href}" class="${name}" ${label(name)}>${name==='Email'?icon('envelope-simple'):brand(name.toLowerCase())}</a>`).join('')
const logo='<a class="logo" aria-label="Ahmad Mahook home" href="./"><img src="mark.png" width="34" height="34" alt=""><span>Ahmad Mahook</span></a>'
function page(id,title,body,description='Ahmad Mahook, product designer specializing in B2B products and services.'){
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
<link rel="icon" href="mark.png"><link rel="stylesheet" href="style.css"><script defer src="app.js"></script></head>
<body id="top"><a class="skip" href="#main">Skip to content</a>
<header>${logo}<nav>${nav}</nav>${download}<button id="theme" ${label('Switch theme')}>${icon('moon')}${icon('sun')}</button></header>
<main id="main">${body}</main>
<footer>${logo}<p>Zero to one, by me. Still getting better.</p><div class="social">${links}<button id="copy" data-email="${email}" ${label('Copy email')}>${icon('copy')}</button><output></output></div>
<button id="privacy" hidden>Cookies</button></footer>
<a hidden id="up" href="#top" ${label('Back to top')}>${icon('arrow-up')}</a>
<aside hidden id="notice" class="card">Allow Microsoft Clarity cookies and session recordings to help me improve this site?<div><button>Decline</button><button class="pill">Allow</button></div></aside></body></html>`)
}
await sharp('public/portrait.jpg').resize(630).extend({left:570,background:'#cee3f6'}).composite([{input:await sharp('dist/mark.png').resize(64).png().toBuffer(),left:48,top:165},{input:Buffer.from('<svg width="570" height="630"><g font-family="sans-serif" fill="#070709"><text x="48" y="320" font-size="59">Ahmad Mahook</text><text x="50" y="378" font-size="34">Product designer</text></g></svg>'),left:0,top:0}]).jpeg().toFile('dist/share.jpg')
page('404','Page missing','<section class="hero"><h1>This page has moved or doesn’t exist.</h1><a class="pill" href="./">Back home</a></section>')
// Landing
for(const [id,title] of [['index','Product designer'],['projects','Projects'],['about','About']])page(id,title,`<section class="hero"><h1>${id==='index'?'Ahmad Mahook':title}</h1><p>${id==='index'?'Product designer working in B2B.':'I’m putting this page together. You can find my experience and work in my CV.'}</p>${download}</section>`)
