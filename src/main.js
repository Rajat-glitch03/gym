import { CONFIG } from './config.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const C=CONFIG,tel=C.phone.replace(/[^\d+]/g,"");
const ph=(h,x,y,k)=>{const d=document.createElement("div");d.className="ph";d.style.cssText=`--h:${h};--x:${x||"40%"};--y:${y||"30%"}`;d.innerHTML='<i class="bar"></i>';return d};
$$("[data-cfg=name]").forEach(e=>e.textContent=C.name);$$("[data-cfg=city]").forEach(e=>e.textContent=C.city);
$$("[data-img]").forEach(e=>{const u=C.images[e.dataset.img];if(u){e.classList.add("has");e.insertAdjacentHTML("beforeend",`<img src="${u}" alt="" loading="lazy">`)}});
$("#facts").innerHTML=C.facts.map(f=>`<li><span>${f[0]}</span><b>${f[1]}</b></li>`).join("");
$("#pg").innerHTML=C.programs.map((p,i)=>`<button class="pc zoom rv" data-pre="${p.t}" style="transition-delay:${i*.1}s"><div class="ph" style="--h:${p.h};--x:${p.x};--y:${p.y}"><i class="bar"></i></div><div class="t"><h3>${p.t}</h3><p>${p.d}</p><span class="go">Enquire</span></div></button>`).join("");
$("#tl").innerHTML=C.trainers.map((t,i)=>`<article class="rv" style="transition-delay:${i*.12}s"><div class="ph" style="--h:${t.h}"><i class="bar"></i><span class="demo">Demo portrait</span></div><h3>${t.n}</h3><div class="sp">${t.s}</div><p>${t.b}</p><small>${t.q}</small></article>`).join("");
$("#fg").innerHTML=C.facilities.map((f,i)=>`<div class="zoom"><div class="ph" style="--h:${[16,200,8,190,24,12][i]};--x:${30+i*9}%"><i class="bar"></i></div><h4>${f}</h4></div>`).join("");
/* timetable */
const days=Object.keys(C.timetable);let day=days[(new Date().getDay()+6)%7];
function tt(){$("#days").innerHTML=days.map(d=>`<button role="tab" aria-selected="${d==day}" data-d="${d}">${d}</button>`).join("");
$("#rows").innerHTML=C.timetable[day].map(r=>`<div class="row"><time>${r[0]}</time><b>${r[1]}</b><div class="c" style="color:${C.cats[r[2]]}">${r[2]}</div><span>${r[3]}</span></div>`).join("")}
$("#days").onclick=e=>{const b=e.target.closest("button");if(b){day=b.dataset.d;tt()}};tt();
/* gallery + lightbox */
$("#gg").innerHTML=C.gallery.map((g,i)=>`<button class="zoom" data-i="${i}" aria-label="Open ${g[0]}"><div class="ph" style="--h:${g[1]};--x:${25+i*8}%;aspect-ratio:${g[2]}"><i class="bar"></i></div></button>`).join("");
let gi=0,lastF;const lb=$("#lb");
function show(){const g=C.gallery[gi];$("#lp").style.cssText=`--h:${g[1]};--x:${25+gi*8}%`;$("#lp").innerHTML='<i class="bar"></i><span class="demo">Demo image</span>';$("#lc").textContent=`${g[0]}  ${gi+1} / ${C.gallery.length}`}
function open(i){gi=i;lastF=document.activeElement;show();lb.classList.add("o");$(".lb .x").focus()}
function close(){lb.classList.remove("o");lastF&&lastF.focus()}
const step=n=>{gi=(gi+n+C.gallery.length)%C.gallery.length;show()};
$("#gg").onclick=e=>{const b=e.target.closest("button");if(b)open(+b.dataset.i)};
$(".lb .x").onclick=close;$(".lb .pv").onclick=()=>step(-1);$(".lb .nx").onclick=()=>step(1);lb.onclick=e=>{if(e.target===lb)close()};
addEventListener("keydown",e=>{if(!lb.classList.contains("o"))return;if(e.key=="Escape")close();if(e.key=="ArrowLeft")step(-1);if(e.key=="ArrowRight")step(1)});
/* testimonials */
let ri=0;function rev(){const r=C.reviews[ri];$("#bq").textContent="“"+r[1]+"”";$("#ci").textContent=r[0]}
$("#tn").onclick=()=>{ri=(ri+1)%C.reviews.length;rev()};$("#tp").onclick=()=>{ri=(ri-1+C.reviews.length)%C.reviews.length;rev()};rev();
/* contact */
$("#adr").textContent=C.address;$("#hrs").textContent=C.hours;
[["#ph",C.phone,"tel:"+tel],["#cl","Call now","tel:"+tel],["#wa",C.whatsapp,"https://wa.me/"+C.whatsapp.replace(/\D/g,"")],["#em",C.email,"mailto:"+C.email],["#fe",C.email,"mailto:"+C.email]].forEach(a=>{const e=$(a[0]);e.textContent=a[1];e.href=a[2]});
$("#fa").textContent=C.address;
$("#soc").innerHTML=C.social.map(s=>s[1]?`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`:`<span style="color:#777">${s[0]} (add URL)</span>`).join(" &nbsp; ");
$("#map").innerHTML=C.mapsUrl?`<a class="btn" href="${C.mapsUrl}" target="_blank" rel="noopener">Get directions</a>`:"Add CONFIG.mapsUrl to show a Google Maps link here.";
$("#talk").onclick=e=>{if(C.whatsapp.replace(/\D/g,"").replace(/0/g,"")){e.preventDefault();open2("https://wa.me/"+C.whatsapp.replace(/\D/g,""))}};
const open2=u=>window.open(u,"_blank","noopener");
$("#pr").innerHTML='<option value="">No preference</option><option>Free trial</option>'+C.programs.map(p=>`<option>${p.t}</option>`).join("");
$("#fp").innerHTML=C.programs.map(p=>`<a href="#contact" data-pre="${p.t}">${p.t}</a>`).join("");
$("#yr").textContent=new Date().getFullYear();
document.addEventListener("click",e=>{const a=e.target.closest("[data-pre]");if(a){$("#pr").value=a.dataset.pre;if(a.tagName=="BUTTON"){$("#contact").scrollIntoView({behavior:"smooth"});setTimeout(()=>$("#n").focus({preventScroll:true}),700)}}});
const msg=$("#msg");
$("#fm").onsubmit=async e=>{e.preventDefault();let ok=true;
$$("#fm [required]").forEach(i=>{const er=i.parentNode.querySelector(".er");let m="";if(!i.value.trim())m="Required.";else if(i.type=="email"&&!/^\S+@\S+\.\S+$/.test(i.value))m="Enter a valid email.";else if(i.type=="tel"&&i.value.replace(/\D/g,"").length<7)m="Enter a valid phone number.";er.textContent=m;if(m)ok=false});
if(!ok){msg.style.color="#ff8a65";msg.textContent="Fix the highlighted fields and try again.";return}
const f=Object.fromEntries(new FormData(e.target)),sb=$("#sb");sb.disabled=true;sb.textContent="Sending…";msg.style.color="";msg.textContent="";
const text=`Hi ${C.name}, I'm ${f.name} (${f.phone}). Interested in: ${f.program||"a visit"}${f.date?" on "+f.date:""}. ${f.message}`;
try{if(!C.endpoint)throw 0;const r=await fetch(C.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(f)});if(!r.ok)throw 0;msg.style.color="#9ccc65";msg.textContent="Enquiry sent. We'll be in touch soon.";e.target.reset()}
catch{msg.style.color="#ff8a65";msg.innerHTML=(C.endpoint?"We couldn't send your enquiry. ":"Online sending isn't set up yet. ")+`<a style="border-bottom:1px solid" href="https://wa.me/${C.whatsapp.replace(/\D/g,"")}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Send it on WhatsApp instead</a> or email <a style="border-bottom:1px solid" href="mailto:${C.email}?subject=Enquiry&body=${encodeURIComponent(text)}">${C.email}</a>.`}
sb.disabled=false;sb.textContent="Send enquiry"};
/* nav, reveal, parallax */
const hd=$("#hd"),ln=$("#ln"),bg=$("#bg");
addEventListener("scroll",()=>{hd.classList.toggle("s",scrollY>40);if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&scrollY<innerHeight)$("#heroPh").style.transform=`translateY(${scrollY*.15}px) scale(1.08)`},{passive:true});
bg.onclick=()=>{const o=ln.classList.toggle("o");bg.setAttribute("aria-expanded",o)};ln.onclick=e=>{if(e.target.closest("a")){ln.classList.remove("o");bg.setAttribute("aria-expanded",false)}};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target)}}),{threshold:.15});
$$(".rv,.img-rv,.q").forEach(e=>io.observe(e));
