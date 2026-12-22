// Portfolio de Jamel Saafi — animations
console.log("Bienvenue sur le portfolio de Jamel Saafi !");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Barre de progression + navbar
const nav = $(".navbar"), bar = $("#progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  nav.classList.toggle("scrolled", h.scrollTop > 20);
}, { passive: true });

// Apparition au scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
}), { threshold: 0.12 });
$$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + "ms"; io.observe(el); });

// Lien actif dans le menu
const links = $$(".nav-links a");
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));

// Texte animé
const words = ["entrepôts de données", "tableaux de bord Power BI", "cubes OLAP SSAS", "modèles prédictifs"];
const t = $("#typed");
let w = 0, c = 0, del = false;
(function type() {
  if (reduce) { t.textContent = words[0]; return; }
  const word = words[w];
  t.textContent = word.slice(0, c += del ? -1 : 1);
  let d = del ? 35 : 75;
  if (!del && c === word.length) { del = true; d = 1500; }
  else if (del && c === 0) { del = false; w = (w + 1) % words.length; d = 350; }
  setTimeout(type, d);
})();

// Compteurs
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  cio.unobserve(e.target);
  const el = e.target, end = parseFloat(el.dataset.count), suf = el.dataset.suffix || "";
  const dec = String(end).includes(".") ? 1 : 0, t0 = performance.now();
  (function step(now) {
    const p = reduce ? 1 : Math.min((now - t0) / 1400, 1), v = end * (1 - Math.pow(1 - p, 3));
    el.textContent = v.toFixed(dec).replace(".", ",") + suf;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}), { threshold: 0.6 });
$$("[data-count]").forEach(el => cio.observe(el));

// Halo lumineux qui suit la souris sur les cartes
$$(".glow").forEach(card => card.addEventListener("pointermove", e => {
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", e.clientX - r.left + "px");
  card.style.setProperty("--my", e.clientY - r.top + "px");
}));

// Réseau de particules en arrière-plan
const cv = $("#bg");
if (!reduce) {
  const ctx = cv.getContext("2d"); let W, H, pts = [], m = { x: -999, y: -999 };
  const size = () => {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    pts = Array.from({ length: Math.min(70, Math.floor(W / 20)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4
    }));
  };
  size(); addEventListener("resize", size);
  addEventListener("pointermove", e => { m.x = e.clientX; m.y = e.clientY; });
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach((p, i) => {
      p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
      ctx.fillStyle = "#21c6b799"; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.3); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) { ctx.strokeStyle = `rgba(33,198,183,${(1 - d / 130) * .25})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      const dm = Math.hypot(p.x - m.x, p.y - m.y);
      if (dm < 160) { ctx.strokeStyle = `rgba(91,140,255,${(1 - dm / 160) * .5})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
    });
    requestAnimationFrame(draw);
  })();
}

// Galeries : filtres + zoom plein écran (une galerie par projet)
const lb = $("#lb"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
let list = [], cur = 0;
function openLb(i) {
  cur = (i + list.length) % list.length;
  const s = list[cur];
  lbImg.src = s.dataset.src; lbImg.alt = $("b", s).textContent;
  lbCap.textContent = $("b", s).textContent + " — " + $("p", s).textContent;
  lb.hidden = false; document.body.style.overflow = "hidden";
}
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
$$(".gallery").forEach(g => {
  const shots = $$(".shot", g), sec = g.closest("section");
  $$(".tab", sec).forEach(tab => tab.addEventListener("click", () => {
    $$(".tab", sec).forEach(t => t.classList.toggle("on", t === tab));
    shots.forEach((s, i) => {
      const ok = tab.dataset.f === "all" || s.dataset.cat === tab.dataset.f;
      s.classList.toggle("hide", !ok);
      s.classList.remove("pop");
      if (ok) { s.classList.add("show"); void s.offsetWidth; s.style.animationDelay = i * 40 + "ms"; s.classList.add("pop"); }
    });
  }));
  shots.forEach(s => s.addEventListener("click", () => {
    list = shots.filter(x => !x.classList.contains("hide"));
    openLb(list.indexOf(s));
  }));
});
$(".lb-x").onclick = closeLb;
$(".lb-p").onclick = () => openLb(cur - 1);
$(".lb-n").onclick = () => openLb(cur + 1);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") openLb(cur - 1);
  if (e.key === "ArrowRight") openLb(cur + 1);
});

// Effet 3D léger sur la photo
const ph = $("#photo");
if (ph && !reduce) {
  ph.addEventListener("pointermove", e => {
    const r = ph.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    ph.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  ph.addEventListener("pointerleave", () => ph.style.transform = "");
}