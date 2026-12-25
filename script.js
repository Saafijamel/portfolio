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

// ===================================================================================
// Internationalisation (FR / EN / AR) — traduit tout le contenu du site, bascule le
// sens d'écriture (RTL) pour l'arabe, et synchronise la langue avec le widget agent.js
// via l'événement "sitelangchange" + window.PortfolioLang.
// ===================================================================================
const typedWords = {
  fr: ["entrepôts de données", "tableaux de bord Power BI", "cubes OLAP SSAS", "modèles prédictifs"],
  en: ["data warehouses", "Power BI dashboards", "SSAS OLAP cubes", "predictive models"],
  ar: ["مستودعات البيانات", "لوحات Power BI", "مكعبات SSAS OLAP", "نماذج تنبؤية"],
};

const I18N = {
  fr: {
    pageTitle: "Jamel Saafi | Data Analyst & BI Developer",
    nav_home: "Accueil", nav_about: "À propos", nav_skills: "Compétences", nav_projects: "Projets", nav_journey: "Parcours", nav_contact: "Contact",
    hero_welcome: "Ouvert aux opportunités en Data & BI",
    hero_greeting: "Bonjour, je suis",
    hero_title: "Junior Data Analyst & BI Developer",
    typed_prefix: "Je conçois des",
    hero_description: "Diplômé d'un Master professionnel ISIC, mention Très Bien. Je transforme les données brutes en décisions grâce à la Business Intelligence et au Machine Learning.",
    btn_projects: "Découvrir mes projets", btn_contact: "Me contacter", btn_cv: "Télécharger mon CV ↓",
    badge_master: "Master ISIC", badge_databi: "Data & BI",
    about_label: "DÉCOUVREZ MON PARCOURS", about_title: "À propos de moi",
    about_text: "Je suis diplômé d'un Master professionnel en Ingénierie des Systèmes d'Information et des Connaissances (ISIC) de la FSEGN, avec la mention Très Bien. Je maîtrise la chaîne décisionnelle complète : analyse de données, conception d'entrepôts, développement ETL, cubes OLAP, tableaux de bord interactifs et modèles prédictifs. Mon objectif : contribuer à des projets Data et Business Intelligence à fort impact.",
    skills_label: "MON SAVOIR-FAIRE", skills_title: "Mes compétences",
    skill_ai_title: "IA / LLM", skill_bi_title: "Business Intelligence", skill_de_title: "Data Engineering", skill_ml_title: "Machine Learning",
    projects_label: "MES RÉALISATIONS", projects_title: "Mes projets",
    proj_steg_title: "STEG – Smart BI",
    proj_steg_desc: "Plateforme décisionnelle intelligente pour l'analyse et la prédiction des coupures électriques : entrepôt en constellation, cube SSAS, prévisions XGBoost et détection d'anomalies.",
    proj_distrisys_title: "Distrisys – Business Intelligence",
    proj_distrisys_desc: "Système décisionnel pour analyser les ventes, la rentabilité, les clients et la logistique, avec suivi du réalisé par rapport au budget.",
    proj_bbt_title: "BBT – Data Warehouse",
    proj_bbt_desc: "Traitement et transformation des données pour construire un système décisionnel complet, de l'ingestion aux tableaux de bord.",
    proj_crm_title: "CRM Santé",
    proj_crm_desc: "Application web de gestion médicale avec un espace médecin et un espace patient : rendez-vous, ordonnances, factures et paiement en ligne.",
    more_link: "Voir la démo en images →",
    steg_demo_label: "PROJET STEG – EXPERT BI", steg_demo_title: "STEG Expert BI en images",
    steg_demo_intro: "Des captures réelles de mon projet de fin d'études pour la STEG. Clique sur une image pour l'agrandir.",
    steg_tab_all: "Tout", steg_tab_bi: "Tableaux de bord Power BI", steg_tab_ia: "Agent IA", steg_tab_xai: "IA explicable",
    steg_1_title: "Vue globale du réseau",
    steg_1_desc: "Les indicateurs clés du réseau électrique d'un seul coup d'œil : charge, surcharge, clients affectés. La courbe montre l'évolution de 2018 à 2025, avec un pic de charge en 2022.",
    steg_2_title: "Analyse détaillée du réseau",
    steg_2_desc: "Quels postes sont les plus chargés ? À quel moment de l'année ? La charge monte en été, et la canicule est le climat où elle est la plus forte (65,57 %).",
    steg_3_title: "Performance des transformateurs",
    steg_3_desc: "Le taux de charge des transformateurs, mois par mois et saison par saison. L'été est la saison la plus chargée (49,12 %).",
    steg_4_title: "Plateforme STEG intégrée",
    steg_4_desc: "Mon application web qui réunit tout au même endroit : indicateurs en direct (incidents, SAIDI, SAIFI), alerte prévisionnelle, simulateur What-If et tableaux Power BI intégrés.",
    steg_5_title: "Agent IA conversationnel",
    steg_5_desc: "On pose une question en français, comme à un collègue, et l'agent répond avec les bonnes données. Des exemples et des boutons rapides guident l'utilisateur.",
    steg_6_title: "Question : quelle saison a le plus d'incidents ?",
    steg_6_desc: "L'agent trouve la réponse (l'été, 1 410 incidents) et la détaille par cause et par matériel, sans aucune requête technique à écrire.",
    steg_7_title: "Analyse experte et recommandations",
    steg_7_desc: "L'agent ne donne pas que des chiffres : il explique pourquoi (la canicule) et propose des actions concrètes, comme renforcer la maintenance des isolateurs.",
    steg_8_title: "Une coupure est-elle critique ?",
    steg_8_desc: "Un modèle XGBoost évalue la gravité d'une coupure avec un score sur 100 (85,6 ici, niveau élevé) et le répartit entre réseau, météo et historique.",
    steg_9_title: "Comprendre la décision du modèle",
    steg_9_desc: "Avec SHAP, on voit quels facteurs ont poussé le score vers le haut ou vers le bas. Le modèle n'est donc plus une boîte noire.",
    steg_10_title: "Cause et actions recommandées",
    steg_10_desc: "Le résultat se termine par la cause principale, le mécanisme du risque et des actions à mener, pour que la décision soit immédiate.",
    distrisys_demo_label: "PROJET DISTRISYS – BUSINESS INTELLIGENCE", distrisys_demo_title: "Distrisys en images",
    distrisys_demo_intro: "Un système décisionnel complet pour une société de distribution d'électroménager : 6 tableaux de bord Power BI, de la vue d'ensemble au suivi du budget. Clique sur une image pour l'agrandir.",
    distrisys_1_title: "Vue générale et pilotage",
    distrisys_1_desc: "Le tableau de bord d'accueil : chiffre d'affaires (48,9 M€), profit et coûts d'un coup d'œil, avec l'évolution mois par mois et le CA par pays (la France en tête).",
    distrisys_2_title: "Performance commerciale",
    distrisys_2_desc: "Quels produits et quels sites vendent le plus ? Le CA est détaillé par catégorie, par site et par produit, avec les 1 152 commandes et le tableau des ventes et profits.",
    distrisys_3_title: "Rentabilité",
    distrisys_3_desc: "Où gagne-t-on de l'argent ? Le taux de marge global est de 29,13 %, avec le profit par produit et la comparaison entre gros et petit ménager.",
    distrisys_4_title: "Analyse des clients",
    distrisys_4_desc: "Qui sont les clients ? CA par client et par type, carte géographique et segmentation en bon client, tiède et très bon client.",
    distrisys_5_title: "Stock et logistique",
    distrisys_5_desc: "Le suivi du stock et des livraisons : commandes en retard par ville et par pays, évolution mensuelle du stock et stock réel par produit.",
    distrisys_6_title: "Budget vs réalisé",
    distrisys_6_desc: "Compare ce qui était prévu avec ce qui a été réalisé, par site, par famille de produits et par pays, pour repérer les écarts.",
    bbt_demo_label: "PROJET BBT – DATA WAREHOUSE", bbt_demo_title: "BBT en images",
    bbt_demo_intro: "Un Data Warehouse construit en PySpark et SQL Server pour centraliser, nettoyer et analyser les données d'une entreprise. Clique sur une image pour l'agrandir.",
    bbt_1_title: "Architecture ETL",
    bbt_1_desc: "Le trajet des données, du fichier brut au tableau de bord : trois zones (Bronze, Silver, Gold) qui stockent, nettoient puis organisent les données en étoile avant Power BI.",
    bbt_2_title: "Résultat : tableau de bord BBT",
    bbt_2_desc: "Le résultat final dans Power BI : ventes totales, nombre de clients et de fournisseurs, produits les plus demandés et ventes par client.",
    crm_demo_label: "PROJET CRM SANTÉ – APPLICATION WEB DJANGO", crm_demo_title: "CRM Santé en images",
    crm_demo_intro: "Une plateforme qui relie le médecin et son patient : de la recherche d'un docteur jusqu'au paiement de la facture. Clique sur une image pour l'agrandir.",
    crm_tab_all: "Tout", crm_tab_medecin: "Espace médecin", crm_tab_patient: "Espace patient",
    crm_1_title: "Tableau de bord du médecin",
    crm_1_desc: "Toute l'activité du cabinet en un coup d'œil : patients, rendez-vous, ordonnances et factures, avec le chiffre d'affaires quotidien et l'évolution des rendez-vous par jour.",
    crm_2_title: "Calendrier des rendez-vous",
    crm_2_desc: "Le médecin visualise son planning par mois, semaine ou jour, avec les créneaux de consultation repérés par couleur.",
    crm_3_title: "Trouver un médecin",
    crm_3_desc: "Le patient cherche un docteur par nom, adresse ou spécialité. Chaque fiche affiche la spécialité et la ville.",
    crm_4_title: "Ordonnance numérique",
    crm_4_desc: "Le médecin rédige une ordonnance claire et datée : patient, prescripteur, médicaments, posologie, durée et remarques.",
    crm_5_title: "Facturation",
    crm_5_desc: "Une facture détaillée par consultation, avec son statut de règlement, prête à être imprimée ou téléchargée.",
    crm_6_title: "Paiement en ligne",
    crm_6_desc: "Le patient règle sa facture par carte bancaire, Apple Pay ou Link grâce à l'intégration de Stripe (environnement de test).",
    journey_label: "MON CHEMIN", journey_title: "Parcours",
    j1_time: "Fév. – Juin 2026", j1_title: "PFE – Stagiaire BI & Data Analytics", j1_desc: "STEG, Tunis. Plateforme décisionnelle intelligente.",
    j2_time: "2024 – 2026", j2_title: "Master ISIC", j2_desc: "Faculté des Sciences Économiques et de Gestion de Nabeul.",
    j3_time: "2021 – 2024", j3_title: "Licence en Informatique de Gestion", j3_desc: "Spécialité Business Intelligence, FSEGN.",
    contact_label: "RESTONS EN CONTACT", contact_title: "Contactez-moi",
    contact_text: "Je suis ouvert aux opportunités professionnelles en Data et BI.", contact_btn: "Envoyer un email",
    footer_text: "© 2026 Jamel Saafi – Portfolio Data & BI",
    aria_close: "Fermer", aria_prev: "Précédente", aria_next: "Suivante", aria_open_nav: "Ouvrir l'assistant",
  },
  en: {
    pageTitle: "Jamel Saafi | Data Analyst & BI Developer",
    nav_home: "Home", nav_about: "About", nav_skills: "Skills", nav_projects: "Projects", nav_journey: "Journey", nav_contact: "Contact",
    hero_welcome: "Open to opportunities in Data & BI",
    hero_greeting: "Hello, I'm",
    hero_title: "Junior Data Analyst & BI Developer",
    typed_prefix: "I build",
    hero_description: "Graduate of a professional Master's in ISIC, with highest honors. I turn raw data into decisions through Business Intelligence and Machine Learning.",
    btn_projects: "Discover my projects", btn_contact: "Contact me", btn_cv: "Download my CV ↓",
    badge_master: "ISIC Master's", badge_databi: "Data & BI",
    about_label: "DISCOVER MY JOURNEY", about_title: "About me",
    about_text: "I hold a professional Master's degree in Information and Knowledge Systems Engineering (ISIC) from FSEGN, with highest honors. I master the full decision-support chain: data analysis, warehouse design, ETL development, OLAP cubes, interactive dashboards and predictive models. My goal: contribute to high-impact Data and Business Intelligence projects.",
    skills_label: "MY EXPERTISE", skills_title: "My Skills",
    skill_ai_title: "AI / LLM", skill_bi_title: "Business Intelligence", skill_de_title: "Data Engineering", skill_ml_title: "Machine Learning",
    projects_label: "MY WORK", projects_title: "My Projects",
    proj_steg_title: "STEG – Smart BI",
    proj_steg_desc: "Smart BI platform for analyzing and predicting power outages: constellation warehouse, SSAS cube, XGBoost forecasting and anomaly detection.",
    proj_distrisys_title: "Distrisys – Business Intelligence",
    proj_distrisys_desc: "Decision-support system analyzing sales, profitability, customers and logistics, with actual-vs-budget tracking.",
    proj_bbt_title: "BBT – Data Warehouse",
    proj_bbt_desc: "Data processing and transformation to build a complete decision-support system, from ingestion to dashboards.",
    proj_crm_title: "Healthcare CRM",
    proj_crm_desc: "Medical management web app with doctor and patient spaces: appointments, prescriptions, invoices and online payment.",
    more_link: "See the visual demo →",
    steg_demo_label: "STEG PROJECT – EXPERT BI", steg_demo_title: "STEG Expert BI in pictures",
    steg_demo_intro: "Real screenshots from my graduation project for STEG. Click an image to enlarge it.",
    steg_tab_all: "All", steg_tab_bi: "Power BI Dashboards", steg_tab_ia: "AI Agent", steg_tab_xai: "Explainable AI",
    steg_1_title: "Network overview",
    steg_1_desc: "Key electrical network indicators at a glance: load, overload, affected customers. The curve shows the trend from 2018 to 2025, with a load peak in 2022.",
    steg_2_title: "Detailed network analysis",
    steg_2_desc: "Which substations are the most loaded? At what time of year? Load rises in summer, and heatwaves are the weather condition that drives it highest (65.57%).",
    steg_3_title: "Transformer performance",
    steg_3_desc: "Transformer load rate, month by month and season by season. Summer is the most loaded season (49.12%).",
    steg_4_title: "Integrated STEG platform",
    steg_4_desc: "My web app that brings everything together in one place: live indicators (incidents, SAIDI, SAIFI), predictive alerts, a What-If simulator and embedded Power BI reports.",
    steg_5_title: "Conversational AI agent",
    steg_5_desc: "You ask a question in plain language, like to a colleague, and the agent answers with the right data. Examples and quick-reply buttons guide the user.",
    steg_6_title: "Question: which season has the most incidents?",
    steg_6_desc: "The agent finds the answer (summer, 1,410 incidents) and breaks it down by cause and equipment, with no technical query to write.",
    steg_7_title: "Expert analysis and recommendations",
    steg_7_desc: "The agent doesn't just give figures: it explains why (the heatwave) and suggests concrete actions, such as reinforcing insulator maintenance.",
    steg_8_title: "Is an outage critical?",
    steg_8_desc: "An XGBoost model rates an outage's severity with a score out of 100 (85.6 here, a high level) and breaks it down across network, weather and history.",
    steg_9_title: "Understanding the model's decision",
    steg_9_desc: "With SHAP, you can see which factors pushed the score up or down. The model is no longer a black box.",
    steg_10_title: "Root cause and recommended actions",
    steg_10_desc: "The result ends with the main cause, the risk mechanism and the actions to take, so the decision can be made right away.",
    distrisys_demo_label: "DISTRISYS PROJECT – BUSINESS INTELLIGENCE", distrisys_demo_title: "Distrisys in pictures",
    distrisys_demo_intro: "A complete decision-support system for an appliance distribution company: 6 Power BI dashboards, from the overview to budget tracking. Click an image to enlarge it.",
    distrisys_1_title: "Overview and management",
    distrisys_1_desc: "The home dashboard: revenue (€48.9M), profit and costs at a glance, with month-by-month trends and revenue by country (France leading).",
    distrisys_2_title: "Sales performance",
    distrisys_2_desc: "Which products and sites sell the most? Revenue is broken down by category, site and product, with the 1,152 orders and the sales/profit table.",
    distrisys_3_title: "Profitability",
    distrisys_3_desc: "Where is the money made? The overall margin rate is 29.13%, with profit by product and a comparison between large and small appliances.",
    distrisys_4_title: "Customer analysis",
    distrisys_4_desc: "Who are the customers? Revenue by customer and type, a geographic map, and segmentation into good, lukewarm and very good customers.",
    distrisys_5_title: "Stock and logistics",
    distrisys_5_desc: "Stock and delivery tracking: late orders by city and country, monthly stock trends and actual stock by product.",
    distrisys_6_title: "Budget vs actual",
    distrisys_6_desc: "Compares what was planned with what was achieved, by site, product family and country, to spot gaps.",
    bbt_demo_label: "BBT PROJECT – DATA WAREHOUSE", bbt_demo_title: "BBT in pictures",
    bbt_demo_intro: "A Data Warehouse built with PySpark and SQL Server to centralize, clean and analyze a company's data. Click an image to enlarge it.",
    bbt_1_title: "ETL Architecture",
    bbt_1_desc: "The data's journey, from raw file to dashboard: three zones (Bronze, Silver, Gold) that store, clean and then organize the data into a star schema before Power BI.",
    bbt_2_title: "Result: BBT dashboard",
    bbt_2_desc: "The final result in Power BI: total sales, number of customers and suppliers, most requested products and sales by customer.",
    crm_demo_label: "HEALTHCARE CRM PROJECT – DJANGO WEB APP", crm_demo_title: "Healthcare CRM in pictures",
    crm_demo_intro: "A platform connecting doctor and patient: from finding a doctor to paying the invoice. Click an image to enlarge it.",
    crm_tab_all: "All", crm_tab_medecin: "Doctor space", crm_tab_patient: "Patient space",
    crm_1_title: "Doctor's dashboard",
    crm_1_desc: "All of the practice's activity at a glance: patients, appointments, prescriptions and invoices, with daily revenue and appointment trends.",
    crm_2_title: "Appointment calendar",
    crm_2_desc: "The doctor views their schedule by month, week or day, with consultation slots color-coded.",
    crm_3_title: "Find a doctor",
    crm_3_desc: "The patient searches for a doctor by name, address or specialty. Each profile shows the specialty and city.",
    crm_4_title: "Digital prescription",
    crm_4_desc: "The doctor writes a clear, dated prescription: patient, prescriber, medications, dosage, duration and remarks.",
    crm_5_title: "Billing",
    crm_5_desc: "A detailed invoice per consultation, with its payment status, ready to be printed or downloaded.",
    crm_6_title: "Online payment",
    crm_6_desc: "The patient pays their invoice by card, Apple Pay or Link thanks to Stripe integration (test environment).",
    journey_label: "MY PATH", journey_title: "Journey",
    j1_time: "Feb. – Jun. 2026", j1_title: "Graduation Project – BI & Data Analytics Intern", j1_desc: "STEG, Tunis. Smart decision-support platform.",
    j2_time: "2024 – 2026", j2_title: "ISIC Master's Degree", j2_desc: "Faculty of Economics and Management Sciences of Nabeul.",
    j3_time: "2021 – 2024", j3_title: "Bachelor's in Management Computing", j3_desc: "Business Intelligence track, FSEGN.",
    contact_label: "LET'S STAY IN TOUCH", contact_title: "Contact me",
    contact_text: "I'm open to professional opportunities in Data and BI.", contact_btn: "Send an email",
    footer_text: "© 2026 Jamel Saafi – Data & BI Portfolio",
    aria_close: "Close", aria_prev: "Previous", aria_next: "Next", aria_open_nav: "Open the assistant",
  },
  ar: {
    pageTitle: "جمال الصافي | محلل بيانات ومطوّر ذكاء أعمال",
    nav_home: "الرئيسية", nav_about: "نبذة", nav_skills: "المهارات", nav_projects: "المشاريع", nav_journey: "المسار", nav_contact: "التواصل",
    hero_welcome: "منفتح على فرص العمل في تحليل البيانات وذكاء الأعمال",
    hero_greeting: "مرحبًا، أنا",
    hero_title: "محلل بيانات مبتدئ ومطوّر ذكاء أعمال",
    typed_prefix: "أصمّم",
    hero_description: "حاصل على ماجستير مهني في هندسة نظم المعلومات والمعرفة (ISIC) بتقدير امتياز. أحوّل البيانات الخام إلى قرارات باستخدام ذكاء الأعمال والتعلم الآلي.",
    btn_projects: "اكتشف مشاريعي", btn_contact: "تواصل معي", btn_cv: "تحميل سيرتي الذاتية ↓",
    badge_master: "ماجستير ISIC", badge_databi: "بيانات وذكاء أعمال",
    about_label: "اكتشف مسيرتي", about_title: "نبذة عني",
    about_text: "حاصل على ماجستير مهني في هندسة نظم المعلومات والمعرفة (ISIC) من كلية العلوم الاقتصادية وعلوم التصرف بنابل (FSEGN)، بتقدير امتياز. أتقن سلسلة القرار الكاملة: تحليل البيانات، تصميم المستودعات، تطوير ETL، مكعبات OLAP، لوحات متابعة تفاعلية ونماذج تنبؤية. هدفي: المساهمة في مشاريع بيانات وذكاء أعمال ذات أثر كبير.",
    skills_label: "خبرتي", skills_title: "مهاراتي",
    skill_ai_title: "ذكاء اصطناعي / LLM", skill_bi_title: "ذكاء الأعمال", skill_de_title: "هندسة البيانات", skill_ml_title: "تعلم آلي",
    projects_label: "إنجازاتي", projects_title: "مشاريعي",
    proj_steg_title: "STEG – الذكاء التجاري الذكي",
    proj_steg_desc: "منصة ذكاء أعمال ذكية لتحليل والتنبؤ بانقطاعات التيار الكهربائي: مستودع بيانات نجمي موسع، مكعب SSAS، تنبؤات XGBoost وكشف الشذوذ.",
    proj_distrisys_title: "Distrisys – ذكاء الأعمال",
    proj_distrisys_desc: "نظام دعم قرار لتحليل المبيعات والربحية والعملاء واللوجستيات، مع متابعة المُنجز مقارنة بالميزانية.",
    proj_bbt_title: "BBT – مستودع البيانات",
    proj_bbt_desc: "معالجة وتحويل البيانات لبناء نظام دعم قرار متكامل، من مرحلة الإدخال إلى لوحات المتابعة.",
    proj_crm_title: "نظام إدارة طبية (CRM)",
    proj_crm_desc: "تطبيق ويب للإدارة الطبية يضم فضاء للطبيب وآخر للمريض: المواعيد، الوصفات الطبية، الفواتير والدفع الإلكتروني.",
    more_link: "شاهد العرض المصوّر ←",
    steg_demo_label: "مشروع STEG – خبير BI", steg_demo_title: "مشروع STEG بالصور",
    steg_demo_intro: "لقطات حقيقية من مشروع تخرجي لصالح الشركة التونسية للكهرباء والغاز (STEG). انقر على الصورة لتكبيرها.",
    steg_tab_all: "الكل", steg_tab_bi: "لوحات Power BI", steg_tab_ia: "الوكيل الذكي", steg_tab_xai: "الذكاء الاصطناعي القابل للتفسير",
    steg_1_title: "نظرة عامة على الشبكة",
    steg_1_desc: "أهم مؤشرات الشبكة الكهربائية بنظرة واحدة: الحمل، التحميل الزائد، العملاء المتأثرون. يُظهر المنحنى التطور من 2018 إلى 2025، مع ذروة حمل في 2022.",
    steg_2_title: "تحليل مفصّل للشبكة",
    steg_2_desc: "ما هي المحطات الأكثر تحميلاً؟ وفي أي وقت من السنة؟ يرتفع الحمل في الصيف، وموجة الحر هي الظرف المناخي الذي يبلغ فيه أعلى مستوياته (65.57%).",
    steg_3_title: "أداء المحولات",
    steg_3_desc: "معدل تحميل المحولات، شهرًا بشهر وفصلاً بفصل. الصيف هو الفصل الأكثر تحميلاً (49.12%).",
    steg_4_title: "منصة STEG المتكاملة",
    steg_4_desc: "تطبيقي الذي يجمع كل شيء في مكان واحد: مؤشرات مباشرة (الأعطال، SAIDI، SAIFI)، تنبيه استباقي، محاكي What-If وتقارير Power BI مدمجة.",
    steg_5_title: "وكيل ذكاء اصطناعي تحاوري",
    steg_5_desc: "تُطرح الأسئلة بلغة طبيعية، كما لو كان زميلاً، ويجيب الوكيل بالبيانات الصحيحة. أمثلة وأزرار سريعة ترشد المستخدم.",
    steg_6_title: "سؤال: أي فصل شهد أكبر عدد من الأعطال؟",
    steg_6_desc: "يجد الوكيل الإجابة (الصيف، 1410 عطلاً) ويفصّلها حسب السبب والمعدات، دون كتابة أي استعلام تقني.",
    steg_7_title: "تحليل خبير وتوصيات",
    steg_7_desc: "لا يكتفي الوكيل بالأرقام: فهو يفسّر السبب (موجة الحر) ويقترح إجراءات ملموسة، مثل تعزيز صيانة العازلات.",
    steg_8_title: "هل العطل حرج؟",
    steg_8_desc: "يقيّم نموذج XGBoost خطورة العطل بدرجة من 100 (85.6 هنا، مستوى مرتفع) ويوزّعها بين الشبكة والطقس والتاريخ.",
    steg_9_title: "فهم قرار النموذج",
    steg_9_desc: "بفضل SHAP، يمكن معرفة العوامل التي رفعت أو خفضت الدرجة. لم يعد النموذج صندوقًا أسود.",
    steg_10_title: "السبب والإجراءات الموصى بها",
    steg_10_desc: "تنتهي النتيجة بالسبب الرئيسي وآلية الخطر والإجراءات الواجب اتخاذها، ليكون القرار فوريًا.",
    distrisys_demo_label: "مشروع Distrisys – ذكاء الأعمال", distrisys_demo_title: "مشروع Distrisys بالصور",
    distrisys_demo_intro: "نظام دعم قرار متكامل لشركة توزيع أجهزة منزلية: 6 لوحات Power BI، من النظرة العامة إلى متابعة الميزانية. انقر على الصورة لتكبيرها.",
    distrisys_1_title: "نظرة عامة وقيادة",
    distrisys_1_desc: "لوحة البداية: رقم الأعمال (48.9 مليون يورو)، الربح والتكاليف بنظرة واحدة، مع التطور شهرًا بشهر ورقم الأعمال حسب البلد (فرنسا في الصدارة).",
    distrisys_2_title: "الأداء التجاري",
    distrisys_2_desc: "ما هي المنتجات والمواقع الأكثر مبيعًا؟ رقم الأعمال مفصّل حسب الفئة والموقع والمنتج، مع 1152 طلبية وجدول المبيعات والأرباح.",
    distrisys_3_title: "الربحية",
    distrisys_3_desc: "أين يتحقق الربح؟ معدل الهامش الإجمالي هو 29.13%، مع الربح حسب المنتج ومقارنة بين الأجهزة الكبيرة والصغيرة.",
    distrisys_4_title: "تحليل العملاء",
    distrisys_4_desc: "من هم العملاء؟ رقم الأعمال حسب العميل والنوع، خريطة جغرافية وتصنيف إلى عميل جيد وفاتر وعميل ممتاز.",
    distrisys_5_title: "المخزون واللوجستيات",
    distrisys_5_desc: "متابعة المخزون والتسليمات: الطلبيات المتأخرة حسب المدينة والبلد، التطور الشهري للمخزون والمخزون الفعلي حسب المنتج.",
    distrisys_6_title: "الميزانية مقابل المُنجز",
    distrisys_6_desc: "مقارنة ما كان مخططًا بما تم إنجازه، حسب الموقع وفئة المنتجات والبلد، لرصد الفوارق.",
    bbt_demo_label: "مشروع BBT – مستودع البيانات", bbt_demo_title: "مشروع BBT بالصور",
    bbt_demo_intro: "مستودع بيانات مبني باستخدام PySpark و SQL Server لتجميع وتنظيف وتحليل بيانات شركة. انقر على الصورة لتكبيرها.",
    bbt_1_title: "معمارية ETL",
    bbt_1_desc: "مسار البيانات، من الملف الخام إلى لوحة المتابعة: ثلاث مناطق (Bronze، Silver، Gold) تخزّن وتنظّف ثم تنظّم البيانات بشكل نجمي قبل Power BI.",
    bbt_2_title: "النتيجة: لوحة متابعة BBT",
    bbt_2_desc: "النتيجة النهائية في Power BI: إجمالي المبيعات، عدد العملاء والموردين، المنتجات الأكثر طلبًا والمبيعات حسب العميل.",
    crm_demo_label: "مشروع CRM الصحي – تطبيق ويب بـ Django", crm_demo_title: "مشروع CRM الصحي بالصور",
    crm_demo_intro: "منصة تربط الطبيب بمريضه: من البحث عن طبيب إلى دفع الفاتورة. انقر على الصورة لتكبيرها.",
    crm_tab_all: "الكل", crm_tab_medecin: "فضاء الطبيب", crm_tab_patient: "فضاء المريض",
    crm_1_title: "لوحة متابعة الطبيب",
    crm_1_desc: "كل نشاط العيادة بنظرة واحدة: المرضى، المواعيد، الوصفات والفواتير، مع رقم الأعمال اليومي وتطور المواعيد يومًا بيوم.",
    crm_2_title: "تقويم المواعيد",
    crm_2_desc: "يعاين الطبيب جدوله حسب الشهر أو الأسبوع أو اليوم، مع تمييز مواعيد الاستشارة بالألوان.",
    crm_3_title: "البحث عن طبيب",
    crm_3_desc: "يبحث المريض عن طبيب بالاسم أو العنوان أو التخصص. تعرض كل بطاقة التخصص والمدينة.",
    crm_4_title: "وصفة طبية رقمية",
    crm_4_desc: "يحرّر الطبيب وصفة واضحة ومؤرّخة: المريض، الطبيب المعالج، الأدوية، الجرعات، المدة والملاحظات.",
    crm_5_title: "الفوترة",
    crm_5_desc: "فاتورة مفصّلة لكل استشارة، مع حالة سدادها، جاهزة للطباعة أو التحميل.",
    crm_6_title: "الدفع عبر الإنترنت",
    crm_6_desc: "يسدّد المريض فاتورته ببطاقة بنكية أو Apple Pay أو Link بفضل دمج Stripe (بيئة اختبار).",
    journey_label: "مساري", journey_title: "المسار",
    j1_time: "فبراير – يونيو 2026", j1_title: "تدريب نهاية الدراسات – متدرب BI وتحليل بيانات", j1_desc: "الشركة التونسية للكهرباء والغاز (STEG)، تونس. منصة ذكاء أعمال ذكية.",
    j2_time: "2024 – 2026", j2_title: "ماجستير ISIC", j2_desc: "كلية العلوم الاقتصادية وعلوم التصرف بنابل.",
    j3_time: "2021 – 2024", j3_title: "إجازة في الإعلامية التصرفية", j3_desc: "اختصاص ذكاء الأعمال، FSEGN.",
    contact_label: "لنبقَ على تواصل", contact_title: "تواصل معي",
    contact_text: "أنا منفتح على الفرص المهنية في مجال البيانات وذكاء الأعمال.", contact_btn: "أرسل بريدًا إلكترونيًا",
    footer_text: "© 2026 جمال الصافي – بورتفوليو بيانات وذكاء أعمال",
    aria_close: "إغلاق", aria_prev: "السابق", aria_next: "التالي", aria_open_nav: "افتح المساعد",
  },
};

let currentLang = localStorage.getItem("portfolioLang") || "fr";

function applyLanguage(lang) {
  if (!I18N[lang]) lang = "fr";
  currentLang = lang;
  localStorage.setItem("portfolioLang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = I18N[lang].pageTitle;

  $$("[data-i18n]").forEach(el => {
    const val = I18N[lang][el.dataset.i18n];
    if (val !== undefined) el.textContent = val;
  });
  $$("[data-i18n-alt]").forEach(el => {
    const val = I18N[lang][el.dataset.i18nAlt];
    if (val !== undefined) el.alt = val;
  });
  $$("[data-i18n-aria]").forEach(el => {
    const val = I18N[lang][el.dataset.i18nAria];
    if (val !== undefined) el.setAttribute("aria-label", val);
  });
  $$(".lang-btn").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));

  // Relance l'effet de texte tapé dans la nouvelle langue.
  w = 0; c = 0; del = false;
  if (t) t.textContent = "";

  document.dispatchEvent(new CustomEvent("sitelangchange", { detail: { lang } }));
}
window.PortfolioLang = { get: () => currentLang, set: applyLanguage };
$$(".lang-btn").forEach(btn => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang)));

// Texte animé
const t = $("#typed");
let w = 0, c = 0, del = false;
(function type() {
  const list = typedWords[currentLang] || typedWords.fr;
  if (reduce) { t.textContent = list[0]; return; }
  const word = list[w % list.length];
  t.textContent = word.slice(0, c += del ? -1 : 1);
  let d = del ? 35 : 75;
  if (!del && c === word.length) { del = true; d = 1500; }
  else if (del && c === 0) { del = false; w = (w + 1) % list.length; d = 350; }
  setTimeout(type, d);
})();

applyLanguage(currentLang);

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
