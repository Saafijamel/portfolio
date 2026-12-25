// Section vidéo « STEG Expert BI en 60 secondes » (FR / EN / AR)
(() => {
const T = {
  fr: ["À LA UNE", "STEG Expert BI en 60 secondes", "De la connexion à la décision : tableaux de bord, agent IA, explicabilité et simulation.", ["Connexion", "Power BI", "Agent IA", "Criticité & SHAP", "Rapport PDF", "What-If"]],
  en: ["FEATURED", "STEG Expert BI in 60 seconds", "From login to decision: dashboards, AI agent, explainability and simulation.", ["Login", "Power BI", "AI Agent", "Criticality & SHAP", "PDF Report", "What-If"]],
  ar: ["مشروع مميز", "مشروع STEG في 60 ثانية", "من تسجيل الدخول إلى القرار: لوحات المتابعة، الوكيل الذكي، التفسير والمحاكاة.", ["الدخول", "Power BI", "الوكيل الذكي", "الخطورة و SHAP", "تقرير PDF", "محاكاة"]]
};
const START = [0, 8, 22, 37, 51, 55]; // début de chaque chapitre (secondes)
const target = document.getElementById("projects");
if (!target) return;
document.head.insertAdjacentHTML("beforeend", `<style>
#video{text-align:center}
#video>p:not(.section-label){margin-inline:auto}
.vd-box{max-width:1080px;margin:30px auto 0;padding:2px;border-radius:22px;background:linear-gradient(135deg,var(--a),var(--b),#b06bff);box-shadow:0 30px 90px #000a,0 0 60px #21c6b733}
.vd-box video{display:block;width:100%;aspect-ratio:16/9;border-radius:20px;background:#0a1324}
.vd-ch{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:20px}
.vd-ch button{font:600 13.5px Inter,Cairo,sans-serif;padding:9px 16px;border-radius:30px;border:1px solid var(--line);background:#ffffff08;color:var(--mut);cursor:pointer;transition:.25s}
.vd-ch button:hover{border-color:var(--a);color:#fff}
.vd-ch button.on{border-color:transparent;background:linear-gradient(135deg,var(--a),#18a0c9);color:#06121d}
</style>`);
target.insertAdjacentHTML("beforebegin", `<section id="video" class="section">
<p class="section-label"></p><h2></h2><p class="vd-intro"></p>
<div class="vd-box"><video src="images/steg-demo.mp4" poster="images/steg-demo.jpg" controls muted loop playsinline preload="metadata"></video></div>
<div class="vd-ch">${START.map(() => '<button type="button"></button>').join("")}</div>
</section>`);
const sec = document.getElementById("video"), video = sec.querySelector("video"), btns = [...sec.querySelectorAll(".vd-ch button")];
function render(lang) {
  const [label, title, intro, chapters] = T[lang] || T.fr;
  sec.querySelector(".section-label").textContent = label;
  sec.querySelector("h2").textContent = title;
  sec.querySelector(".vd-intro").textContent = intro;
  btns.forEach((b, i) => b.textContent = chapters[i]);
}
render(window.PortfolioLang ? window.PortfolioLang.get() : "fr");
document.addEventListener("sitelangchange", e => render(e.detail.lang));
btns.forEach((b, i) => b.onclick = () => { video.currentTime = START[i]; video.play(); });
video.addEventListener("timeupdate", () => {
  const cur = START.filter(s => video.currentTime >= s).length - 1;
  btns.forEach((b, i) => b.classList.toggle("on", i === cur));
});
// lecture automatique (sans son) quand la vidéo est visible
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  new IntersectionObserver(([e]) => e.isIntersecting ? video.play().catch(() => {}) : video.pause(), { threshold: .5 }).observe(video);
})();
