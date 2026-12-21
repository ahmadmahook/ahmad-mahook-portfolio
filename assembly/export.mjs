// Run node assembly/export.mjs after changing the reconstructions. Commit the optimized artwork.
import {chromium} from "playwright-core";
import sharp from "sharp";
import fs from "node:fs";
import {screens} from "./screens.mjs";
import {administration,operator} from "./flows.mjs";
const font=fs.readFileSync("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2").toString("base64");
const css=["public/style.css","public/project-identities.css","assembly/style.css","assembly/components.css","assembly/screens.css"].map(f=>fs.readFileSync(f,"utf8")).join("\n").replace("url(inter.woff2)",`url(data:font/woff2;base64,${font})`);
fs.mkdirSync("assembly/assets",{recursive:true});
const browser=await chromium.launch({channel:"chrome"});
try {
  const page=await browser.newPage({deviceScaleFactor:2,reducedMotion:"reduce",colorScheme:"light"});
  for(const flow of [...administration,...operator]){
    if(process.argv.length>2 && !process.argv.includes(flow.id)) continue;
    await page.setViewportSize({width:flow.width/2,height:flow.height/2});
    for(const [index,{src}] of flow.frames.entries()){
      await page.setContent(`<!doctype html><html class="js"><style>${css}</style><body class="study assembly">${screens[flow.id](index)}</body></html>`);
      await page.evaluate(async()=>{
        document.querySelector("dialog")?.showModal();
        document.activeElement.blur();
        await document.fonts.ready;
        if(!document.fonts.check("16px Inter")) throw Error("Inter missing");
      });
      const photo=sharp(await page.screenshot());
      await photo.clone().webp({quality:90}).toFile("assembly/assets/"+src);
      await photo.resize(296).webp({quality:78}).toFile("assembly/assets/"+src.replace(".webp","-thumb.webp"));
    }
  }
} finally { await browser.close() }
