// Agent du portfolio : 100 % navigateur, sans API, répond uniquement avec les infos ci-dessous
(() => {
const MAIL = "jamelsaafi224@gmail.com";
// [mots-clés, réponse, poids]
const KB = [
 ["bonjour salut hello salam bonsoir hi coucou", "👋 Bonjour et bienvenue !\n\nJe peux vous parler de :\n🧠 ses compétences\n🚀 ses projets\n🎓 son parcours\n📩 ses contacts", 1],
 ["qui profil presentation presente parle about jamel toi who", "👨‍💻 Jamel Saafi\n💼 Junior Data Analyst & BI Developer\n🎓 Master professionnel ISIC, mention Très Bien\n📍 Tunis, Tunisie", 2],
 ["competence competences skill skills technologie technologies outils maitrise sait connait stack", "✨ Compétences de Jamel\n\n📊 BI\nPower BI · SSAS · MDX · SSIS · Kimball\n\n⚙️ Data Engineering\nPython · PySpark · SQL Server · ETL\n\n🤖 Machine Learning\nXGBoost · Scikit-learn · SHAP · Optuna\n\n🧠 IA / LLM\nLlama 3.1 · Prompt engineering · Embeddings", 2],
 ["ia llm llama intelligence artificielle prompt embeddings chatbot nlp generative ai", "🧠 IA / LLM\n\n🦙 Llama 3.1\n✍️ Prompt engineering\n🔎 Embeddings\n💬 NL-to-MDX : une question en langage naturel devient une requête MDX", 4],
 ["machine learning ml xgboost modele prediction shap anomalie", "🤖 Machine Learning\n\n📈 Prévision : XGBoost, Optuna\n🔍 Explicabilité : SHAP\n🚨 Anomalies : Isolation Forest, LOF\n🧰 Outil : Scikit-learn", 4],
 ["power bi powerbi dashboard tableau bord ssas mdx ssis olap decisionnel", "📊 Business Intelligence\n\n🟡 Power BI\n🧊 Cubes SSAS et MDX\n🔄 ETL avec SSIS\n⭐ Modélisation de Kimball et KPI", 4],
 ["python pyspark sql etl warehouse entrepot data engineering parquet", "⚙️ Data Engineering\n\n🐍 Python et PySpark\n🗄️ SQL Server et Data Warehousing\n🔄 Pipelines ETL\n📦 Parquet", 3],
 ["projet projets project realisation realisations portfolio travaux", "🚀 Projets de Jamel\n\n⚡ STEG Smart BI\n📦 Distrisys\n🏗️ BBT Data Warehouse\n🏥 CRM Santé\n\n👉 Demandez-moi les détails d'un projet !", 2],
 ["steg pfe fin etude coupures electrique expert", "⚡ STEG Smart BI (PFE)\n🎯 Analyser et prédire les coupures électriques\n\n🏗️ Entrepôt en constellation\n📊 Cube SSAS et Power BI\n📈 Prévisions XGBoost\n🚨 Détection d'anomalies\n💬 Assistant IA", 6],
 ["distrisys vente ventes electromenager rentabilite", "📦 Distrisys\n🎯 Système décisionnel de distribution\n\n💰 Ventes et rentabilité\n👥 Clients\n🚚 Logistique\n📊 Budget vs réalisé\n\n🛠️ SSIS · SSAS · Power BI", 6],
 ["bbt bronze silver gold", "🏗️ BBT Data Warehouse\n\n🥉 Bronze → 🥈 Silver → 🥇 Gold\n📊 Tableaux de bord Power BI\n\n🛠️ PySpark · SQL Server", 6],
 ["crm sante medecin patient django docboard", "🏥 CRM Santé\n🎯 Relier médecins et patients\n\n📅 Rendez-vous\n💊 Ordonnances\n🧾 Factures\n💳 Paiement Stripe\n\n🛠️ Django", 6],
 ["experience experiences stage stages travail travaille entreprise designet", "💼 Expérience\n\n⚡ STEG : Stagiaire BI & Data Analytics\n📅 Fév. – Juin 2026\n\n💻 Designet Web Agency : Développeur logiciel\n📅 2024\n\n🌐 Designet Web Agency : Développeur web\n📅 2023", 3],
 ["formation etude etudes diplome master licence universite faculte fsegn bac parcours", "🎓 Formation\n\n🏅 Master ISIC (2024 – 2026)\nMention Très Bien\n\n📘 Licence en Informatique de Gestion, BI (2021 – 2024)\n\n🏛️ FSEG de Nabeul", 3],
 ["langue langues arabe francais anglais english", "🌍 Langues\n\n🗣️ Arabe : langue maternelle\n💬 Français : bon niveau\n💬 Anglais : bon niveau", 3],
 ["contact contacter contacte email mail adresse linkedin joindre message recruter telephone tel numero phone appeler portable whatsapp", "📩 Contactez Jamel\n\n📱 +216 25 947 459\n✉️ " + MAIL + "\n🔗 https://linkedin.com/in/jamel-saafi-82a1312a6", 4],
 ["cv resume curriculum telecharger", "📄 Le CV de Jamel\n\n⬇️ Cliquez pour l'ouvrir :\nCV_Jamel_Saafi.pdf", 5],
 ["disponible disponibilite recherche poste emploi job opportunite embauche", "✅ Jamel est ouvert aux opportunités en Data & BI\n\n🤝 Écrivez-lui :\n✉️ " + MAIL, 3],
 ["ou habite ville localisation tunis tunisie location", "📍 Jamel est basé à Tunis, en Tunisie 🇹🇳", 3],
 ["point points fort forts force forces atout atouts qualite qualites strength strengths", "💪 Points forts de Jamel\n\n🔗 Chaîne décisionnelle complète : ETL, entrepôt, cube, tableaux de bord\n🤖 Machine Learning et IA / LLM appliqués\n💻 Base en développement web\n🏅 Master avec mention Très Bien\n⚡ Projet concret réalisé pour la STEG", 6],
 ["pourquoi recruter embaucher choisir why hire avantage valeur", "🌟 Pourquoi choisir Jamel ?\n\n📊 Il couvre la donnée de bout en bout\n🧠 Il sait intégrer un LLM dans une application\n⚡ Il a livré un projet complet pour la STEG\n🎓 Mention Très Bien", 6],
 ["web developpement developpeur angular spring laravel flask java php javascript html css frontend backend", "💻 Développement\n\n🐍 Flask · Django\n🅰️ Angular\n🍃 Spring Boot · Java\n🐘 Laravel · PHP", 3],
 ["base bases donnees database sqlite mysql", "🗄️ Bases de données\n\n✅ SQL\n✅ SQL Server\n✅ SQLite", 4],
 ["methode methodes methodologie agile scrum crisp gimsi kimball git ubuntu linux outil", "🧭 Méthodes et outils\n\n🔁 Agile / Scrum\n📐 CRISP-DM · GIMSI · Kimball\n🛠️ Git · Ubuntu · Visual Studio · SSMS", 4],
 ["role metier cherche vise objectif souhaite ambition avenir", "🎯 Objectif de Jamel\n\nUn premier poste de Data Analyst ou BI Developer, et contribuer à des projets Data à fort impact. 🚀", 4],
 ["salaire pretention remuneration salary age faible faiblesse defaut hobby loisir permis mariee", "🤝 C'est une question à poser directement à Jamel.\n\n📱 +216 25 947 459\n✉️ " + MAIL, 8],
 ["aide help quoi question questions peux sais faire menu", "💡 Demandez-moi par exemple :\n\n💪 ses points forts\n🧠 ses compétences\n🚀 ses projets\n💼 son expérience\n🎓 sa formation\n🌍 ses langues\n📩 ses contacts", 2],
 ["merci thanks bye revoir", "😊 Avec plaisir !\n\n📩 Pour aller plus loin : " + MAIL, 1],
];
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
// distance d'édition (les lettres inversées comptent pour 1)
function dist(a, b) {
  const d = [...Array(a.length + 1)].map((_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] !== b[j-1]));
    if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
  }
  return d[a.length][b.length];
}
const close = (w, k) => w === k ? 1 : (k.length < 4 || w.length < 3) ? 0 : dist(w, k) <= (k.length > 6 ? 2 : 1) ? .8 : 0;
const STOP = "le la les de des du un une et est son sa ses tes ton ta tu il je quel quels quelle quelles sont pour avec dans the is are your what".split(" ");
function answer(q) {
  const words = norm(q).filter(w => !STOP.includes(w));
  let best = null, top = 0;
  for (const [keys, text, weight] of KB) {
    const ks = keys.split(" ");
    const score = words.reduce((s, w) => s + Math.max(...ks.map(k => close(w, k))), 0) * weight;
    if (score > top) { top = score; best = text; }
  }
  return best || "🤔 Je n'ai pas cette information.\n\n💡 Essayez : points forts, compétences, projets, expérience, formation ou contact.\n\n📩 Ou écrivez à Jamel :\n" + MAIL;
}
if (typeof document === "undefined") { module.exports = answer; return; }

document.head.insertAdjacentHTML("beforeend", `<style>
#ag-btn,#ag,#ag *{box-sizing:border-box;font-family:Inter,Arial,sans-serif}
#ag-btn{position:fixed;right:24px;bottom:24px;z-index:40;width:68px;height:68px;border:0;border-radius:50%;padding:3px;cursor:pointer;background:none;isolation:isolate;transition:transform .3s}
#ag-btn:hover{transform:scale(1.1)}
#ag-btn::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(var(--a),var(--b),#b06bff,var(--a));animation:spin 4s linear infinite;z-index:-1;box-shadow:0 0 30px #21c6b788}
.ag-av{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;background:#0a1324 url(images/jamel.jpg) center 20%/cover;border:2px solid #0a1324}
#ag-tip{position:absolute;right:80px;top:50%;translate:0 -50%;white-space:nowrap;padding:10px 16px;border-radius:14px 14px 4px 14px;background:#fff;color:#0a1324;font-size:13px;font-weight:600;box-shadow:0 10px 30px #0008;animation:float 3s ease-in-out infinite}
#ag-btn.on #ag-tip{display:none}
#ag{position:fixed;right:24px;bottom:106px;z-index:40;width:380px;height:min(580px,calc(100dvh - 130px));display:flex;flex-direction:column;border-radius:24px;overflow:hidden;background:#0b1426f2;backdrop-filter:blur(18px);border:1px solid #21c6b755;box-shadow:0 30px 80px #000c,0 0 50px #21c6b733;transform-origin:bottom right;animation:agIn .35s cubic-bezier(.2,.9,.3,1.3)}
#ag[hidden]{display:none}
@keyframes agIn{from{opacity:0;transform:translateY(20px) scale(.85)}}
.ag-head{display:flex;align-items:center;gap:12px;padding:16px;background:linear-gradient(120deg,#0f766e,#2457b8,#5b3aa8);color:#fff}
.ag-head .ag-av{width:46px;height:46px;flex:none}
.ag-head b{display:block;font-size:15px;line-height:1.3}
.ag-head small{font-size:12px;opacity:.9}
.ag-head small::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#4ade80;margin-right:6px}
#ag-x{margin-left:auto;width:32px;height:32px;border:0;border-radius:50%;background:#ffffff22;color:#fff;font-size:20px;cursor:pointer}
#ag-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.55;scrollbar-width:thin;scrollbar-color:#22344f transparent}
#ag-log p{margin:0;padding:11px 14px;border-radius:18px 18px 18px 4px;background:#17233d;border:1px solid #ffffff12;align-self:flex-start;max-width:86%;overflow-wrap:anywhere;white-space:pre-line;animation:agIn .3s}
#ag-log p.me{align-self:flex-end;border-radius:18px 18px 4px 18px;background:linear-gradient(135deg,var(--a),#18a0c9);color:#06121d;font-weight:500}
#ag-log a{color:var(--a);font-weight:600}
.ag-chips{display:flex;gap:8px;padding:0 16px 12px;flex-wrap:wrap}
.ag-chips button{font-size:12.5px;padding:7px 12px;border-radius:20px;border:1px solid #21c6b766;background:#21c6b712;color:#bff5ef;cursor:pointer;transition:.25s}
.ag-chips button:hover{background:var(--a);color:#06121d;transform:translateY(-2px)}
.ag-bar{display:flex;gap:8px;margin:0 12px 12px;padding:5px 5px 5px 16px;border-radius:30px;background:#060d1b;border:1px solid var(--line)}
.ag-bar:focus-within{border-color:var(--a);box-shadow:0 0 0 3px #21c6b733}
#ag-in{flex:1;min-width:0;border:0;outline:0;background:none;color:var(--txt);font-size:16px}
#ag-send{width:40px;height:40px;flex:none;border:0;border-radius:50%;cursor:pointer;font-size:18px;color:#06121d;background:linear-gradient(135deg,var(--a),var(--b))}
@media (max-width:600px){
#ag{right:10px;left:10px;width:auto;bottom:90px;height:calc(100dvh - 105px)}
#ag-btn{right:14px;bottom:14px;width:60px;height:60px}
#ag-tip{right:70px;font-size:12px;padding:8px 12px}
}
</style>`);
document.body.insertAdjacentHTML("beforeend", `<button id="ag-btn" type="button" aria-label="Ouvrir l'assistant"><span id="ag-tip">✨ Posez-moi une question</span><span class="ag-av"></span></button>
<div id="ag" role="dialog" aria-label="Assistant de Jamel" hidden>
<div class="ag-head"><span class="ag-av"></span><div><b>Assistant de Jamel</b><small>En ligne · répond instantanément</small></div><button id="ag-x" type="button" aria-label="Fermer">×</button></div>
<div id="ag-log" aria-live="polite"></div>
<div class="ag-chips"><button type="button">🧠 Compétences</button><button type="button">🚀 Projets</button><button type="button">🎓 Formation</button><button type="button">📩 Contact</button></div>
<div class="ag-bar"><input id="ag-in" placeholder="Écrivez votre question…" aria-label="Votre question"><button id="ag-send" type="button" aria-label="Envoyer">➤</button></div>
</div>`);
const $id = id => document.getElementById(id);
const box = $id("ag"), log = $id("ag-log"), input = $id("ag-in"), btn = $id("ag-btn");
function say(text, me) {
  const p = document.createElement("p");
  if (me) p.className = "me";
  text.split(/(https:\/\/\S+|CV_Jamel_Saafi\.pdf|[\w.]+@[\w.]+\.com|\+216 25 947 459)/).forEach((part, i) => {
    if (i % 2 && !me) {
      const a = document.createElement("a");
      a.href = part.includes("@") ? "mailto:" + part : part.startsWith("+") ? "tel:" + part.replace(/ /g, "") : part;
      a.textContent = part; a.target = "_blank"; a.rel = "noopener";
      p.append(a);
    } else p.append(part);
  });
  log.append(p); log.scrollTop = log.scrollHeight;
}
say("👋 Bonjour ! Je réponds à vos questions sur Jamel : compétences, projets, parcours et contact.");
const ask = q => { say(q, true); say(answer(q)); log.scrollTop = log.lastChild.offsetTop - log.offsetTop - 60; };
const send = () => { const q = input.value.trim(); if (q) { input.value = ""; ask(q); } };
const toggle = open => { box.hidden = !open; btn.classList.toggle("on", open); if (open && innerWidth > 600) input.focus(); };
btn.onclick = () => toggle(box.hidden);
$id("ag-x").onclick = () => toggle(false);
$id("ag-send").onclick = send;
document.querySelectorAll(".ag-chips button").forEach(b => b.onclick = () => ask(b.textContent.replace(/^\S+ /, "")));
box.addEventListener("keydown", e => {
  e.stopPropagation();
  if (e.key === "Escape") toggle(false);
  if (e.key === "Enter" && e.target === input) send();
});
})();
