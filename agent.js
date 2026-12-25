// Agent du portfolio : 100 % navigateur, sans API, répond uniquement avec les infos ci-dessous
// Trilingue FR / EN / AR (+ reconnaissance de l'arabe tunisien écrit en lettres latines
// pour les questions courantes), avec détection automatique de la langue de la question,
// tolérance aux fautes dans les trois langues et affichage RTL pour l'arabe.
(() => {
const MAIL = "jamelsaafi224@gmail.com";

// ---------- Base de connaissances (mots-clés + réponse par langue) ----------
// fr / en / ar : { keys, text }   — tn : mots-clés en arabe tunisien transcrit en lettres
// latines (chnowa, 3andek…), utilisés seulement pour les questions les plus courantes ;
// la réponse correspondante est alors celle en arabe (ar.text).
const KB = [
  { weight: 1,
    fr: { keys: "bonjour salut hello salam bonsoir hi coucou", text: "👋 Bonjour et bienvenue !\n\nJe peux vous parler de :\n🧠 ses compétences\n🚀 ses projets\n🎓 son parcours\n📩 ses contacts" },
    en: { keys: "hello hi hey morning evening greetings yo sup good", text: "👋 Hello and welcome!\n\nI can tell you about:\n🧠 his skills\n🚀 his projects\n🎓 his background\n📩 his contact info" },
    ar: { keys: "مرحبا السلام سلام اهلا صباح مساء هاي تحية", text: "👋 مرحبًا بك!\n\nيمكنني إخبارك عن:\n🧠 مهاراته\n🚀 مشاريعه\n🎓 مساره الدراسي\n📩 معلومات التواصل" },
    tn: "aslema sbeh5ir mselkhir chnhwalek labes ahla hbibi 3asslema" },

  { weight: 2,
    fr: { keys: "qui profil presentation presente parle about jamel toi who", text: "👨‍💻 Jamel Saafi\n💼 Junior Data Analyst & BI Developer\n🎓 Master professionnel ISIC, mention Très Bien\n📍 Tunis, Tunisie" },
    en: { keys: "who profile about presentation introduce yourself bio jamel", text: "👨‍💻 Jamel Saafi\n💼 Junior Data Analyst & BI Developer\n🎓 Professional Master's in ISIC, highest honors\n📍 Tunis, Tunisia" },
    ar: { keys: "من هو نبذة تعريف عرفني بنفسك السيرة جمال", text: "👨‍💻 جمال الصافي\n💼 محلل بيانات مبتدئ ومطوّر ذكاء أعمال\n🎓 ماجستير مهني ISIC بتقدير امتياز\n📍 تونس العاصمة، تونس" },
    tn: "chkoun jamel 3arfni biha sahbi enti chkoun" },

  { weight: 2,
    fr: { keys: "competence competences skill skills technologie technologies outils maitrise sait connait stack", text: "✨ Compétences de Jamel\n\n📊 BI\nPower BI · SSAS · MDX · SSIS · Kimball\n\n⚙️ Data Engineering\nPython · PySpark · SQL Server · ETL\n\n🤖 Machine Learning\nXGBoost · Scikit-learn · SHAP · Optuna\n\n🧠 IA / LLM\nLlama 3.1 · Prompt engineering · Embeddings" },
    en: { keys: "skills skill competencies technologies tools stack knows proficient good at", text: "✨ Jamel's Skills\n\n📊 BI\nPower BI · SSAS · MDX · SSIS · Kimball\n\n⚙️ Data Engineering\nPython · PySpark · SQL Server · ETL\n\n🤖 Machine Learning\nXGBoost · Scikit-learn · SHAP · Optuna\n\n🧠 AI / LLM\nLlama 3.1 · Prompt engineering · Embeddings" },
    ar: { keys: "مهارات مهاراته تقنيات ادوات يتقن يعرف كفاءات", text: "✨ مهارات جمال\n\n📊 ذكاء الأعمال\nPower BI · SSAS · MDX · SSIS · Kimball\n\n⚙️ هندسة البيانات\nPython · PySpark · SQL Server · ETL\n\n🤖 تعلم آلي\nXGBoost · Scikit-learn · SHAP · Optuna\n\n🧠 ذكاء اصطناعي / LLM\nLlama 3.1 · هندسة الطلبات · Embeddings" },
    tn: "chnowa mahartou mahara yaamel fi chkoun ya3ref ki ya5dem" },

  { weight: 4,
    fr: { keys: "ia llm llama intelligence artificielle prompt embeddings chatbot nlp generative ai", text: "🧠 IA / LLM\n\n🦙 Llama 3.1\n✍️ Prompt engineering\n🔎 Embeddings\n💬 NL-to-MDX : une question en langage naturel devient une requête MDX" },
    en: { keys: "ai llm llama artificial intelligence prompt embeddings chatbot nlp generative", text: "🧠 AI / LLM\n\n🦙 Llama 3.1\n✍️ Prompt engineering\n🔎 Embeddings\n💬 NL-to-MDX: a plain-language question becomes an MDX query" },
    ar: { keys: "ذكاء اصطناعي لاما نماذج لغوية طلبات توليدي", text: "🧠 ذكاء اصطناعي / LLM\n\n🦙 Llama 3.1\n✍️ هندسة الطلبات (Prompt engineering)\n🔎 التضمينات (Embeddings)\n💬 تحويل سؤال بلغة طبيعية إلى استعلام MDX" } },

  { weight: 4,
    fr: { keys: "machine learning ml xgboost modele prediction shap anomalie", text: "🤖 Machine Learning\n\n📈 Prévision : XGBoost, Optuna\n🔍 Explicabilité : SHAP\n🚨 Anomalies : Isolation Forest, LOF\n🧰 Outil : Scikit-learn" },
    en: { keys: "machine learning ml xgboost model prediction shap anomaly forecast", text: "🤖 Machine Learning\n\n📈 Forecasting: XGBoost, Optuna\n🔍 Explainability: SHAP\n🚨 Anomalies: Isolation Forest, LOF\n🧰 Tool: Scikit-learn" },
    ar: { keys: "تعلم الة نموذج تنبؤ شذوذ تعلم الي", text: "🤖 تعلم آلي\n\n📈 التنبؤ: XGBoost، Optuna\n🔍 قابلية التفسير: SHAP\n🚨 كشف الشذوذ: Isolation Forest، LOF\n🧰 أداة: Scikit-learn" } },

  { weight: 4,
    fr: { keys: "power bi powerbi dashboard tableau bord ssas mdx ssis olap decisionnel", text: "📊 Business Intelligence\n\n🟡 Power BI\n🧊 Cubes SSAS et MDX\n🔄 ETL avec SSIS\n⭐ Modélisation de Kimball et KPI" },
    en: { keys: "power bi dashboard ssas mdx ssis olap decision support", text: "📊 Business Intelligence\n\n🟡 Power BI\n🧊 SSAS and MDX cubes\n🔄 ETL with SSIS\n⭐ Kimball modeling and KPIs" },
    ar: { keys: "باور باي لوحة تحكم مكعبات قرار", text: "📊 ذكاء الأعمال\n\n🟡 Power BI\n🧊 مكعبات SSAS وMDX\n🔄 تحويل البيانات (ETL) بواسطة SSIS\n⭐ نمذجة Kimball ومؤشرات الأداء KPI" } },

  { weight: 3,
    fr: { keys: "python pyspark sql etl warehouse entrepot data engineering parquet", text: "⚙️ Data Engineering\n\n🐍 Python et PySpark\n🗄️ SQL Server et Data Warehousing\n🔄 Pipelines ETL\n📦 Parquet" },
    en: { keys: "python pyspark sql etl warehouse engineering parquet pipeline", text: "⚙️ Data Engineering\n\n🐍 Python and PySpark\n🗄️ SQL Server and Data Warehousing\n🔄 ETL Pipelines\n📦 Parquet" },
    ar: { keys: "بايثون بيانات مستودع معالجة", text: "⚙️ هندسة البيانات\n\n🐍 Python و PySpark\n🗄️ SQL Server ومستودعات البيانات\n🔄 خطوط معالجة ETL\n📦 Parquet" } },

  { weight: 2,
    fr: { keys: "projet projets project realisation realisations portfolio travaux", text: "🚀 Projets de Jamel\n\n⚡ STEG Smart BI\n📦 Distrisys\n🏗️ BBT Data Warehouse\n🏥 CRM Santé\n\n👉 Demandez-moi les détails d'un projet !" },
    en: { keys: "project projects portfolio work achievements realizations", text: "🚀 Jamel's Projects\n\n⚡ STEG Smart BI\n📦 Distrisys\n🏗️ BBT Data Warehouse\n🏥 Healthcare CRM\n\n👉 Ask me for details about a project!" },
    ar: { keys: "مشروع مشاريع اعمال انجازات", text: "🚀 مشاريع جمال\n\n⚡ STEG Smart BI\n📦 Distrisys\n🏗️ مستودع بيانات BBT\n🏥 نظام إدارة طبية CRM\n\n👉 اسألني عن تفاصيل أي مشروع!" },
    tn: "mashari3ou mashrou3 mashrou3ou mashrou3ek mashrou3i ama sna3 mashari3" },

  { weight: 6,
    fr: { keys: "steg pfe fin etude coupures electrique expert", text: "⚡ STEG Smart BI (PFE)\n🎯 Analyser et prédire les coupures électriques\n\n🏗️ Entrepôt en constellation\n📊 Cube SSAS et Power BI\n📈 Prévisions XGBoost\n🚨 Détection d'anomalies\n💬 Assistant IA" },
    en: { keys: "steg thesis graduation outage power expert", text: "⚡ STEG Smart BI (Graduation Project)\n🎯 Analyze and predict power outages\n\n🏗️ Constellation warehouse\n📊 SSAS cube and Power BI\n📈 XGBoost forecasts\n🚨 Anomaly detection\n💬 AI assistant" },
    ar: { keys: "ستاغ تخرج انقطاع كهرباء خبير", text: "⚡ STEG Smart BI (مشروع تخرج)\n🎯 تحليل والتنبؤ بانقطاعات التيار الكهربائي\n\n🏗️ مستودع بيانات نجمي موسع\n📊 مكعب SSAS و Power BI\n📈 تنبؤات XGBoost\n🚨 كشف الشذوذ\n💬 مساعد ذكاء اصطناعي" } },

  { weight: 6,
    fr: { keys: "distrisys vente ventes electromenager rentabilite", text: "📦 Distrisys\n🎯 Système décisionnel de distribution\n\n💰 Ventes et rentabilité\n👥 Clients\n🚚 Logistique\n📊 Budget vs réalisé\n\n🛠️ SSIS · SSAS · Power BI" },
    en: { keys: "distrisys sales appliance profitability distribution", text: "📦 Distrisys\n🎯 Decision-support system for distribution\n\n💰 Sales and profitability\n👥 Customers\n🚚 Logistics\n📊 Budget vs actual\n\n🛠️ SSIS · SSAS · Power BI" },
    ar: { keys: "ديستريسيس مبيعات اجهزة ربحية توزيع", text: "📦 Distrisys\n🎯 نظام دعم قرار للتوزيع\n\n💰 المبيعات والربحية\n👥 العملاء\n🚚 اللوجستيات\n📊 الميزانية مقابل المُنجز\n\n🛠️ SSIS · SSAS · Power BI" } },

  { weight: 6,
    fr: { keys: "bbt bronze silver gold", text: "🏗️ BBT Data Warehouse\n\n🥉 Bronze → 🥈 Silver → 🥇 Gold\n📊 Tableaux de bord Power BI\n\n🛠️ PySpark · SQL Server" },
    en: { keys: "bbt bronze silver gold warehouse", text: "🏗️ BBT Data Warehouse\n\n🥉 Bronze → 🥈 Silver → 🥇 Gold\n📊 Power BI dashboards\n\n🛠️ PySpark · SQL Server" },
    ar: { keys: "بي بي تي برونز سيلفر جولد مستودع", text: "🏗️ مستودع بيانات BBT\n\n🥉 Bronze → 🥈 Silver → 🥇 Gold\n📊 لوحات Power BI\n\n🛠️ PySpark · SQL Server" } },

  { weight: 6,
    fr: { keys: "crm sante medecin patient django docboard", text: "🏥 CRM Santé\n🎯 Relier médecins et patients\n\n📅 Rendez-vous\n💊 Ordonnances\n🧾 Factures\n💳 Paiement Stripe\n\n🛠️ Django" },
    en: { keys: "crm health doctor patient django healthcare", text: "🏥 Healthcare CRM\n🎯 Connecting doctors and patients\n\n📅 Appointments\n💊 Prescriptions\n🧾 Invoices\n💳 Stripe payment\n\n🛠️ Django" },
    ar: { keys: "سي ار ام صحة طبيب مريض جانغو", text: "🏥 نظام إدارة طبية CRM\n🎯 ربط الأطباء بالمرضى\n\n📅 المواعيد\n💊 الوصفات الطبية\n🧾 الفواتير\n💳 الدفع عبر Stripe\n\n🛠️ Django" } },

  { weight: 3,
    fr: { keys: "experience experiences stage stages travail travaille entreprise designet", text: "💼 Expérience\n\n⚡ STEG : Stagiaire BI & Data Analytics\n📅 Fév. – Juin 2026\n\n💻 Designet Web Agency : Développeur logiciel\n📅 2024\n\n🌐 Designet Web Agency : Développeur web\n📅 2023" },
    en: { keys: "experience internship work company career history", text: "💼 Experience\n\n⚡ STEG: BI & Data Analytics Intern\n📅 Feb. – Jun. 2026\n\n💻 Designet Web Agency: Software Developer\n📅 2024\n\n🌐 Designet Web Agency: Web Developer\n📅 2023" },
    ar: { keys: "خبرة تدريب عمل شركة مسار مهني", text: "💼 الخبرة\n\n⚡ STEG: متدرب BI وتحليل بيانات\n📅 فيفري – جوان 2026\n\n💻 Designet Web Agency: مطوّر برمجيات\n📅 2024\n\n🌐 Designet Web Agency: مطوّر ويب\n📅 2023" } },

  { weight: 3,
    fr: { keys: "formation etude etudes diplome master licence universite faculte fsegn bac parcours", text: "🎓 Formation\n\n🏅 Master ISIC (2024 – 2026)\nMention Très Bien\n\n📘 Licence en Informatique de Gestion, BI (2021 – 2024)\n\n🏛️ FSEG de Nabeul" },
    en: { keys: "education degree master bachelor university faculty studies diploma", text: "🎓 Education\n\n🏅 ISIC Master's (2024 – 2026)\nHighest honors\n\n📘 Bachelor's in Management Computing, BI (2021 – 2024)\n\n🏛️ FSEG of Nabeul" },
    ar: { keys: "تكوين دراسة شهادة ماجستير اجازة جامعة كلية", text: "🎓 التكوين\n\n🏅 ماجستير ISIC (2024 – 2026)\nبتقدير امتياز\n\n📘 إجازة في الإعلامية التصرفية، اختصاص ذكاء الأعمال (2021 – 2024)\n\n🏛️ كلية العلوم الاقتصادية وعلوم التصرف بنابل" } },

  { weight: 3,
    fr: { keys: "langue langues arabe francais anglais english", text: "🌍 Langues\n\n🗣️ Arabe : langue maternelle\n💬 Français : bon niveau\n💬 Anglais : bon niveau" },
    en: { keys: "language languages arabic french english speak", text: "🌍 Languages\n\n🗣️ Arabic: native language\n💬 French: good level\n💬 English: good level" },
    ar: { keys: "لغة لغات عربي فرنسي انجليزي", text: "🌍 اللغات\n\n🗣️ العربية: اللغة الأم\n💬 الفرنسية: مستوى جيد\n💬 الإنجليزية: مستوى جيد" } },

  { weight: 4,
    fr: { keys: "contact contacter contacte email mail adresse linkedin joindre message recruter telephone tel numero phone appeler portable whatsapp", text: "📩 Contactez Jamel\n\n📱 +216 25 947 459\n✉️ " + MAIL + "\n🔗 https://linkedin.com/in/jamel-saafi-82a1312a6" },
    en: { keys: "contact email mail address linkedin reach message recruit phone number call whatsapp", text: "📩 Contact Jamel\n\n📱 +216 25 947 459\n✉️ " + MAIL + "\n🔗 https://linkedin.com/in/jamel-saafi-82a1312a6" },
    ar: { keys: "اتصال تواصل ايميل بريد عنوان رسالة توظيف هاتف رقم اتصل", text: "📩 تواصل مع جمال\n\n📱 +216 25 947 459\n✉️ " + MAIL + "\n🔗 https://linkedin.com/in/jamel-saafi-82a1312a6" },
    tn: "3andek rakem win nhaki testanaw telifoun whatsapp" },

  { weight: 5,
    fr: { keys: "cv resume curriculum telecharger", text: "📄 Le CV de Jamel\n\n⬇️ Cliquez pour l'ouvrir :\nCV_Jamel_Saafi.pdf" },
    en: { keys: "cv resume curriculum download", text: "📄 Jamel's CV\n\n⬇️ Click to open it:\nCV_Jamel_Saafi.pdf" },
    ar: { keys: "سيرة ذاتية تحميل", text: "📄 السيرة الذاتية لجمال\n\n⬇️ اضغط لفتحها:\nCV_Jamel_Saafi.pdf" },
    tn: "3andou cv testanaw télécharger cv fama cv" },

  { weight: 3,
    fr: { keys: "disponible disponibilite recherche poste emploi job opportunite embauche", text: "✅ Jamel est ouvert aux opportunités en Data & BI\n\n🤝 Écrivez-lui :\n✉️ " + MAIL },
    en: { keys: "available availability looking job position opportunity hire open", text: "✅ Jamel is open to opportunities in Data & BI\n\n🤝 Write to him:\n✉️ " + MAIL },
    ar: { keys: "متاح متوفر بحث عمل وظيفة فرصة توظيف", text: "✅ جمال منفتح على الفرص في مجال البيانات وذكاء الأعمال\n\n🤝 راسله:\n✉️ " + MAIL },
    tn: "fama khedma disponible taw yn9i yelzmou khedma 3andou khedma" },

  { weight: 3,
    fr: { keys: "ou habite ville localisation tunis tunisie location", text: "📍 Jamel est basé à Tunis, en Tunisie 🇹🇳" },
    en: { keys: "where live city location tunis tunisia based", text: "📍 Jamel is based in Tunis, Tunisia 🇹🇳" },
    ar: { keys: "اين يسكن مدينة تونس موقع", text: "📍 جمال مقيم في تونس العاصمة، تونس 🇹🇳" } },

  { weight: 6,
    fr: { keys: "point points fort forts force forces atout atouts qualite qualites strength strengths", text: "💪 Points forts de Jamel\n\n🔗 Chaîne décisionnelle complète : ETL, entrepôt, cube, tableaux de bord\n🤖 Machine Learning et IA / LLM appliqués\n💻 Base en développement web\n🏅 Master avec mention Très Bien\n⚡ Projet concret réalisé pour la STEG" },
    en: { keys: "strength strengths strong point quality qualities asset advantage", text: "💪 Jamel's Strengths\n\n🔗 Full decision chain: ETL, warehouse, cube, dashboards\n🤖 Applied Machine Learning and AI / LLM\n💻 Web development background\n🏅 Master's with highest honors\n⚡ Concrete project delivered for STEG" },
    ar: { keys: "نقاط قوة ميزة مهارة قوي", text: "💪 نقاط قوة جمال\n\n🔗 سلسلة قرار كاملة: ETL، مستودع بيانات، مكعب، لوحات متابعة\n🤖 تعلم آلي وذكاء اصطناعي / LLM مُطبَّق\n💻 خلفية في تطوير الويب\n🏅 ماجستير بتقدير امتياز\n⚡ مشروع ملموس أُنجز لصالح STEG" } },

  { weight: 6,
    fr: { keys: "pourquoi recruter embaucher choisir why hire avantage valeur", text: "🌟 Pourquoi choisir Jamel ?\n\n📊 Il couvre la donnée de bout en bout\n🧠 Il sait intégrer un LLM dans une application\n⚡ Il a livré un projet complet pour la STEG\n🎓 Mention Très Bien" },
    en: { keys: "why hire choose advantage value recruit", text: "🌟 Why choose Jamel?\n\n📊 He covers the data chain end-to-end\n🧠 He knows how to integrate an LLM into an application\n⚡ He delivered a complete project for STEG\n🎓 Highest honors" },
    ar: { keys: "لماذا توظيف اختيار ميزة قيمة", text: "🌟 لماذا تختار جمال؟\n\n📊 يغطي سلسلة البيانات من البداية إلى النهاية\n🧠 يعرف كيف يدمج نموذج LLM داخل تطبيق\n⚡ أنجز مشروعًا متكاملًا لصالح STEG\n🎓 تقدير امتياز" } },

  { weight: 3,
    fr: { keys: "web developpement developpeur angular spring laravel flask java php javascript html css frontend backend", text: "💻 Développement\n\n🐍 Flask · Django\n🅰️ Angular\n🍃 Spring Boot · Java\n🐘 Laravel · PHP" },
    en: { keys: "web development developer angular spring laravel flask java php javascript html css frontend backend", text: "💻 Development\n\n🐍 Flask · Django\n🅰️ Angular\n🍃 Spring Boot · Java\n🐘 Laravel · PHP" },
    ar: { keys: "تطوير ويب مطور برمجة", text: "💻 التطوير\n\n🐍 Flask · Django\n🅰️ Angular\n🍃 Spring Boot · Java\n🐘 Laravel · PHP" } },

  { weight: 4,
    fr: { keys: "base bases donnees database sqlite mysql", text: "🗄️ Bases de données\n\n✅ SQL\n✅ SQL Server\n✅ SQLite" },
    en: { keys: "database databases sqlite mysql sql", text: "🗄️ Databases\n\n✅ SQL\n✅ SQL Server\n✅ SQLite" },
    ar: { keys: "قاعدة بيانات قواعد", text: "🗄️ قواعد البيانات\n\n✅ SQL\n✅ SQL Server\n✅ SQLite" } },

  { weight: 4,
    fr: { keys: "methode methodes methodologie agile scrum crisp gimsi kimball git ubuntu linux outil", text: "🧭 Méthodes et outils\n\n🔁 Agile / Scrum\n📐 CRISP-DM · GIMSI · Kimball\n🛠️ Git · Ubuntu · Visual Studio · SSMS" },
    en: { keys: "method methodology agile scrum crisp gimsi kimball git ubuntu linux tool", text: "🧭 Methods and tools\n\n🔁 Agile / Scrum\n📐 CRISP-DM · GIMSI · Kimball\n🛠️ Git · Ubuntu · Visual Studio · SSMS" },
    ar: { keys: "منهجية ادوات اجايل سكرم", text: "🧭 المنهجيات والأدوات\n\n🔁 Agile / Scrum\n📐 CRISP-DM · GIMSI · Kimball\n🛠️ Git · Ubuntu · Visual Studio · SSMS" } },

  { weight: 4,
    fr: { keys: "role metier cherche vise objectif souhaite ambition avenir", text: "🎯 Objectif de Jamel\n\nUn premier poste de Data Analyst ou BI Developer, et contribuer à des projets Data à fort impact. 🚀" },
    en: { keys: "goal objective seeking aim ambition future role want", text: "🎯 Jamel's Goal\n\nA first position as Data Analyst or BI Developer, and contributing to high-impact Data projects. 🚀" },
    ar: { keys: "هدف يطمح يبحث مستقبل وظيفة طموح", text: "🎯 هدف جمال\n\nالحصول على منصب أول كمحلل بيانات أو مطوّر BI، والمساهمة في مشاريع بيانات ذات أثر كبير. 🚀" } },

  { weight: 8,
    fr: { keys: "salaire pretention remuneration salary age faible faiblesse defaut hobby loisir permis mariee", text: "🤝 C'est une question à poser directement à Jamel.\n\n📱 +216 25 947 459\n✉️ " + MAIL },
    en: { keys: "salary expected pay age weakness hobby marital license weaknesses", text: "🤝 That's a question best asked directly to Jamel.\n\n📱 +216 25 947 459\n✉️ " + MAIL },
    ar: { keys: "راتب اجر عمر زواج هواية ضعف", text: "🤝 هذا سؤال يُطرح مباشرة على جمال.\n\n📱 +216 25 947 459\n✉️ " + MAIL } },

  { weight: 2,
    fr: { keys: "aide help quoi question questions peux sais faire menu", text: "💡 Demandez-moi par exemple :\n\n💪 ses points forts\n🧠 ses compétences\n🚀 ses projets\n💼 son expérience\n🎓 sa formation\n🌍 ses langues\n📩 ses contacts" },
    en: { keys: "help what question questions can do menu assist", text: "💡 You can ask me, for example:\n\n💪 his strengths\n🧠 his skills\n🚀 his projects\n💼 his experience\n🎓 his education\n🌍 his languages\n📩 his contact info" },
    ar: { keys: "مساعدة سؤال ماذا قائمة", text: "💡 يمكنك أن تسألني مثلًا عن:\n\n💪 نقاط قوته\n🧠 مهاراته\n🚀 مشاريعه\n💼 خبرته\n🎓 تكوينه\n🌍 لغاته\n📩 معلومات التواصل" },
    tn: "chnowa najem na3mal chnowa fama aide 3awenni" },

  { weight: 1,
    fr: { keys: "merci thanks bye revoir", text: "😊 Avec plaisir !\n\n📩 Pour aller plus loin : " + MAIL },
    en: { keys: "thanks thank bye goodbye cheers", text: "😊 You're welcome!\n\n📩 To go further: " + MAIL },
    ar: { keys: "شكرا الى اللقاء وداعا", text: "😊 العفو!\n\n📩 لمزيد من المعلومات: " + MAIL } },
];

const FALLBACK = {
  fr: "🤔 Je n'ai pas cette information.\n\n💡 Essayez : points forts, compétences, projets, expérience, formation ou contact.\n\n📩 Ou écrivez à Jamel :\n" + MAIL,
  en: "🤔 I don't have that information.\n\n💡 Try: strengths, skills, projects, experience, education or contact.\n\n📩 Or write to Jamel:\n" + MAIL,
  ar: "🤔 ليست لدي هذه المعلومة.\n\n💡 جرّب: نقاط القوة، المهارات، المشاريع، الخبرة، التكوين أو التواصل.\n\n📩 أو راسل جمال:\n" + MAIL,
};

// ---------- Normalisation + distance d'édition (tolérance aux fautes, FR/EN/AR) ----------
function stripLatinAccents(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
// Unifie les variantes de lettres arabes et retire les voyelles courtes (harakat) et le tatweel,
// pour que "مهاراتو" / "مهاراته" / "مهارات" se rapprochent après normalisation.
function normalizeArabic(s) {
  return s
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[إأآا]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي");
}
const norm = s => {
  let str = normalizeArabic(stripLatinAccents(s.toLowerCase()));
  return str.replace(/[^a-z0-9\u0600-\u06FF ]/g, " ").split(/\s+/).filter(Boolean);
};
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
// Tolérance aux fautes : plus permissive sur les mots-clés arabes (souvent courts, racines
// de 4-6 lettres) pour bien couvrir les fautes de frappe en arabe ; plus stricte sur les mots
// latins courts (fr/en) pour éviter les confusions entre deux mots usuels proches ("where"/"there").
function close(w, k) {
  if (w === k) return 1;
  if (w.length < 3) return 0;
  const isArabicKey = /[\u0600-\u06FF]/.test(k);
  const minLen = isArabicKey ? 4 : 7;
  if (k.length < minLen) return 0;
  const maxDist = isArabicKey ? (k.length > 6 ? 2 : 1) : (k.length > 10 ? 2 : 1);
  return dist(w, k) <= maxDist ? .8 : 0;
}
// Marqueurs typiques de l'arabe tunisien transcrit en lettres latines : ce sont des mots-outils
// (quoi, qui, où, tu as…) qui n'existent pas en français/anglais, donc leur seule présence suffit
// à reconnaître une question en « derja » — même mélangée à des mots français (« chnowa projet
// mte3ek ? »). Ils sont écartés du score de pertinence (ce sont des mots-outils, pas des mots-clés
// de contenu) mais déclenchent le basculement vers la réponse arabe.
// Mots qui servent uniquement à détecter qu'une question est écrite en derja (ils ne sont jamais
// scorés) : interrogatifs/mots-outils tunisiens (chnowa, chkoun, win…) + salutations/expressions
// courantes (aslema, labes…), ces dernières restant par ailleurs scorables (voir TN_FILLER ci-dessous).
const TN_DETECT = "chnowa chnoua chkoun kifech kifeh ki win wein fama famma 3andek 3andou mte3i mte3ek mte3ou mte3ha aslema sbeh5ir mselkhir chnhwalek labes hbibi yezzi barcha behi taw n7eb n9dr 3asslema ahla".split(" ");
// Sous-ensemble purement grammatical (interrogatifs, possessifs) : celui-là est retiré du score de
// pertinence pour ne pas faire concurrence aux vrais mots-clés de contenu (mahara, mashrou3, cv…).
const TN_FILLER = "chnowa chnoua chkoun kifech kifeh ki win wein fama famma 3andek 3andou mte3i mte3ek mte3ou mte3ha ama".split(" ");
const STOP = (
  "le la les de des du un une et est son sa ses tes ton ta tu il je quel quels quelle quelles sont pour avec dans que qui ou comment pourquoi combien peux peut as a ai " +
  "the is are your what who how why can does do his her an in on for with about tell me my " +
  "من في هل ماذا كيف متي اين لماذا هو هي انت انا نحن هم كم علي الي عن مع هذا هذه ذلك التي الذي يا " +
  TN_FILLER.join(" ")
).split(/\s+/).filter(Boolean);

function scoreAgainst(words, keysStr) {
  const ks = keysStr.split(" ");
  return words.reduce((s, w) => s + Math.max(0, ...ks.map(k => close(w, k))), 0);
}
function bestInLang(words, langKey) {
  let best = null, top = 0;
  for (const entry of KB) {
    let keysStr, text;
    if (langKey === "tn") {
      if (!entry.tn) continue;
      // On ajoute aussi les mots-clés fr/en : en derja tunisienne il est très courant d'emprunter
      // des noms français ou anglais ("projet", "cv", "contact"...) au milieu d'une phrase arabe.
      keysStr = entry.tn + " " + (entry.fr ? entry.fr.keys : "") + " " + (entry.en ? entry.en.keys : "");
      text = entry.ar.text;
    } else {
      const sub = entry[langKey];
      if (!sub) continue;
      keysStr = sub.keys; text = sub.text;
    }
    const score = scoreAgainst(words, keysStr) * entry.weight;
    if (score > top) { top = score; best = text; }
  }
  return { top, text: best };
}
// Détecte la langue de la question en comparant les scores obtenus dans chaque langue
// (plutôt qu'une liste de mots-outils) : plus robuste et gère nativement les fautes de frappe.
function answer(q) {
  const hasArabicScript = /[\u0600-\u06FF]/.test(q);
  const rawWords = norm(q);
  const words = rawWords.filter(w => !STOP.includes(w));
  if (hasArabicScript) {
    const r = bestInLang(words, "ar");
    return { text: r.text || FALLBACK.ar, lang: "ar" };
  }
  // Un marqueur tunisien détecté (même isolé) oriente directement vers la réponse arabe, pour ne
  // pas laisser un mot français emprunté ("projet") faire basculer la réponse vers le français.
  const isTunisian = rawWords.some(w => TN_DETECT.includes(w));
  if (isTunisian) {
    const r = bestInLang(words, "tn");
    return { text: r.text || FALLBACK.ar, lang: "ar" };
  }
  const candidates = [
    { lang: "fr", respLang: "fr", ...bestInLang(words, "fr") },
    { lang: "en", respLang: "en", ...bestInLang(words, "en") },
  ].sort((a, b) => b.top - a.top);
  const winner = candidates[0];
  if (winner.top > 0) return { text: winner.text, lang: winner.respLang };
  const site = (typeof window !== "undefined" && window.PortfolioLang && window.PortfolioLang.get()) || "fr";
  return { text: FALLBACK[site] || FALLBACK.fr, lang: site };
}
if (typeof document === "undefined") { module.exports = answer; return; }

// ---------- Textes de l'interface du widget (FR / EN / AR) ----------
const CHROME = {
  fr: { status: "En ligne · répond instantanément", close: "Fermer", chips: ["🧠 Compétences", "🚀 Projets", "🎓 Formation", "📩 Contact"],
    placeholder: "Écrivez votre question…", inputLabel: "Votre question", send: "Envoyer", openLabel: "Ouvrir l'assistant",
    tooltip: "✨ Posez-moi une question", greeting: "👋 Bonjour ! Je réponds à vos questions sur Jamel : compétences, projets, parcours et contact.",
    dialogLabel: "Assistant de Jamel", title: "Assistant de Jamel" },
  en: { status: "Online · replies instantly", close: "Close", chips: ["🧠 Skills", "🚀 Projects", "🎓 Education", "📩 Contact"],
    placeholder: "Type your question…", inputLabel: "Your question", send: "Send", openLabel: "Open the assistant",
    tooltip: "✨ Ask me a question", greeting: "👋 Hello! I answer your questions about Jamel: skills, projects, background and contact.",
    dialogLabel: "Jamel's Assistant", title: "Jamel's Assistant" },
  ar: { status: "متصل · يجيب فورًا", close: "إغلاق", chips: ["🧠 المهارات", "🚀 المشاريع", "🎓 التكوين", "📩 التواصل"],
    placeholder: "اكتب سؤالك…", inputLabel: "سؤالك", send: "إرسال", openLabel: "افتح المساعد",
    tooltip: "✨ اطرح علي سؤالاً", greeting: "👋 مرحبًا! أجيب عن أسئلتك حول جمال: المهارات، المشاريع، المسار والتواصل.",
    dialogLabel: "مساعد جمال", title: "مساعد جمال" },
};

document.head.insertAdjacentHTML("beforeend", `<style>
#ag-btn,#ag,#ag *{box-sizing:border-box;font-family:Inter,Arial,sans-serif}
html[dir="rtl"] #ag,html[dir="rtl"] #ag *{font-family:Cairo,Inter,Arial,sans-serif}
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
.ag-head small::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#4ade80;margin-inline-end:6px}
.ag-langs{display:flex;gap:4px;margin-inline-start:8px;flex:none}
.ag-lang-btn{border:1px solid #ffffff33;background:#ffffff14;color:#fff;font-size:11px;font-weight:700;padding:5px 7px;border-radius:8px;cursor:pointer;line-height:1;transition:.2s}
.ag-lang-btn:hover{background:#ffffff28}
.ag-lang-btn.on{background:#fff;color:#0a1324;border-color:#fff}
#ag-x{margin-inline-start:auto;width:32px;height:32px;border:0;border-radius:50%;background:#ffffff22;color:#fff;font-size:20px;cursor:pointer;flex:none}
#ag-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.55;scrollbar-width:thin;scrollbar-color:#22344f transparent}
#ag-log p{margin:0;padding:11px 14px;border-start-start-radius:18px;border-start-end-radius:18px;border-end-end-radius:18px;border-end-start-radius:4px;background:#17233d;border:1px solid #ffffff12;align-self:flex-start;max-width:86%;overflow-wrap:anywhere;white-space:pre-line;animation:agIn .3s}
#ag-log p.me{align-self:flex-end;border-end-end-radius:4px;border-end-start-radius:18px;background:linear-gradient(135deg,var(--a),#18a0c9);color:#06121d;font-weight:500}
#ag-log a{color:var(--a);font-weight:600}
.ag-chips{display:flex;gap:8px;padding:0 16px 12px;flex-wrap:wrap}
.ag-chips button{font-size:12.5px;padding:7px 12px;border-radius:20px;border:1px solid #21c6b766;background:#21c6b712;color:#bff5ef;cursor:pointer;transition:.25s}
.ag-chips button:hover{background:var(--a);color:#06121d;transform:translateY(-2px)}
.ag-bar{display:flex;gap:8px;margin:0 12px 12px;padding-block:5px;padding-inline-start:16px;padding-inline-end:5px;border-radius:30px;background:#060d1b;border:1px solid var(--line)}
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
<div class="ag-head"><span class="ag-av"></span><div><b id="ag-title">Assistant de Jamel</b><small id="ag-status">En ligne · répond instantanément</small></div>
<div class="ag-langs"><button type="button" class="ag-lang-btn" data-lang="fr">FR</button><button type="button" class="ag-lang-btn" data-lang="en">EN</button><button type="button" class="ag-lang-btn" data-lang="ar">AR</button></div>
<button id="ag-x" type="button" aria-label="Fermer">×</button></div>
<div id="ag-log" aria-live="polite"></div>
<div class="ag-chips"><button type="button" data-i="0">🧠 Compétences</button><button type="button" data-i="1">🚀 Projets</button><button type="button" data-i="2">🎓 Formation</button><button type="button" data-i="3">📩 Contact</button></div>
<div class="ag-bar"><input id="ag-in" placeholder="Écrivez votre question…" aria-label="Votre question"><button id="ag-send" type="button" aria-label="Envoyer">➤</button></div>
</div>`);
const $id = id => document.getElementById(id);
const $$ = s => [...document.querySelectorAll(s)];
const box = $id("ag"), log = $id("ag-log"), input = $id("ag-in"), btn = $id("ag-btn");

function say(text, me, lang) {
  const p = document.createElement("p");
  if (me) p.className = "me";
  p.lang = lang || "fr";
  p.dir = lang === "ar" ? "rtl" : "ltr";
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

let lang = (window.PortfolioLang && window.PortfolioLang.get()) || localStorage.getItem("portfolioLang") || "fr";

function setAgentChrome(l) {
  lang = CHROME[l] ? l : "fr";
  const c = CHROME[lang];
  box.setAttribute("aria-label", c.dialogLabel);
  box.dir = lang === "ar" ? "rtl" : "ltr";
  box.lang = lang;
  $id("ag-title").textContent = c.title;
  $id("ag-status").textContent = c.status;
  $id("ag-x").setAttribute("aria-label", c.close);
  $id("ag-in").placeholder = c.placeholder;
  $id("ag-in").setAttribute("aria-label", c.inputLabel);
  $id("ag-send").setAttribute("aria-label", c.send);
  btn.setAttribute("aria-label", c.openLabel);
  $id("ag-tip").textContent = c.tooltip;
  $$(".ag-chips button").forEach(b => { b.textContent = c.chips[+b.dataset.i]; });
  $$(".ag-lang-btn").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
}

const ask = q => {
  const qLang = /[\u0600-\u06FF]/.test(q) ? "ar" : null; // juste pour l'affichage immédiat du message tapé
  say(q, true, qLang || lang);
  const res = answer(q);
  say(res.text, false, res.lang);
  log.scrollTop = log.lastChild.offsetTop - log.offsetTop - 60;
};
const send = () => { const q = input.value.trim(); if (q) { input.value = ""; ask(q); } };
const toggle = open => { box.hidden = !open; btn.classList.toggle("on", open); if (open && innerWidth > 600) input.focus(); };
btn.onclick = () => toggle(box.hidden);
$id("ag-x").onclick = () => toggle(false);
$id("ag-send").onclick = send;
$$(".ag-chips button").forEach(b => b.onclick = () => ask(b.textContent.replace(/^\S+ /, "")));
$$(".ag-lang-btn").forEach(b => b.onclick = () => {
  if (window.PortfolioLang) window.PortfolioLang.set(b.dataset.lang);
  else setAgentChrome(b.dataset.lang);
});
document.addEventListener("sitelangchange", e => setAgentChrome(e.detail.lang));
box.addEventListener("keydown", e => {
  e.stopPropagation();
  if (e.key === "Escape") toggle(false);
  if (e.key === "Enter" && e.target === input) send();
});

setAgentChrome(lang);
say(CHROME[lang].greeting, false, lang);
})();
