// Ajoute à l'agent : photos des projets + architecture animée (à charger après agent.js)
(() => {
const log = document.getElementById("ag-log");
if (!log) return;
const P = [
  [/steg/i, "STEG Expert BI", ["interface-app", "vue-globale", "agent-accueil", "shap"]],
  [/distrisys/i, "Distrisys", ["distrisys-vue", "distrisys-commercial", "distrisys-budget"]],
  [/bbt/i, "BBT", ["bbt-dashboard", "bbt-architecture"]],
  [/crm/i, "CRM Santé", ["crm-dashboard", "crm-calendrier", "crm-ordonnance"]]
];
const ARCHI = /archit|pipeline|sch[eé]ma|shema|معماري|هندسة البيانات/i;
const STEPS = [["📥", "Sources", "Incidents · Réseau · Clients · Météo", "56,189,248"], ["⚙️", "Pipeline ETL", "Python · PySpark", "251,146,60"],
  ["🗄️", "Entrepôt & cube", "SQL Server · SSAS", "45,212,191"], ["📊", "Analyse", "Power BI · XGBoost · What-If", "244,114,182"], ["🤖", "Agent IA", "Question → Llama 3.1 → MDX", "167,139,250"]];

document.head.insertAdjacentHTML("beforeend", `<style>
@media (min-width:601px){#ag{width:420px;height:min(660px,calc(100dvh - 130px))}}
.agm{align-self:stretch;flex:none;direction:ltr;padding:12px;border-radius:20px;background:linear-gradient(160deg,#122443,#0a1224);border:1px solid #ffffff14;box-shadow:0 14px 34px #0009;animation:agmIn .5s both}
.agm-t{font-weight:800;font-size:14px;margin:0 0 10px;background:linear-gradient(90deg,#2dd4bf,#60a5fa,#c084fc,#2dd4bf);background-size:200%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:agmShine 4s linear infinite}
.agm-g{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;scrollbar-width:thin;scrollbar-color:#21c6b766 transparent}
.agm-c{position:relative;flex:0 0 86%;height:165px;border-radius:14px;overflow:hidden;cursor:zoom-in;scroll-snap-align:start;border:1px solid #21c6b755;animation:agmIn .6s both}
.agm-c img{width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .6s}
.agm-c:hover img{transform:scale(1.1)}
.agm-c::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 40%,#ffffff40 50%,transparent 60%) no-repeat -200% 0/250% 100%;animation:agmSweep 3.5s infinite}
.agm-c small{position:absolute;z-index:1;right:8px;bottom:8px;padding:3px 10px;border-radius:20px;background:#050a14d9;color:#fff;font-size:11px;font-weight:600}
.agm-s{display:flex;gap:11px;align-items:center;padding:8px 10px;border-radius:14px;border:1px solid rgba(var(--c),.5);background:linear-gradient(90deg,rgba(var(--c),.22),rgba(var(--c),.04));animation:agmIn .5s both,agmGlow 5s infinite}
.agm-s span{width:38px;height:38px;flex:none;display:grid;place-items:center;border-radius:12px;font-size:20px;background:rgba(var(--c),.28);box-shadow:0 0 14px rgba(var(--c),.6)}
.agm-s b{display:block;font-size:13.5px;color:#fff}.agm-s small{color:#b9cbe3;font-size:11.5px}
.agm-l{width:3px;height:14px;margin-left:28px;position:relative;background:rgba(var(--c),.45)}
.agm-l::after{content:"";position:absolute;left:-3px;width:9px;height:9px;border-radius:50%;background:#fff;box-shadow:0 0 12px 4px rgb(var(--c));animation:agmFlow 1s linear infinite}
#agm-z{position:fixed;inset:0;z-index:60;background:#030712f5;backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;cursor:zoom-out;animation:agmFade .3s}
#agm-z img{max-width:100%;max-height:88vh;border-radius:16px;border:1px solid #21c6b7;box-shadow:0 0 70px #21c6b755;animation:agmIn .4s}
@keyframes agmIn{from{opacity:0;transform:translateY(16px) scale(.95)}}
@keyframes agmFade{from{opacity:0}}
@keyframes agmShine{to{background-position:200%}}
@keyframes agmSweep{60%,100%{background-position:200% 0}}
@keyframes agmFlow{from{top:-5px}to{top:11px}}
@keyframes agmGlow{0%,18%{box-shadow:0 0 22px rgba(var(--c),.75)}28%,100%{box-shadow:none}}
</style>`);

const block = () => { const d = document.createElement("div"); d.className = "agm"; return d; };
const show = d => { log.append(d); setTimeout(() => log.scrollTop += d.getBoundingClientRect().top - log.getBoundingClientRect().top - 8, 50); };
function zoom(src) {
  const z = document.createElement("div"); z.id = "agm-z";
  const i = new Image(); i.src = src; z.append(i); z.onclick = () => z.remove(); document.body.append(z);
}
function gallery(title, names) {
  const d = block();
  d.innerHTML = `<div class="agm-t">📸 ${title} · glissez pour voir</div><div class="agm-g"></div>`;
  names.forEach((n, k) => {
    const c = document.createElement("div"), i = new Image(), t = document.createElement("small");
    c.className = "agm-c"; c.style.animationDelay = k * .12 + "s";
    i.src = `images/${n}.png`; i.alt = title; i.onerror = () => c.remove();
    t.textContent = `🔍 ${k + 1}/${names.length}`;
    c.append(i, t); c.onclick = () => zoom(i.src); d.lastChild.append(c);
  });
  show(d);
}
function archi() {
  const d = block();
  d.innerHTML = `<div class="agm-t">🏗️ Architecture STEG Expert BI</div>` + STEPS.map(([e, t, s, c], i) =>
    `${i ? `<div class="agm-l" style="--c:${c}"></div>` : ""}<div class="agm-s" style="--c:${c};animation-delay:${i * .15}s,${i}s"><span>${e}</span><div><b>${t}</b><small>${s}</small></div></div>`).join("");
  show(d);
}

let question = "";
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
  if (n.nodeName !== "P") return;
  if (n.classList.contains("me")) { question = n.textContent; return; }
  if (!question) return;
  const q = question; question = "";
  if (ARCHI.test(q)) return archi();
  const found = P.filter(([re]) => re.test(n.textContent));
  if (found.length === 1) gallery(found[0][1], found[0][2]);
  else if (found.length > 1 && /projet|project|مشاريع/i.test(n.textContent)) gallery("Mes projets", found.map(f => f[2][0]));
}))).observe(log, { childList: true });

const chips = document.querySelector(".ag-chips");
if (chips) {
  const b = document.createElement("button"); b.type = "button"; b.textContent = "🏗️ Architecture";
  b.onclick = e => { e.stopPropagation(); archi(); };
  chips.append(b);
}
})();
