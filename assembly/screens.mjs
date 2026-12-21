import {adminShell, operatorShell, dataTable, modal} from "./components.mjs";
import {picker} from "../picker.mjs";
import {icon} from "../components.mjs";

const parts = ["Phone","Charger","Battery","Earphones","Instruction manual"];
const symbols = ["device-mobile","plug","battery-3","headphones","book"];
const codes = ["PH","CH","BT","EP","IM"].map(code => code + "-A");
const people = ["Mina Dara","Sam Nouri","Lila Aran","Omid Rami","Tara Navid","Aria Mehr","Sara Rad","Iman Kia","Nika Roshan","Dan Azar","Ali Zand","Roya Aban"];
const user = name => name.toLowerCase().replace(" ",".")+".demo";
const each = (items, fn) => items.map(fn).join("");
const pad = n => String(n).padStart(2,"0");
const action = (label, glyph, primary=false) => `<button class="control ${primary?"primary":""}">${glyph?icon(glyph):""}${label}</button>`;
const field = (label,value,select=false) => `<label>${label}${select?`<select><option>${value}</option></select>`:`<input value="${value}">`}</label>`;
const search = (placeholder, value="") => `<label class="search">${icon("search")}<input type="search" placeholder="${placeholder}" value="${value}"></label>`;
const tools = (...items) => `<div class="station-tools">${items.join("")}</div>`;
const title = (name, subtitle, actions="") => `<div class="head"><div><h4>${name}</h4><small>${subtitle}</small></div>${actions}</div>`;
const grid = (cols, rows, badge=-1) => dataTable(icon,cols[0],cols,rows,{badge});
const section = (heading,html) => `<div class="sheet"><h5>${heading}</h5>${html}</div>`;
const pairs = (items) => `<div class="fields">${items.join("")}</div>`;
const tabs = i => picker("Reports",["Production records","Barcode traceability"]).replace('class="picker"',`class="picker" style="--choice:${i}"`).replace(/aria-pressed="(true|false)"/g,(_,v)=>`aria-pressed="${i?v==="false":v}"`);
const menus = [
  ["Dashboard","layout-dashboard"],["Operators","users"],["Devices","device-mobile"],
  ["Production lines","building-factory-2"],["Reports","chart-bar"],["Messages","mail"],["Settings","settings"],["System configuration","adjustments"]
];
function shell(active, body, selected="") {
  const nav = each(menus,([name,glyph],i)=>`<button aria-pressed="${name===active}" class="${i===5?"bottom":""}">${icon(glyph)}${name}${i===7||i===3?icon(name===active?"chevron-up":"chevron-down"):""}</button>${name===active && selected?each(i===3?["Line details","Stations"]:["Properties","Roles and permissions"], t=>`<button class="nested" aria-pressed="${selected===t}">${t}</button>`):""}`);
  return adminShell(icon,body,[]).replace("</button>",`</button>${nav}`);
}
function dashboard(single) {
  const qty=single?240:480;
  const bars=[24,32,28,36,26,34,32,28].map(n=>n*(single?1:2));
  const stats=[["device-mobile","Assembled phones",qty],["circle-check","Registrations",(qty*5).toLocaleString("en-US")],["alert-triangle","Scan errors",single?3:6],["building-factory-2","Production lines",single?1:3]];
  return shell("Dashboard", title("Production overview","12 May 2026   /   Morning shift   ·   06:00 – 14:00",tools(action(single?"Line A":"All lines","filter"),action("Morning","sun")))+
  `<div class="stats">${each(stats,([glyph,label,val])=>`<div>${icon(glyph)}${label}<b>${val}</b></div>`)}</div>`+
  section("Phones assembled per hour",`<div class="bars">${each(bars,(n,i)=>`<div style="height:${n/80*100}%"><b>${n}</b><small>${pad(i+6)}:00</small></div>`)}</div>`)+
  grid(["Line","Model","Phones","Registered parts","Errors"],[["Line A","Model A",240,1200,3],["Line B","Model B",144,720,2],["Line C","Model C",96,480,1]].slice(0,single?1:3)));
}
function operators(i) {
  const names=i===1?people.slice(1):people;
  return shell("Operators",title("Operators","Employee records and assigned accounts",action("Add operator","plus",true))+
    tools(search("Search by name or employee number"),action("All statuses","filter"))+
    grid(["Employee","Operator","Username","Account"],names.map(n=>["OP-"+(101+people.indexOf(n)),n,user(n),"Active"]),3)+
    (i?modal("account",i===1?"Add operator":"Edit operator",`<form>${field("Employee number","OP-101")}${field("Full name",people[0])}${field("Assigned username",user(people[0]))}${field("Assigned password",i===1?"Demo-only-101":"••••••••••")}<div>${action("Cancel")}${action(i===1?"Create account":"Save changes",null,true)}</div></form>`):""));
}
function devices(i) {
  return shell("Devices",!i?title("Devices","Phone models and required components",action("Add model","plus",true))+tools(search("Search models"))+
    grid(["Device","Model reference","Components","Status"],["A","B","C"].map(m=>["Model "+m,"DEMO-"+m,"5 required","Active"]),3):
    title("Configure device","Devices   /   Model A",action("Save model","check",true))+
    section("Device details",pairs([field("Model name","Model A"),field("Model reference","DEMO-A")]))+
    section("Required components",each(parts,(part,j)=>`<div class="component-line">${icon(symbols[j])}${part}<span>Barcode reference</span><input value="${codes[j]}"><input type="checkbox" checked></div>`)));
}
function lines(i) {
  const page = !i?title("Production lines","Halls, shifts and station assignments",action("Add line","plus",true))+tools(search("Search lines"),action("All halls","filter"))+
    grid(["Line","Hall","Shift","Model","Stations"],["A","B","C"].map((n,j)=>["Line "+n,"Hall "+(j+1),"Morning","Model "+n,5])):
    title("Line A","Production lines   /   Hall 1   /   Morning",action("Save changes","check",true))+
    (i===1?section("Line details",pairs([field("Line name","Line A"),field("Production hall","Hall 1",true),field("Shift","Morning · 06:00 – 14:00",true),field("Device model","Model A",true)]))+
    section("Required by Model A",`<div class="parts">${each(parts,(p,j)=>`<div>${icon(symbols[j])}${p}</div>`)}</div><p>Assign one station to each required component.</p>`):
    section("Station assignments",`<p>Model A   ·   5 required components   ·   5 stations</p>${each(parts,(p,j)=>`<div class="assign"><b>Station ${pad(j+1)}</b>${field("Component",p,true)}${field("Operator",people[j],true)}</div>`)}`));
  return shell("Production lines",page,["","Line details","Stations"][i]);
}
function reports(i) {
  const report = shell("Reports",title("Reports","Morning shift   ·   12 May 2026")+tabs(i?1:0)+(!i?
    tools(search("Search production records"),action("Line A","filter"),action("Export","download"))+
    grid(["Phone box","Model","Line","Completed","Status"],people.map((_,j)=>["B-0"+(42+j),"Model A","Line A","07:"+pad(34+j*2),"Complete"]),4):
    tools(search("Search barcode","B-042"),action("Find box","search",true))+(i===1?
    `<div class="empty-state">${icon("barcode")}<h5>Trace a box or carton</h5>Enter its barcode to see the registered contents.</div>`:
    section("Box B-042",`<p>Model A   ·   Hall 1   ·   Line A   ·   Carton C-018</p>`)+
    grid(["Station","Component","Reference","Operator","Registered"],parts.map((p,j)=>[pad(j+1),p,codes[j],people[j],"07:"+pad(30+j)])))));
  return report.replaceAll(icon("pencil"),icon("eye"));
}
function settings(i) {
  return shell("System configuration",!i?title("Shared properties","Used by production line and shift selectors",action("Add property","plus",true))+
    section("Production halls",each([1,2,3],n=>`<div class="property">${icon("building")}Hall ${n}<span>Available</span>${icon("pencil")}</div>`))+
    section("Shifts",each(["Morning","Afternoon","Night"],(s,j)=>`<div class="property">${icon("clock")}${s}<span>${["06:00 – 14:00","14:00 – 22:00","22:00 – 06:00"][j]}</span>${icon("pencil")}</div>`)):
    title("Roles and permissions","Illustrative configuration only   ·   Example role",action("Save changes","check",true))+
    section("Role details",field("Example name","Production reviewer"))+
    section("Example access",each(["Show reports in navigation","View production records","Export reports","Manage line assignments"],(label,j)=>`<div class="property">${label}<span></span><input type="checkbox" role="switch" ${j<2?"checked":""}></div>`)),
    i?"Roles and permissions":"Properties");
}
export const screens={dashboard,operators,devices,lines,reports,settings};

function tablet(station,body) {
  return operatorShell(`${icon("user-circle")} ${people[station]}<span>Hall 1   /   Line A   /   Morning shift</span>`,
    `<div class="topline">Station ${pad(station+1)}<b>${parts[station]}</b></div>${body}`);
}
function ready(scanned=false) {
  return tablet(0,`<div class="wait">${icon("barcode")}<h4>${scanned?"Box B-042":"Ready for a phone box"}</h4>
    <p>${scanned?"Box barcode scanned":"Scan the barcode on the incoming box."}</p></div>`);
}
function progress(station,success=false,error=false) {
  const count=station+Number(success);
  const message=error?"Component mismatch":success?parts[station]+" registered":"Scan the "+parts[station].toLowerCase();
  const guidance=error?"Expected charger CH-A. Scanned battery BT-A. Consult the line manager.":success?
    `Place the ${parts[station].toLowerCase()} in the box and pass it to Station ${pad(station+2)}.`:"Scan the component assigned to this station.";
  return tablet(station,`<div class="progress"><b>Box B-042   ·   Model A</b><span>${count} of 5 registered</span></div>
    <div class="track"><div style="width:${count*20}%"></div></div>
    <div class="parts">${each(parts,(p,j)=>`<div class="${j<count?"done":j===station?"active":""}">${icon(symbols[j])}${p}<small>${j<count?"✓ Registered":j===station?"Scan now":"Pending"}</small></div>`)}</div>
    <div class="response ${error?"wrong":success?"done":"active"}">${icon(error?"alert-triangle":success?"circle-check":"scan")}<div><h4>${message}</h4><p>${guidance}</p></div></div>`);
}
screens.login=i=>i?ready():operatorShell("Operator sign in",`<div class="login">${icon("building-factory-2")}<h4>Welcome</h4>${field("Username",user(people[0]))}${field("Password","••••••••••")}${action("Sign in","arrow-right",true)}</div>`);
screens.assembly=i=>[ready(),ready(true),progress(0),progress(0,true),ready(),progress(1),progress(1,true)][i];
screens.exception=i=>progress(1,false,!!i);
