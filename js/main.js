const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const EMAIL="miteshprajapati936@gmail.com";
// Theme (persisted)
const root=document.documentElement;root.dataset.theme=localStorage.getItem("theme")||"dark";
$("#theme").onclick=()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";localStorage.setItem("theme",root.dataset.theme)};
// Mobile menu
$("#menu").onclick=e=>{const o=$("nav ul").classList.toggle("open");e.target.setAttribute("aria-expanded",o)};
$$("nav ul a").forEach(a=>a.onclick=()=>$("nav ul").classList.remove("open"));
// Scroll progress + back-to-top
addEventListener("scroll",()=>{const h=document.documentElement;$("#bar").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";$("#top").style.display=h.scrollTop>600?"block":"none"});
$("#top").onclick=()=>scrollTo({top:0});
// Typed titles
const titles=["Data Science","Machine Learning","Generative AI","Data Analytics"];let ti=0;
if(matchMedia("(prefers-reduced-motion:reduce)").matches){$("#typed").textContent=titles.join(" | ")}
else setInterval(()=>{$("#typed").textContent=titles[ti++%titles.length]},1800);
// Stats computed from data (no invented numbers)
const verified=PROJECTS.filter(p=>p.verified).length;
$("#s-proj").textContent=PROJECTS.length;$("#s-ver").textContent=verified;
// Projects
let cat="All Projects",q="";
$("#filters").innerHTML=CATEGORIES.map(c=>`<button class="btn" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join("");
$("#filters").onclick=e=>{if(!e.target.dataset.c)return;cat=e.target.dataset.c;$$("#filters .btn").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===cat));render()};
$("#search").oninput=e=>{q=e.target.value.toLowerCase();render()};
function render(){
 const list=PROJECTS.map((p,i)=>({p,i})).filter(({p})=>(cat==="All Projects"||p.cat.includes(cat))&&(p.t+p.tools.join(" ")+p.problem).toLowerCase().includes(q));
 $("#projects").innerHTML=list.map(({p,i})=>`<article class="card"><div class="thumb" aria-hidden="true"></div><h3>${p.t}</h3>
 ${p.status?`<span class="pend">${p.status}</span>`:!p.verified?`<span class="pend">Description pending review</span>`:""}
 <p>${p.problem}</p><div class="tags">${p.tools.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
 <div class="row"><button class="btn" data-i="${i}">View Details</button>${p.repo?`<a class="btn" href="${p.repo}" target="_blank" rel="noopener">GitHub</a>`:""}${p.demo?`<a class="btn p" href="${p.demo}" target="_blank" rel="noopener">Live Demo</a>`:""}</div></article>`).join("")||"<p>No projects match.</p>";
}
$("#projects").onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;const p=PROJECTS[i];
 $("#dlg-body").innerHTML=`<h3>${p.t}</h3><p><b>Business problem:</b> ${p.problem}</p><p><b>Approach:</b> ${p.approach}</p><p><b>Tools:</b> ${p.tools.join(", ")}</p><p><b>Results:</b> ${p.result}</p>`;$("#dlg").showModal()};
$("#close").onclick=()=>$("#dlg").close();render();
// Copy email + contact form (mailto fallback: no backend needed)
$("#copy").onclick=async e=>{await navigator.clipboard.writeText(EMAIL);e.target.textContent="Copied!";setTimeout(()=>e.target.textContent="Copy Email",1500)};
$("#form").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href=`mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio enquiry from "+f.get("n"))}&body=${encodeURIComponent(f.get("m"))}`};
// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target)}}),{threshold:.1});$$(".rv").forEach(el=>io.observe(el));
