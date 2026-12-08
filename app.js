const $ = (s,root=document)=>root.querySelector(s);
const fallback = {
  churchName:"Folawiyo Bankole Memorial Methodist Church",shortName:"FBMMC Ikate",eyebrow:"A place to belong • A faith to live",
  heroTitle:"Rooted in faith.\nGrowing in love.",heroText:"A church family in Ikate, Surulere, Lagos. Come as you are, worship with us, and find a community walking together in faith.",
  serviceTimes:[{label:"Sunday Worship",time:"Service time to be confirmed"},{label:"Midweek Gathering",time:"Schedule to be confirmed"}],
  address:"Ikate, Surulere, Lagos, Nigeria",phone:"Church contact to be confirmed",email:"Church email to be confirmed",
  aboutIntro:"FBMMC Ikate is a Methodist church community in Lagos. We gather to worship, grow in faith, serve our neighbours and build meaningful relationships across generations.",
  welcomeMessage:"Whether you are visiting for the first time, returning to church, or looking for a place to grow, you are welcome here.",
  ministries:[],events:[],sermons:[],announcements:[],giving:{intro:"Your generosity supports the ministry and work of the church. Please contact the church office for verified giving instructions."}
};
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(d){
  $("#heroEyebrow").textContent=d.eyebrow||fallback.eyebrow;
  $("#heroTitle").innerHTML=esc(d.heroTitle||fallback.heroTitle).replace(/\n/g,"<br>").replace(/Growing in love\./,"<em>Growing in love.</em>");
  $("#heroText").textContent=d.heroText||fallback.heroText;
  $("#welcomeMessage").textContent=d.welcomeMessage||fallback.welcomeMessage;
  $("#aboutIntro").textContent=d.aboutIntro||fallback.aboutIntro;
  $("#churchAddress").textContent=d.address||fallback.address;
  $("#churchPhone").textContent=d.phone||fallback.phone;
  $("#churchEmail").textContent=d.email||fallback.email;
  $("#mapLink").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(d.address||fallback.address);
  $("#givingIntro").textContent=(d.giving&&d.giving.intro)||fallback.giving.intro;
  const times=d.serviceTimes||fallback.serviceTimes;
  $("#serviceTimes").innerHTML=times.map(x=>'<div><strong>'+esc(x.label)+'</strong><span>'+esc(x.time)+'</span></div>').join("");
  $("#visitServiceTimes").innerHTML=times.map(x=>'<p><strong>'+esc(x.label)+':</strong> '+esc(x.time)+'</p>').join("");
  $("#ministryGrid").innerHTML=(d.ministries||[]).map((m,i)=>'<article class="ministry-card reveal"><span class="card-no">0'+(i+1)+'</span><h3>'+esc(m.name)+'</h3><p>'+esc(m.description)+'</p><small>'+esc(m.status||"Details to be confirmed")+'</small></article>').join("")||'<div class="empty-state">Ministry information will be published here.</div>';
  $("#sermonList").innerHTML=(d.sermons||[]).map(s=>'<article class="sermon-row"><span class="sermon-date">'+esc(s.date||"")+'</span><div><h3>'+esc(s.title)+'</h3><p>'+esc(s.speaker||"FBMMC Ikate")+(s.scripture?" · "+esc(s.scripture):"")+'</p></div><a href="'+esc(s.url||"#")+'" target="_blank" rel="noopener">Listen ↗</a></article>').join("")||'<div class="empty-state">Sermons and recordings will be published here soon.</div>';
  $("#eventGrid").innerHTML=(d.events||[]).map(e=>'<article class="event-card"><span class="event-date">'+esc(e.date||"Date to be announced")+(e.time?" · "+esc(e.time):"")+'</span><h3>'+esc(e.title)+'</h3><p>'+esc(e.description||"More details will be shared soon.")+'</p></article>').join("")||'<div class="empty-state">Church events and announcements will be shared here.</div>';
  const announcement=(d.announcements||[]).filter(a=>a.active!==false)[0];if(announcement){$("#announcement").hidden=false;$("#announcement").textContent=announcement.title+(announcement.message?" — "+announcement.message:"");}
  if(d.email&&d.email.includes("@")){$("#contactButton").href="mailto:"+d.email;$("#contactButton").setAttribute("aria-label","Email the church");}
  if(d.phone&&d.phone.match(/[0-9]{7}/)){$("#churchPhone").textContent=d.phone;}
  $("#year").textContent=new Date().getFullYear();
  observeReveals();
}
function observeReveals(){const els=document.querySelectorAll(".reveal:not(.visible)");if(!("IntersectionObserver"in window)){els.forEach(e=>e.classList.add("visible"));return;}const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target);}}),{threshold:.12});els.forEach(e=>io.observe(e));}
async function loadContent(){try{const r=await fetch("/api/admin?action=content",{headers:{Accept:"application/json"}});if(!r.ok)throw new Error("content unavailable");const data=await r.json();render({...fallback,...data});}catch(e){render(fallback);}}
const toggle=$("#menuToggle"),nav=$("#primaryNav");toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");}));
$("#textSmaller")?.addEventListener("click",()=>document.body.classList.remove("large-text"));$("#textLarger")?.addEventListener("click",()=>document.body.classList.add("large-text"));
const motion=$("#motionToggle");motion?.addEventListener("click",()=>{const on=document.body.classList.toggle("reduce-motion");motion.textContent=on?"Motion: off":"Motion: on";motion.setAttribute("aria-pressed",String(on));});
loadContent();observeReveals();
