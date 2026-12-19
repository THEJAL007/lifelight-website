(() => {
const $ = (s, p = document) => p.querySelector(s), cfg = window.LIFELIGHT.links;
const T = {
 en:{}, 
 hi:{nav_founder:"संस्थापक",nav_events:"कार्यक्रम",nav_vision:"दृष्टि",nav_ministries:"सेवकाई",nav_leaders:"नेतृत्व",nav_stories:"गवाही",nav_contact:"संपर्क",partner:"साझेदार बनें",hero_title:"लाइफलाइट में आपका स्वागत है",hero_text:"मसीह के लिए युवाओं को प्रशिक्षित और सशक्त करने वाली अंतर्राष्ट्रीय, अंतर-सांप्रदायिक सेवकाई।",hero_cta1:"संस्थापक का पत्र",hero_cta2:"शिविर देखें",letter_h:"संस्थापक अध्यक्ष का पत्र",events_h:"आगामी कार्यक्रम",vm_h:"दृष्टि और मिशन",min_h:"सेवकाई",dep_h:"विभाग",camp_h:"युवा शिविर और हमारी शक्ति",team_h:"टीम के सदस्य",inst_h:"विशेषज्ञ प्रशिक्षक",story_h:"हमारे विद्यार्थी क्या कहते हैं",partner_h:"अभिषिक्त युवा नेताओं को तैयार करने में सहयोग करें",news_h:"न्यूज़लेटर के लिए साइन अप करें"},
 ml:{nav_founder:"സ്ഥാപകൻ",nav_events:"പരിപാടികൾ",nav_vision:"ദർശനം",nav_ministries:"ശുശ്രൂഷകൾ",nav_leaders:"നേതൃത്വം",nav_stories:"സാക്ഷ്യങ്ങൾ",nav_contact:"ബന്ധപ്പെടുക",partner:"പങ്കാളിയാകുക",hero_title:"ലൈഫ്‌ലൈറ്റിലേക്ക് സ്വാഗതം",hero_text:"ക്രിസ്തുവിനായി യുവജനങ്ങളെ പരിശീലിപ്പിക്കുകയും ശക്തീകരിക്കുകയും ചെയ്യുന്ന അന്താരാഷ്ട്ര, സഭാവിഭാഗാതീത ശുശ്രൂഷ.",hero_cta1:"സ്ഥാപകന്റെ കത്ത്",hero_cta2:"ക്യാമ്പുകൾ കാണുക",letter_h:"സ്ഥാപക പ്രസിഡന്റിന്റെ കത്ത്",events_h:"വരാനിരിക്കുന്ന പരിപാടികൾ",vm_h:"ദർശനവും ദൗത്യവും",min_h:"ശുശ്രൂഷകൾ",dep_h:"വിഭാഗങ്ങൾ",camp_h:"യൂത്ത് ക്യാമ്പുകളും ശക്തിയും",team_h:"ടീം അംഗങ്ങൾ",inst_h:"വിദഗ്ധ പരിശീലകർ",story_h:"ഞങ്ങളുടെ വിദ്യാർത്ഥികൾ പറയുന്നു",partner_h:"അഭിഷിക്ത യുവനേതാക്കളെ വളർത്താൻ സഹായിക്കുക",news_h:"ന്യൂസ്‌ലെറ്റർ സൈൻ അപ്പ്"}
};
const en = {}; document.querySelectorAll("[data-i18n]").forEach(e => en[e.dataset.i18n] = e.textContent);
function setLang(l){ document.documentElement.lang = l;
 document.querySelectorAll("[data-i18n]").forEach(e => { const k = e.dataset.i18n; e.textContent = (T[l] && T[l][k]) || en[k]; });
 if(slides.length) show(cur); }
$("#lang").addEventListener("change", e => setLang(e.target.value));

document.querySelectorAll("[data-link]").forEach(a => { const u = cfg[a.dataset.link];
 if(u){ a.href = u; a.target = "_blank"; a.rel = "noopener"; } else { a.classList.add("link-off"); a.title = "Link coming soon"; a.addEventListener("click", e => e.preventDefault()); } });
const burger = $(".burger"), menu = $("#menu");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.addEventListener("click", () => menu.classList.remove("open"));
document.querySelectorAll("img.ph, .logo").forEach(i => i.addEventListener("error", () => { i.style.visibility = "hidden"; }));

let slides = [], cur = 0, timer;
function show(i){ cur = i; const s = slides[i], l = $("#lang").value;
 if(i > 0 || l === "en"){ $("#slideTitle").textContent = s.title; $("#slideText").textContent = s.text; }
 else { $("#slideTitle").textContent = T[l].hero_title; $("#slideText").textContent = T[l].hero_text; }
 [...$("#dots").children].forEach((d, n) => d.classList.toggle("on", n === i)); }
fetch("data/slides.json").then(r => r.json()).then(d => { slides = d;
 d.forEach((_, i) => { const b = document.createElement("button"); b.setAttribute("aria-label", "Slide " + (i + 1)); b.onclick = () => { show(i); restart(); }; $("#dots").append(b); });
 show(0); restart(); }).catch(() => {});
function restart(){ clearInterval(timer); if(!matchMedia("(prefers-reduced-motion:reduce)").matches) timer = setInterval(() => show((cur + 1) % slides.length), 6000); }

const events = [];
function renderEvents(){ const box = $("#eventList"); box.innerHTML = "";
 events.sort((a, b) => new Date(a.date) - new Date(b.date)).forEach((e, i) => {
  const el = document.createElement("article"); el.className = "event";
  const when = new Date(e.date).toLocaleString("en-IN", {dateStyle: "long", timeStyle: "short"});
  el.innerHTML = `<div class="poster"><img alt="" src="${e.image || ""}"><span>${e.title}</span></div><div class="info"><h3></h3><p></p><div class="count" data-d="${e.date}"></div></div>`;
  const img = el.querySelector("img"); img.onerror = () => img.remove();
  el.querySelector("h3").textContent = e.title;
  el.querySelector("p").textContent = `${when}${e.end ? " to " + e.end : ""}. ${e.venue || ""}${e.price ? " Ticket: " + e.price : ""}`;
  if(e.link){ const a = document.createElement("a"); a.className = "btn"; a.href = e.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Register"; el.querySelector(".info").append(a); }
  box.append(el); }); tick(); }
function tick(){ document.querySelectorAll(".count").forEach(c => { let ms = new Date(c.dataset.d) - Date.now();
 if(ms <= 0){ c.innerHTML = "<b>Event started</b>"; return; }
 const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
 c.innerHTML = [["Days", d], ["Hours", h], ["Mins", m], ["Secs", s]].map(x => `<div><b>${x[1]}</b><span>${x[0]}</span></div>`).join(""); }); }
setInterval(tick, 1000);
fetch("data/events.json").then(r => r.json()).then(d => { events.push(...d); renderEvents(); }).catch(() => { $("#eventList").textContent = "Events will appear here."; });

const person = (p, role) => { const a = document.createElement("article"); a.className = "person";
 const img = new Image(); img.alt = p.name; img.src = p.photo; img.onerror = () => img.remove(); a.append(img);
 const d = document.createElement("div"); d.textContent = p.name; const s = document.createElement("span"); s.textContent = role; d.append(s); a.append(d); return a; };
fetch("data/team.json").then(r => r.json()).then(d => { d.forEach(p => $("#teamList").append(person(p, p.role)));
 d.filter(p => p.expert).forEach(p => $("#instList").append(person(p, "Instructor"))); }).catch(() => {});

$("#newsForm").addEventListener("submit", e => { e.preventDefault(); const m = $("#newsMsg"), em = e.target.querySelector("input").value;
 if(!cfg.newsletterForm){ m.textContent = "Signup is not connected yet."; return; }
 const fd = new FormData(); fd.append(cfg.newsletterField, em);
 fetch(cfg.newsletterForm, {method: "POST", mode: "no-cors", body: fd}).then(() => { m.textContent = "Thank you. You are signed up."; e.target.reset(); }).catch(() => { m.textContent = "Could not sign up. Please try again."; }); });

const ed = $("#editor");
$("#editorBtn").addEventListener("click", () => ed.showModal());
$("#editForm").addEventListener("submit", e => { if(e.submitter.value !== "add") return; const f = new FormData(e.target);
 events.push({title: f.get("title"), date: f.get("date"), venue: f.get("venue"), image: f.get("image"), link: f.get("link")}); renderEvents(); e.target.reset(); });
})();