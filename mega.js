/* v6 mega features */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const wa=t=>"https://wa.me/923096755353?text="+encodeURIComponent(t);
/* countdown: next midnight PKT-ish, resets daily */
function tickCount(){
  const end=new Date(); end.setHours(23,59,59,999);
  let s=Math.max(0,Math.floor((end-Date.now())/1000));
  const h=String(Math.floor(s/3600)).padStart(2,"0"),m=String(Math.floor(s%3600/60)).padStart(2,"0"),sec=String(s%60).padStart(2,"0");
  if($("cdH")){$("cdH").textContent=h;$("cdM").textContent=m;$("cdS").textContent=sec;}
}
setInterval(tickCount,1000);tickCount();
/* 3D carousel */
const car=$("carousel3d");
if(car){
  const figs=[...car.children],n=figs.length;let ang=0;
  const place=()=>figs.forEach((f,i)=>{f.style.transform=`rotateY(${i*360/n}deg) translateZ(${window.innerWidth<640?300:430}px)`;});
  place();addEventListener("resize",place);
  const spin=d=>{ang+=d*360/n;car.style.transform=`rotateY(${ang}deg)`;};
  $("carPrev").onclick=()=>spin(1);$("carNext").onclick=()=>spin(-1);
  let auto=setInterval(()=>spin(-1),3200);
  car.parentElement.addEventListener("pointerenter",()=>clearInterval(auto));
  car.parentElement.addEventListener("pointerleave",()=>{clearInterval(auto);auto=setInterval(()=>spin(-1),3200);});
  let startX=null;
  car.addEventListener("pointerdown",e=>startX=e.clientX);
  car.addEventListener("pointerup",e=>{if(startX!==null&&Math.abs(e.clientX-startX)>35)spin(e.clientX>startX?1:-1);startX=null;});
}
/* flip cards tap */
document.querySelectorAll(".flip").forEach(f=>f.addEventListener("click",()=>f.classList.toggle("flipped")));
/* dashboard chart + counters */
const cv=$("dashChart");
if(cv){
  const ctx=cv.getContext("2d");let t=0;
  function draw(){
    const w=cv.width=cv.offsetWidth*2,h=cv.height=360;ctx.clearRect(0,0,w,h);
    const grad=ctx.createLinearGradient(0,0,w,0);grad.addColorStop(0,"#7c3aed");grad.addColorStop(.55,"#2563eb");grad.addColorStop(1,"#ec4899");
    ctx.beginPath();
    for(let x=0;x<=w;x+=14){const y=h*.62-Math.sin(x/130+t)*52-Math.sin(x/47+t*1.7)*24-x/w*90;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
    ctx.strokeStyle=grad;ctx.lineWidth=7;ctx.lineJoin="round";ctx.stroke();
    ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fillStyle="rgba(124,58,237,.14)";ctx.fill();
    t+=.035;requestAnimationFrame(draw);
  }draw();
  document.querySelectorAll("[data-count]").forEach(el=>{
    const target=+el.dataset.count;let cur=0;const step=Math.max(1,Math.ceil(target/70));
    const iv=setInterval(()=>{cur+=step;if(cur>=target){cur=target;clearInterval(iv);}el.textContent=cur.toLocaleString()+(el.dataset.suffix||"");},28);
  });
}
/* advanced calculator */
const rates={instagram:130,tiktok:90,youtube:420,facebook:110,telegram:160,whatsapp:200};
function advCalc(){
  if(!$("advService"))return;
  const svc=$("advService").value,qty=+$("advQty").value||0;
  const base=rates[svc]*qty/1000;
  const disc=qty>=50000?.22:qty>=10000?.15:qty>=5000?.08:0;
  const total=Math.max(50,Math.round(base*(1-disc)));
  $("advQtyLabel").textContent=qty.toLocaleString();
  $("advTotal").textContent="Rs "+total.toLocaleString();
  $("advUsd").textContent="$"+(total/280).toFixed(2);
  $("advSave").textContent=disc?("Rs "+Math.round(base*disc).toLocaleString()+" bachat 🎉"):"Bulk par discount milega";
  $("advOrder").href=wa(`Assalamualaikum Khursheed! Mujhe ${svc} service chahiye, quantity ${qty.toLocaleString()}, andaza total Rs ${total.toLocaleString()}. Detail bata dein.`);
}
["advService","advQty"].forEach(id=>{if($(id))$(id).addEventListener("input",advCalc);});advCalc();
/* reveal variants */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");}),{threshold:.14});
document.querySelectorAll(".reveal-left,.reveal-right,.reveal-zoom").forEach(el=>io.observe(el));
/* cursor trail */
let lastTrail=0;
addEventListener("pointermove",e=>{
  if(Date.now()-lastTrail<55||matchMedia("(prefers-reduced-motion: reduce)").matches)return;lastTrail=Date.now();
  const d=document.createElement("span");d.className="trail-dot";const s=8+Math.random()*14;
  d.style.cssText=`left:${e.clientX-s/2}px;top:${e.clientY-s/2}px;width:${s}px;height:${s}px`;
  document.body.appendChild(d);setTimeout(()=>d.remove(),820);
});
/* particle modes: tint existing canvas via CSS filter */
document.querySelectorAll("[data-pmode]").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("[data-pmode]").forEach(x=>x.classList.remove("active"));b.classList.add("active");
  const p=$("particles");if(!p)return;
  p.style.filter={violet:"none",gold:"hue-rotate(75deg) saturate(1.5)",ocean:"hue-rotate(-55deg) saturate(1.4)",mono:"grayscale(1) opacity(.65)"}[b.dataset.pmode]||"none";
});
/* chat FAQ bot */
const answers=[
 [/rate|price|qeemat|kitn/i,"Rates service par depend karte hain. Calculator section mein quantity daalo, andaza total aa jayega. Asal live rate panel par hai: khursheedsmm.free.je"],
 [/order|kaise|kese/i,"Order asaan hai: panel par account banao, Rs 50 se balance add karo, service choose karke link aur quantity daal do. Password kabhi nahi chahiye!"],
 [/deposit|balance|payment|paisa/i,"Minimum deposit sirf Rs 50 hai. Payment detail ke liye WhatsApp par message karo: 0309 6755353"],
 [/refill|drop/i,"Jin services par refill likha hai, drop honay par free refill milta hai. Service choose karte waqt refill wala option dekho."],
 [/time|delivery|dair|jaldi/i,"Zyada tar services minutes mein start ho jati hain. Har service par start time panel par likha hota hai."],
 [/reseller|api/i,"Reseller rates sab se sasti hain aur API bhi milta hai. WhatsApp par 'Reseller' likh kar bhejo, detail mil jayegi."],
 [/salam|hello|hi|hey/i,"Wa alaikum assalam! Main Khursheed ka assistant hun 🤖 Rate, order, refill ya reseller — jo poochna hai poocho!"]
];
function addMsg(text,me){const box=$("chatMsgs");if(!box)return;const d=document.createElement("div");d.className="chat-msg"+(me?" me":"");d.textContent=text;box.appendChild(d);box.scrollTop=box.scrollHeight;}
function reply(q){
  const found=answers.find(([re])=>re.test(q));
  setTimeout(()=>addMsg(found?found[1]:"Is ka jawab WhatsApp par sab se sahi milega 💬 Neeche button se seedha Khursheed se baat karo.",false),450);
}
if($("chatBtn")){
  $("chatBtn").onclick=()=>{$("chatBox").classList.toggle("open");if(!$("chatMsgs").children.length)addMsg("Assalamualaikum! 👋 Main Khursheed ka assistant hun. Rate, order ya refill ke baray mein poocho.",false);};
  $("chatForm").addEventListener("submit",e=>{e.preventDefault();const v=$("chatInput").value.trim();if(!v)return;addMsg(v,true);$("chatInput").value="";reply(v);});
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{addMsg(b.dataset.q,true);reply(b.dataset.q);});
}
})();
