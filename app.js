const ADMIN_PASSWORD = "1269";
const DEFAULTS = {
  name:"Khursheed", role:"SMM Panel Owner", welcome:"Welcome to my premium portfolio ✨",
  phone:"0309 6755353", email:"", website:"khursheedsmm.free.je",
  location:"Pakistan 🇵🇰", accent:"#7c3aed", photo:"",
  heroDesc:"Owner of Khursheed SMM Panel — fast, affordable and premium social media services with real support on WhatsApp. 804+ services for every platform, one panel, full control.",
  about:"Assalam-o-Alaikum! Main Khursheed hun, Khursheed SMM Panel ka owner. Mera kaam simple hai: creators, shops aur brands ko fast aur affordable social media growth dena — bina jhooti baaton ke. Order se pehle rate saaf, delivery ke baad support bhi saaf. Isi liye customers wapas aate hain.",
  services:[
    "📸 | Instagram Growth | Followers, likes, views aur comments — refill options ke saath. | Rates panel par live",
    "🎵 | TikTok Growth | Followers, views, likes aur live viewers fast start. | Rates panel par live",
    "▶️ | YouTube Growth | Subscribers, views aur watch time services. | Rates panel par live",
    "👍 | Facebook Growth | Page followers, likes aur post engagement. | Rates panel par live",
    "✈️ | Telegram Growth | Channel members, views aur reactions. | Rates panel par live",
    "💬 | WhatsApp Services | Channel followers aur community growth. | Rates panel par live"
  ].join("\n"),
  skills:["Instagram Marketing | 95","TikTok Growth | 93","YouTube Promotion | 90","SMM Panel Management | 96","Customer Support | 98","Reseller Pricing | 92"].join("\n"),
  projects:[
    "Khursheed SMM Panel | Panel | 804+ services wala full SMM panel — orders, balance, refill sab automatic. | https://khursheedsmm.free.je",
    "Khursheed SMM App | App | Android app aur web app — panel phone par live, admin notifications ke saath. | https://khursheedsmm.free.je",
    "Reseller System | Panel | Resellers ke liye sasti rates aur API access. | https://khursheedsmm.free.je",
    "WhatsApp Support System | Support | Customers ke liye fast WhatsApp support aur ready replies. | https://wa.me/923096755353"
  ].join("\n"),
  plans:[
    "Starter | Rs 50 se | Panel account, 804+ services, WhatsApp support",
    "Reseller ⭐ | Best Rates | Sab se sasti rates, API access, Priority support, Refill services",
    "VIP Custom | Baat Karo | Custom package, Bulk discount, Personal support"
  ].join("\n"),
  reviews:[
    "Ahmed R. | 5 | Order 10 minute mein start ho gaya, rates bhi sab se kam hain. Highly recommended!",
    "Fatima S. | 5 | Support bohot acha hai, WhatsApp par foran jawab milta hai.",
    "Bilal K. | 5 | Reseller rates par kaam kar raha hun, profit acha ban raha hai."
  ].join("\n"),
  faq:[
    "Order kaise karun? | Panel par account banao, balance add karo, service choose karke link aur quantity daal do — bas!",
    "Minimum deposit kitna hai? | Sirf Rs 50 se shuru kar sakte ho.",
    "Kya password chahiye hota hai? | Bilkul nahi! Sirf profile/post ka link chahiye, password kabhi mat dena kisi ko.",
    "Delivery kitni dair mein hoti hai? | Zyada tar services minutes mein start ho jati hain, har service par time likha hota hai.",
    "Refill milta hai? | Jin services par refill likha hai, un par drop honay par free refill milta hai."
  ].join("\n")
};
let S = {...DEFAULTS};
try{ const saved = JSON.parse(localStorage.getItem("khursheedPortfolioV2")||"null"); if(saved) S = {...DEFAULTS, ...saved}; }catch(e){}
const $ = id => document.getElementById(id);
const esc = s => String(s??"").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lines = t => String(t||"").split("\n").map(x=>x.trim()).filter(Boolean).map(x=>x.split("|").map(y=>y.trim()));
function toast(msg){ const t=$("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2400); }
function waLink(text){ const num = S.phone.replace(/\D/g,"").replace(/^0/,"92"); return "https://wa.me/"+num+(text?"?text="+encodeURIComponent(text):""); }

function render(){
  document.documentElement.style.setProperty("--accent", S.accent||"#7c3aed");
  $("loaderName").textContent=S.name; $("welcomeText").textContent=S.welcome;
  $("logoName").textContent=S.name; $("heroName").textContent=S.name; $("cardName").textContent=S.name;
  $("cardRole").textContent=S.role; $("aboutName").textContent=S.name; $("footName").textContent=S.name;
  $("heroDesc").textContent=S.heroDesc; $("aboutText").textContent=S.about;
  $("phoneText").textContent=S.phone; $("aboutPhone").textContent=S.phone; $("mPhone").textContent=S.phone;
  const hasEmail=S.email&&S.email.includes("@")&&S.email!=="your@email.com";
  $("emailText").textContent=hasEmail?S.email:""; $("mEmail").textContent=hasEmail?S.email:"";
  $("copyEmail").style.display=hasEmail?"":"none"; $("mEmailBtn").style.display=hasEmail?"":"none";
  $("aboutSite").textContent=S.website; $("aboutLoc").textContent=S.location; $("mSiteText").textContent=S.website;
  const siteUrl = S.website.startsWith("http")?S.website:"https://"+S.website;
  $("cardSite").href=siteUrl; $("cardSite").textContent=S.website+" ↗";
  $("ctaSite").href=siteUrl; $("mSite").href=siteUrl;
  ["heroWhats","ctaWhats","mWhats","waFloat"].forEach(id=>$(id).href=waLink("Assalam-o-Alaikum Khursheed bhai, mujhe service chahiye."));
  if(S.photo){ $("profileImg").src=S.photo; $("logoImg").src=S.photo; $("profileImg").classList.remove("hidden-photo"); $("profileVideo").style.display="none"; }
  else { $("profileImg").src="asset-profile.jpg"; $("logoImg").src="asset-profile.jpg"; $("profileImg").classList.add("hidden-photo"); $("profileVideo").style.display=""; }
  // Services
  $("servicesGrid").innerHTML = lines(S.services).map(a=>`
    <div class="card glass tilt reveal in"><div class="icon-tile">${esc(a[0]||"🚀")}</div><h3>${esc(a[1]||"")}</h3><p>${esc(a[2]||"")}</p>
    <ul class="checklist"><li>Fast start</li><li>Safe method</li><li>WhatsApp support</li></ul>
    <div class="svc-price">${esc(a[3]||"")}</div></div>`).join("");
  // Skills
  const skills = lines(S.skills);
  $("skillTags").innerHTML = skills.map(a=>`<span>${esc(a[0])}</span>`).join("");
  $("skillBars").innerHTML = skills.map(a=>`<div class="skill"><div class="skill-head"><span>${esc(a[0])}</span><span>${esc(a[1]||"90")}%</span></div><div class="bar"><i data-w="${Math.min(100,parseInt(a[1])||90)}"></i></div></div>`).join("");
  // Projects + filters
  const projects = lines(S.projects);
  const cats = ["All", ...new Set(projects.map(a=>a[1]).filter(Boolean))];
  $("projectFilters").innerHTML = cats.map((c,i)=>`<button class="${i===0?"active":""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  const drawProjects = cat => {
    $("projectsGrid").innerHTML = projects.filter(a=>cat==="All"||a[1]===cat).map(a=>`
      <div class="card glass tilt reveal in"><div class="proj-cat">${esc(a[1]||"")}</div><h3>${esc(a[0]||"")}</h3><p>${esc(a[2]||"")}</p>
      <p style="margin-top:14px"><a class="proj-link" href="${esc(a[3]||"#")}" target="_blank" rel="noopener">Visit ↗</a></p></div>`).join("");
    attachTilt();
  };
  drawProjects("All");
  $("projectFilters").querySelectorAll("button").forEach(b=>b.onclick=()=>{
    $("projectFilters").querySelectorAll("button").forEach(x=>x.classList.remove("active"));
    b.classList.add("active"); drawProjects(b.dataset.cat);
  });
  // Tools
  $("toolsGrid").innerHTML = ["📸 Instagram","🎵 TikTok","▶️ YouTube","👍 Facebook","✈️ Telegram","💬 WhatsApp","🐦 X / Twitter","👻 Snapchat","🎧 Spotify","🧵 Threads"].map(t=>`<div class="tool glass tilt">${t}</div>`).join("");
  // Plans
  $("plansGrid").innerHTML = lines(S.plans).map((a,i)=>`
    <div class="card glass tilt reveal in ${i===1?"featured":""}">${i===1?'<div class="badge-pop">⭐ MOST POPULAR</div>':""}
    <h3>${esc(a[0]||"")}</h3><div class="plan-price">${esc(a[1]||"")}</div>
    <ul class="checklist" style="text-align:left">${(a[2]||"").split(",").map(f=>`<li>${esc(f.trim())}</li>`).join("")}</ul>
    <p style="margin-top:20px"><a class="btn ${i===1?"white":"primary"}" href="${waLink("Mujhe "+(a[0]||"")+" plan chahiye.")}" target="_blank" rel="noopener">Choose Plan</a></p></div>`).join("");
  // Reviews
  $("reviewsGrid").innerHTML = lines(S.reviews).map(a=>{
    const st = Math.max(1,Math.min(5,parseInt(a[1])||5));
    return `<div class="card glass tilt reveal in"><div class="stars">${"★".repeat(st)}${"☆".repeat(5-st)}</div><p style="margin:12px 0">"${esc(a[2]||"")}"</p><b>— ${esc(a[0]||"Customer")}</b></div>`;
  }).join("");
  // FAQ
  $("faqWrap").innerHTML = lines(S.faq).map(a=>`
    <div class="faq glass"><button>${esc(a[0]||"")}<span>＋</span></button><div class="ans"><p>${esc(a[1]||"")}</p></div></div>`).join("");
  $("faqWrap").querySelectorAll(".faq button").forEach(btn=>btn.onclick=()=>{
    const ans=btn.nextElementSibling, open=ans.style.maxHeight && ans.style.maxHeight!=="0px";
    $("faqWrap").querySelectorAll(".ans").forEach(x=>x.style.maxHeight="0px");
    ans.style.maxHeight = open ? "0px" : ans.scrollHeight+"px";
  });
  // Marquee
  const words=["INSTAGRAM","TIKTOK","YOUTUBE","FACEBOOK","TELEGRAM","WHATSAPP","804+ SERVICES","FAST DELIVERY","VIP SUPPORT"];
  const seq = words.map(w=>`<span>✦ ${w}</span>`).join("");
  $("marqueeTrack").innerHTML = seq+seq;
  attachTilt(); observeReveals(); animateBars();
}

/* Loader — fast, skip on repeat visit in same session */
(function(){
  const loader=$("loader");
  if(sessionStorage.getItem("khSeen")){ loader.classList.add("done"); return; }
  let p=0;
  const iv=setInterval(()=>{ p=Math.min(100,p+Math.random()*26+16);
    $("loaderFill").style.width=p+"%"; $("loaderPct").textContent=Math.floor(p)+"%";
    if(p>=100){ clearInterval(iv); setTimeout(finish,120); } },70);
  function finish(){ loader.classList.add("done"); sessionStorage.setItem("khSeen","1"); }
  $("enterBtn").onclick=finish;
  setTimeout(finish,1400);
})();

/* Typing */
(function(){
  const roles=["Instagram 📸","TikTok 🎵","YouTube ▶️","Facebook 👍","Telegram ✈️","WhatsApp 💬"];
  let ri=0,ci=0,del=false; const el=$("typing");
  (function tick(){
    const word=roles[ri];
    el.textContent=word.slice(0,ci);
    if(!del){ ci++; if(ci>word.length){ del=true; return setTimeout(tick,1300);} }
    else{ ci--; if(ci===0){ del=false; ri=(ri+1)%roles.length; } }
    setTimeout(tick, del?42:82);
  })();
})();

/* Clock */
function clock(){
  const t=new Date().toLocaleTimeString("en-PK",{timeZone:"Asia/Karachi",hour:"numeric",minute:"2-digit"});
  $("liveClock").textContent=t; $("clock2").textContent=t;
}
clock(); setInterval(clock,30000);
$("year").textContent=new Date().getFullYear();

/* Theme */
if(localStorage.getItem("khTheme")==="dark"){ document.documentElement.dataset.theme="dark"; $("themeBtn").textContent="☀️"; }
$("themeBtn").onclick=()=>{
  const dark=document.documentElement.dataset.theme!=="dark";
  document.documentElement.dataset.theme=dark?"dark":"light";
  $("themeBtn").textContent=dark?"☀️":"🌙";
  localStorage.setItem("khTheme",dark?"dark":"light");
};

/* Nav / scroll */
$("burger").onclick=()=>$("mainNav").classList.toggle("open");
document.querySelectorAll("#mainNav a").forEach(a=>a.onclick=()=>$("mainNav").classList.remove("open"));
window.addEventListener("scroll",()=>{
  const h=document.documentElement;
  $("progressBar").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";
  $("toTop").classList.toggle("show",h.scrollTop>600);
  let cur="home";
  ["home","about","services","projects","pricing","reviews","contact"].forEach(id=>{
    const el=$(id); if(el && el.getBoundingClientRect().top<220) cur=id;
  });
  document.querySelectorAll("#mainNav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur));
},{passive:true});
$("toTop").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});

/* Reveal + counters + bars */
let revealObs;
function observeReveals(){
  if(revealObs) revealObs.disconnect();
  revealObs=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add("in");
      e.target.querySelectorAll(".count").forEach(runCount);
      if(e.target.classList.contains("skills-wrap")) animateBars();
    }}),{threshold:.14});
  document.querySelectorAll(".reveal:not(.in)").forEach(el=>revealObs.observe(el));
}
function runCount(el){
  if(el.dataset.done) return; el.dataset.done="1";
  const target=+el.dataset.count, dur=1200, t0=performance.now();
  (function step(now){ const p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,3);
    el.textContent=Math.round(target*e).toLocaleString("en-PK");
    if(p<1) requestAnimationFrame(step); else el.textContent=target.toLocaleString("en-PK");
  })(t0);
}
function animateBars(){
  document.querySelectorAll(".bar i").forEach(b=>{
    const r=b.getBoundingClientRect();
    if(r.top<innerHeight) b.style.width=b.dataset.w+"%";
  });
}
window.addEventListener("scroll",animateBars,{passive:true});

/* 3D tilt + parallax */
function attachTilt(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".tilt").forEach(card=>{
    if(card.dataset.tilt) return; card.dataset.tilt="1";
    card.addEventListener("mousemove",e=>{
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(800px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateY(-3px)`;
    });
    card.addEventListener("mouseleave",()=>card.style.transform="");
  });
}
$("tiltCard").addEventListener("mousemove",e=>{
  const r=e.currentTarget.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
  e.currentTarget.style.transform=`perspective(900px) rotateY(${x*13}deg) rotateX(${-y*13}deg)`;
});
$("tiltCard").addEventListener("mouseleave",e=>e.currentTarget.style.transform="");

/* Particles (subtle, light theme friendly) */
(function(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c=$("particles"),ctx=c.getContext("2d"); let W,H,pts=[];
  function size(){ W=c.width=innerWidth; H=c.height=innerHeight;
    pts=Array.from({length:Math.min(55,W/24)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.6,s:Math.random()*.35+.08,hue:[262,217,330][Math.floor(Math.random()*3)]}));
  }
  size(); addEventListener("resize",size);
  (function draw(){ ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{ p.y-=p.s; if(p.y<-6){p.y=H+6;p.x=Math.random()*W;}
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fillStyle=`hsla(${p.hue},85%,62%,.5)`; ctx.fill(); });
    requestAnimationFrame(draw); })();
})();

/* Copy + contact form */
async function copyText(t,label){ try{ await navigator.clipboard.writeText(t); toast(label+" copy ho gaya ✓"); }catch(e){ toast(t); } }
$("copyPhone").onclick=()=>copyText(S.phone,"Number");
$("copyEmail").onclick=()=>copyText(S.email,"Email");
$("mEmailBtn").onclick=()=>copyText(S.email,"Email");
$("contactForm").onsubmit=e=>{
  e.preventDefault();
  const msg=`Assalam-o-Alaikum! Main ${$("cfName").value} hun.\nService: ${$("cfService").value||"-"}\nMessage: ${$("cfMsg").value}`;
  window.open(waLink(msg),"_blank");
};

/* Admin */
const overlay=$("adminOverlay");
$("adminBtn").onclick=()=>{ overlay.classList.remove("hidden"); $("adminGate").classList.remove("hidden"); $("adminPanel").classList.add("hidden"); $("adminPass").focus(); };
const closeAdmin=()=>overlay.classList.add("hidden");
$("adminClose1").onclick=closeAdmin; $("adminClose2").onclick=closeAdmin;
overlay.addEventListener("click",e=>{ if(e.target===overlay) closeAdmin(); });
function fillAdmin(){
  ["name","role","welcome","phone","email","website","location","accent","heroDesc","about","services","skills","projects","plans","reviews","faq"]
    .forEach(k=>{ const el=$("f_"+k); if(el) el.value=S[k]||""; });
  if(S.photo){ $("photoPreview").src=S.photo; $("photoPreview").style.display="block"; }
}
function tryLogin(){
  if($("adminPass").value===ADMIN_PASSWORD){
    $("adminErr").textContent=""; $("adminPass").value="";
    $("adminGate").classList.add("hidden"); $("adminPanel").classList.remove("hidden"); fillAdmin();
  } else $("adminErr").textContent="Ghalat password ❌";
}
$("adminLoginBtn").onclick=tryLogin;
$("adminPass").addEventListener("keydown",e=>{ if(e.key==="Enter") tryLogin(); });
$("f_photo").addEventListener("change",e=>{
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=()=>{ S.photo=r.result; $("photoPreview").src=r.result; $("photoPreview").style.display="block"; toast("Photo select ho gayi, Save dabao"); };
  r.readAsDataURL(f);
});
$("adminSave").onclick=()=>{
  ["name","role","welcome","phone","email","website","location","accent","heroDesc","about","services","skills","projects","plans","reviews","faq"]
    .forEach(k=>{ const el=$("f_"+k); if(el) S[k]=el.value; });
  try{ localStorage.setItem("khursheedPortfolioV2",JSON.stringify(S)); toast("Save ho gaya ✓ Website update ho gayi"); }
  catch(e){ toast("Photo bohot bari hai, choti photo lagao"); }
  render(); closeAdmin();
};
$("adminExport").onclick=()=>{
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/json"}));
  a.download="khursheed-portfolio-settings.json"; a.click();
};
$("adminImport").addEventListener("change",e=>{
  const f=e.target.files[0]; if(!f) return;
  f.text().then(t=>{ S={...DEFAULTS,...JSON.parse(t)}; localStorage.setItem("khursheedPortfolioV2",JSON.stringify(S)); fillAdmin(); render(); toast("Import ho gaya ✓"); })
   .catch(()=>toast("File sahi nahi hai"));
});
$("adminReset").onclick=()=>{ if(confirm("Sab settings default kar dun?")){ S={...DEFAULTS}; localStorage.removeItem("khursheedPortfolioV2"); fillAdmin(); render(); toast("Reset ho gaya"); } };
$("adminLogout").onclick=closeAdmin;

render();

/* ===== v3 upgrades ===== */
(function(){
  // Cursor glow + magnetic buttons
  const glow=document.getElementById("cursorGlow");
  addEventListener("mousemove",e=>{glow.style.opacity=1;glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";},{passive:true});
  document.querySelectorAll(".btn.primary").forEach(b=>{
    b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`;});
    b.addEventListener("mouseleave",()=>b.style.transform="");
  });
  // Theme presets for visitors
  document.querySelectorAll("#presetPicker button").forEach(b=>b.onclick=()=>{
    const r=document.documentElement.style;
    r.setProperty("--accent",b.dataset.a);r.setProperty("--accent2",b.dataset.b);r.setProperty("--pink",b.dataset.c);
    localStorage.setItem("khPreset",JSON.stringify([b.dataset.a,b.dataset.b,b.dataset.c])); toast("Theme color badal gaya 🎨");
  });
  try{const pr=JSON.parse(localStorage.getItem("khPreset")||"null");if(pr){const r=document.documentElement.style;r.setProperty("--accent",pr[0]);r.setProperty("--accent2",pr[1]);r.setProperty("--pink",pr[2]);}}catch(e){}
  // Live order ticker (demo activity)
  const ticks=["Naya order: Instagram Followers — abhi abhi 🚀","TikTok Views order complete ho gaya ✅","YouTube Subscribers order start ⚡","Ek reseller ne balance add kiya 💰","WhatsApp Channel followers deliver ho gaye 🎉","Naya user panel par join hua ⭐"];
  let ti=0;const tt=document.getElementById("tickerText");
  setInterval(()=>{tt.style.opacity=0;setTimeout(()=>{ti=(ti+1)%ticks.length;tt.textContent=ticks[ti];tt.style.opacity=1;},420);},3800);
  // Code typing
  const code=`const khursheed = {\n  role: "Developer + SMM Expert",\n  panel: "khursheedsmm.free.je",\n  services: 804,\n  support: "24/7 WhatsApp",\n  promise: "Fast delivery, honest rates"\n};\n\nkhursheed.grow(yourAccount); 🚀`;
  const pre=document.getElementById("codeType");let ci=0;
  (function type(){ if(ci<=code.length){pre.textContent=code.slice(0,ci++)+"▌";setTimeout(type,34);} else setTimeout(()=>{ci=0;type();},6000); })();
  // Animated rings
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const p=+e.target.dataset.p;e.target.style.strokeDashoffset=264-(264*p/100);io.unobserve(e.target);}}),{threshold:.4});
  document.querySelectorAll(".ring-fill").forEach(r=>io.observe(r));
  // Testimonials slider (auto)
  const slides=[["★★★★★","Rates bohot sasti hain aur order minutes mein start ho gaya. Best panel!","— Ahmed, Creator"],["★★★★★","Support khud Khursheed bhai dete hain, masla foran hal ho jata hai.","— Fatima, Shop Owner"],["★★★★★","Reseller ke liye perfect hai, profit bhi acha aur delivery bhi fast.","— Ali, Reseller"]];
  let si=0;const box=document.getElementById("slideBox"),dots=document.getElementById("slideDots");
  dots.innerHTML=slides.map((_,i)=>`<button data-i="${i}" aria-label="Review ${i+1}"></button>`).join("");
  function show(i){si=i;box.style.opacity=0;setTimeout(()=>{box.innerHTML=`<div class="stars">${slides[i][0]}</div>“${slides[i][1]}”<br><small>${slides[i][2]}</small>`;box.style.opacity=1;
    dots.querySelectorAll("button").forEach((d,j)=>d.classList.toggle("on",j===i));},300);}
  dots.querySelectorAll("button").forEach(d=>d.onclick=()=>show(+d.dataset.i));
  show(0);setInterval(()=>show((si+1)%slides.length),4500);
  // FAQ search
  const fs=document.getElementById("faqSearch");
  fs.addEventListener("input",()=>{const q=fs.value.toLowerCase();
    document.querySelectorAll("#faqWrap .faq").forEach(f=>f.style.display=f.textContent.toLowerCase().includes(q)?"":"none");});
  // Currency toggle Rs <-> $ (approx 280)
  const rs=document.getElementById("curRs"),usd=document.getElementById("curUsd");let orig=null;
  function setCur(toUsd){const prices=[...document.querySelectorAll(".plan-price")];
    if(!orig)orig=prices.map(p=>p.textContent);
    prices.forEach((p,i)=>{if(!toUsd){p.textContent=orig[i];return;}
      const m=orig[i].replace(/,/g,"").match(/(\d+(?:\.\d+)?)/);
      p.textContent=m?("$"+(parseFloat(m[1])/280).toFixed(2)):orig[i];});
    rs.classList.toggle("active",!toUsd);usd.classList.toggle("active",toUsd);}
  rs.onclick=()=>setCur(false);usd.onclick=()=>setCur(true);
  // QR WhatsApp link + visitor counter (this browser)
  const qr=document.getElementById("qrWhats"); if(qr) qr.href=waLink("Assalam-o-Alaikum Khursheed bhai!");
  let visits=parseInt(localStorage.getItem("khVisits")||"0")+1;localStorage.setItem("khVisits",visits);
  document.getElementById("visitorCount").textContent="👁️ Tumhari visit #"+visits;
})();

/* v5 features */
(function(){
  const $=id=>document.getElementById(id);
  // Services search + filter
  const search=$("svcSearch"),count=$("svcCount");let curF="all";
  function filterSvc(){const q=(search.value||"").toLowerCase();let n=0;
    document.querySelectorAll("#servicesGrid > *").forEach(card=>{const t=card.textContent.toLowerCase();
      const ok=t.includes(q)&&(curF==="all"||t.includes(curF));card.style.display=ok?"":"none";if(ok)n++;});
    count.textContent=n+" service(s) mil gayi 🔍";}
  if(search){search.addEventListener("input",filterSvc);
    document.querySelectorAll("#svcFilters button").forEach(b=>b.onclick=()=>{curF=b.dataset.f;
      document.querySelectorAll("#svcFilters button").forEach(x=>x.classList.toggle("active",x===b));filterSvc();});
    setTimeout(filterSvc,600);}
  // Order calculator
  const cs=$("calcService"),cq=$("calcQty");
  function calc(){if(!cs)return;const rate=+cs.value,qty=+cq.value,total=Math.round(rate*qty/1000);
    $("calcQtyLabel").textContent=qty.toLocaleString("en-PK");
    $("calcTotal").textContent="Rs "+total.toLocaleString("en-PK");
    $("calcPer").textContent="Rate: Rs "+rate+" / 1,000";
    const name=cs.options[cs.selectedIndex].text;
    $("calcOrder").href=waLink("Assalam-o-Alaikum Khursheed bhai! Mujhe "+name+" chahiye, quantity "+qty.toLocaleString("en-PK")+" (andaza Rs "+total+").");}
  if(cs){cs.onchange=calc;cq.oninput=calc;calc();}
  // Newsletter WhatsApp subscribe
  const nf=$("newsForm");if(nf)nf.onsubmit=e=>{e.preventDefault();
    window.open(waLink("Assalam-o-Alaikum! Main "+($("newsName").value||"")+" — mujhe offers WhatsApp par bhejna 📩"),"_blank");};
  // Share + CV print
  const sb=$("shareBtn");if(sb)sb.onclick=async()=>{const data={title:document.title,text:"Khursheed — SMM Panel Owner 🚀",url:location.href};
    if(navigator.share){try{await navigator.share(data);}catch(e){}}
    else{try{await navigator.clipboard.writeText(location.href);toast("Link copy ho gaya 🔗");}catch(e){toast(location.href);}}};
  const sw=$("shareWa");if(sw)sw.href="https://wa.me/?text="+encodeURIComponent("Khursheed ka VIP Portfolio dekho 🚀 "+location.href);
  const cv=$("cvBtn");if(cv)cv.onclick=()=>window.print();
  // Language toggle Roman Urdu / English (headings + nav)
  const lb=$("langBtn");let lang=localStorage.getItem("khLang")||"en";
  function setLang(l){lang=l;localStorage.setItem("khLang",l);lb.textContent=l==="en"?"UR":"EN";
    document.querySelectorAll("[data-en][data-ur]").forEach(el=>el.innerHTML=l==="en"?el.dataset.en:el.dataset.ur);}
  if(lb){lb.onclick=()=>setLang(lang==="en"?"ur":"en");setLang(lang);}
})();

/* v7: ensure videos actually play (autoplay policies) */
(function(){
  const vids=[...document.querySelectorAll("video")];
  vids.forEach(v=>{ v.muted=true; v.setAttribute("muted",""); v.playsInline=true;
    const tryPlay=()=>{ const p=v.play(); if(p) p.catch(()=>{}); };
    if(v.readyState>=2) tryPlay(); else v.addEventListener("canplay",tryPlay,{once:true});
  });
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ const p=e.target.play(); if(p)p.catch(()=>{}); }
    else if(e.target.id!=="profileVideo") e.target.pause();
  }),{threshold:.15});
  vids.forEach(v=>io.observe(v));
  addEventListener("pointerdown",()=>vids.forEach(v=>{const r=v.getBoundingClientRect(); if(r.bottom>0&&r.top<innerHeight){const p=v.play(); if(p)p.catch(()=>{});}}),{once:true});
})();
