const APP_DATA = [
  {name:"WhatsApp",type:"Social",rating:"4.4",downloads:"189M+",letter:"W",color:"linear-gradient(145deg,#31df86,#00a85b)"},
  {name:"YouTube",type:"Video",rating:"4.3",downloads:"2B+",letter:"▶",color:"linear-gradient(145deg,#ff514d,#e60000)"},
  {name:"Instagram",type:"Social",rating:"4.3",downloads:"682M+",letter:"◎",color:"linear-gradient(145deg,#ffb13b,#e52b91 55%,#7144dc)"},
  {name:"BGMI",type:"Games",rating:"4.5",downloads:"100M+",letter:"B",color:"linear-gradient(145deg,#ff9b37,#253b28)"},
  {name:"Telegram",type:"Social",rating:"4.4",downloads:"591M+",letter:"➤",color:"linear-gradient(145deg,#55c5ff,#0876d8)"},
  {name:"Spotify",type:"Music",rating:"4.4",downloads:"600M+",letter:"≋",color:"linear-gradient(145deg,#37e58b,#00a957)"},
  {name:"Chrome",type:"Tools",rating:"4.2",downloads:"10B+",letter:"C",color:"linear-gradient(145deg,#f5c64d,#269b63 55%,#4285f4)"},
  {name:"Google Photos",type:"Photography",rating:"4.5",downloads:"5B+",letter:"✿",color:"linear-gradient(145deg,#ffcb42,#38b6ee 55%,#4285f4)"},
  {name:"Netflix",type:"Entertainment",rating:"4.2",downloads:"1B+",letter:"N",color:"linear-gradient(145deg,#343434,#080808)"},
  {name:"Minecraft",type:"Games",rating:"4.6",downloads:"50M+",letter:"M",color:"linear-gradient(145deg,#9ac76b,#416b36)"}
];
const updates = ["Clash of Clans","Google Photos","Google Chrome","Netflix","Minecraft"];
function card(app,i){return `<article class="app-card" style="animation-delay:${Math.min(i,8)*45}ms"><div class="app-icon" style="background:${app.color}">${app.letter}</div><div class="app-name">${app.name}</div><div class="app-type">${app.type}</div><div class="app-meta"><span class="star">★</span><b>${app.rating}</b><span>· ${app.downloads}</span><span class="card-arrow">↗</span></div></article>`}
function renderHome(){const grid=document.querySelector("#popularGrid");if(grid)grid.innerHTML=APP_DATA.slice(0,6).map(card).join("");const list=document.querySelector("#updatesList");if(list)list.innerHTML=updates.map((name,i)=>{const app=APP_DATA.find(a=>a.name===name)||{name,letter:name[0],color:"linear-gradient(145deg,#8bb6ff,#3568d8)"};return `<div class="update-item"><div class="mini-icon" style="background:${app.color}">${app.letter}</div><div style="min-width:0"><div class="update-name">${name}</div><div class="update-time">App listing preview</div></div></div>`}).join("")}
function renderApps(query=""){const grid=document.querySelector("#allAppsGrid");if(!grid)return;const found=APP_DATA.filter(a=>a.name.toLowerCase().includes(query.toLowerCase())||a.type.toLowerCase().includes(query.toLowerCase()));grid.innerHTML=found.map(card).join("");document.querySelector("#resultCount").textContent=`${found.length} apps`;document.querySelector("#emptyState").hidden=found.length!==0}
renderHome();
const homeForm=document.querySelector("#homeSearch");if(homeForm)homeForm.addEventListener("submit",e=>{e.preventDefault();const q=document.querySelector("#homeSearchInput").value.trim();location.href="apps.html"+(q?"?q="+encodeURIComponent(q):"")});
const appForm=document.querySelector("#appSearch");if(appForm)appForm.addEventListener("submit",e=>{e.preventDefault();renderApps(document.querySelector("#appSearchInput").value.trim())});
if(document.querySelector("#allAppsGrid")){const q=new URLSearchParams(location.search).get("q")||"";document.querySelector("#appSearchInput").value=q;renderApps(q);document.querySelector("#appSearchInput").addEventListener("input",e=>renderApps(e.target.value.trim()))}
