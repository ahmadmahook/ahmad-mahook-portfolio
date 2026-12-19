import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import lighthouse from 'lighthouse'
const server=createServer((req,res)=>{
 const file='dist/'+(req.url==='/'?'index.html':req.url.slice(1))
 if(!fs.existsSync(file)||file.includes('..')){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2',pdf:'application/pdf'})[file.split('.').pop()])
 res.end(fs.readFileSync(file))
}).listen(4174,'127.0.0.1')
const browser=await chromium.launch({channel:'chrome',args:['--remote-debugging-port=9228']})
const url='http://127.0.0.1:4174/'
try{
 for(const width of [375,820,1440])for(const colorScheme of ['dark','light']){
  const p=await browser.newPage({viewport:{width,height:900},colorScheme,hasTouch:width<1000})
  const errors=[]
  await p.addInitScript(()=>{
   window.shifts=0
   new PerformanceObserver(list=>{
    for(const e of list.getEntries())if(!e.hadRecentInput)window.shifts+=e.value
   }).observe({type:'layout-shift',buffered:true})
  })
  p.on('pageerror',e=>errors.push(e.message))
  await p.route('https://**',r=>r.abort())
  for(const file of fs.readdirSync('dist').filter(f=>f.endsWith('.html'))){
   if(file==='404.html')await p.route(url+file,r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('dist/'+file,'utf8').replace(/<base [^>]+>/,'')}))
   await p.goto(url+file)
   await p.evaluate(()=>document.fonts.ready)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+' '+file)
   assert.equal(await p.evaluate(()=>getComputedStyle(document.body).colorScheme),colorScheme)
   if(process.env.REVIEW){
    const metrics=await p.evaluate(async()=>{
     const frames=[]
     let prev
     await new Promise(resolve=>{
      function tick(t){
       if(prev)frames.push(t-prev)
       prev=t
       if(frames.length<30)requestAnimationFrame(tick)
       else resolve()
      }
      requestAnimationFrame(tick)
     })
     return [window.shifts,frames.filter(t=>t>25).length]
    })
    console.log(file,...metrics)
    await p.screenshot({path:file+width+colorScheme+'.test.png',fullPage:true})
   }
   if(file==='index.html'){
    if(await p.locator('form').count()){
     await p.locator('form button').click()
     assert.match(await p.locator('form [role]').innerText(),/email/)
     if(width===375){
      await p.locator('form').evaluate(f=>f.dataset.key='test')
      await p.fill('input[type=email]','test@example.com')
      await p.fill('textarea','Test')
      await p.route('https://api.web3forms.com/submit',r=>r.fulfill({json:{success:false}}))
      await p.click('form button')
      await p.waitForSelector('#direct:visible')
      await p.route('https://api.web3forms.com/submit',r=>r.fulfill({json:{success:true}}))
      await p.click('form button')
      await p.getByText('Thanks! Your message was sent.').waitFor({timeout:4000})
     }
    }
    const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('header [download]').click()])
    assert.equal(await dl.failure(),null)
    await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:width+colorScheme+'.test.png'})
   }
  }
  await p.focus('#theme')
  await p.keyboard.press('Space')
  await p.waitForFunction(mode=>document.documentElement.dataset.mode && document.documentElement.dataset.mode!==mode,colorScheme)
  await p.reload()
  assert.notEqual(await p.evaluate(()=>getComputedStyle(document.body).colorScheme),colorScheme)
  assert.deepEqual(errors,[])
  await p.emulateMedia({reducedMotion:'reduce'})
  await p.goto(url)
  assert.equal(await p.locator('.hero h1').evaluate(el=>getComputedStyle(el).animationName),'none')
  await p.keyboard.press('Tab')
  assert(await p.locator('.skip').evaluate(el=>el===document.activeElement))
  console.log(width,colorScheme,'passed')
  await p.close()
 }
 if(!process.env.QUICK){
 const {lhr}=await lighthouse(url,{port:9228,onlyCategories:['performance','accessibility','best-practices','seo']})
 console.log(Object.values(lhr.categories).map(c=>[c.title,c.score]))
 console.log(lhr.categories.accessibility.auditRefs.filter(a=>lhr.audits[a.id].score===0))
 fs.writeFileSync('lighthouse.json',JSON.stringify(lhr))
 }
}finally{await browser.close();server.close()}
