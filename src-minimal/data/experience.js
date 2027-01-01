const companies = ["Logix Contact", "Devline Solutions", "Mindstorm Studios", "Freelance"];
const stacks = [
  ["React", "TypeScript", "Node.js", "REST APIs", "Docker", "MinIO"],
  ["SvelteKit", "Node.js", "FastAPI", "AI integration", "Stripe"],
  ["Nuxt.js", "FeathersJS", "PostgreSQL", "REST APIs"],
  ["React", "Next.js", "Node.js", "MongoDB"],
];

const content = {
  en: {
    title: "Experience.",
    label: "Professional journey",
    intro: "3+ years of combined freelance and professional experience, building software for real users.",
    rows: [
      ["Full-Stack Software Engineer", "Jun 2026 – Present", "Develop and maintain business software, including complex CRM workflows, dynamic forms, asynchronous media processing and Docker-based deployments."],
      ["Full-Stack Engineer", "Oct 2025 – Jun 2026", "Contributed to Correctia, an AI-powered French writing and learning platform with 300+ registered users. Built AI feedback features and Stripe subscription workflows."],
      ["Associate Software Engineer", "Mar 2025 – Sep 2025", "Developed a CMS and REST APIs using Nuxt.js, FeathersJS and PostgreSQL in an Agile product team."],
      ["Full-Stack Developer · Self-employed", "Mar 2023 – Jul 2026", "Delivered client-facing e-commerce and business management applications, including Heartland Rehab and Khalid Book Depot. Freelance work overlapped with professional roles."],
    ],
    extras: "Currently building & learning",
    pos: "Counterpoint POS",
    posText: "An independent multi-tenant retail operations project with a Next.js frontend, Express API, PostgreSQL database per company, inventory, sales and tenant provisioning. In development; production rollout is not yet complete.",
    ai: "AI Connect · Svelte example",
    aiText: "Built a Vite example connecting AI Wallet, streaming model responses and executing an MCP tool, with regression tests. PR #1148 was closed unmerged.",
    pr: "View pull request",
  },
  fr: {
    title: "Expérience.",
    label: "Parcours professionnel",
    intro: "Plus de trois ans d'expérience professionnelle et freelance cumulée, à construire des logiciels pour de vrais utilisateurs.",
    rows: [
      ["Ingénieur logiciel full-stack", "Juin 2026 – aujourd'hui", "Développement de logiciels métier : workflows CRM complexes, formulaires dynamiques, traitement asynchrone des médias et déploiements Docker."],
      ["Ingénieur full-stack", "Oct. 2025 – juin 2026", "Contribution à Correctia, plateforme d'apprentissage et d'écriture du français par IA avec plus de 300 inscrits. Développement du retour IA et des abonnements Stripe."],
      ["Ingénieur logiciel associé", "Mars 2025 – sept. 2025", "Développement d'un CMS et d'API REST avec Nuxt.js, FeathersJS et PostgreSQL au sein d'une équipe Agile."],
      ["Développeur full-stack indépendant", "Mars 2023 – juil. 2026", "Livraison d'applications e-commerce et de gestion, dont Heartland Rehab et Khalid Book Depot. Activité freelance en parallèle de postes professionnels."],
    ],
    extras: "En cours de développement et d'apprentissage",
    pos: "Counterpoint POS",
    posText: "Projet indépendant de gestion commerciale multi-tenant : Next.js, API Express, base PostgreSQL par entreprise, stocks, ventes et provisionnement. En développement, non déployé en production.",
    ai: "AI Connect · exemple Svelte",
    aiText: "Exemple Vite reliant AI Wallet, réponses en streaming et outil MCP, avec tests de régression. La PR #1148 a été fermée sans fusion.",
    pr: "Voir la pull request",
  },
  ar: {
    title: "الخبرة.",
    label: "المسار المهني",
    intro: "أكثر من ثلاث سنوات من الخبرة المهنية والعمل الحر مجتمعةً، في بناء برمجيات لمستخدمين حقيقيين.",
    rows: [
      ["مهندس برمجيات متكامل", "يونيو 2026 – الآن", "تطوير برمجيات الأعمال، بما فيها سير عمل CRM المعقد، والنماذج الديناميكية، ومعالجة الوسائط غير المتزامنة، والنشر باستخدام Docker."],
      ["مهندس برمجيات متكامل", "أكتوبر 2025 – يونيو 2026", "المساهمة في Correctia لتعلم الفرنسية والكتابة بالذكاء الاصطناعي، مع أكثر من 300 مستخدم مسجل. تطوير ميزات التغذية الراجعة واشتراكات Stripe."],
      ["مهندس برمجيات مساعد", "مارس 2025 – سبتمبر 2025", "تطوير نظام إدارة محتوى وواجهات REST باستخدام Nuxt.js وFeathersJS وPostgreSQL ضمن فريق Agile."],
      ["مطور متكامل مستقل", "مارس 2023 – يوليو 2026", "تسليم تطبيقات التجارة الإلكترونية وإدارة الأعمال لعملاء مثل Heartland Rehab وKhalid Book Depot. تداخل العمل الحر مع بعض الوظائف المهنية."],
    ],
    extras: "مشاريع أطورها وأتعلم منها",
    pos: "Counterpoint POS",
    posText: "مشروع مستقل لإدارة عمليات البيع بالتجزئة متعدد المستأجرين، باستخدام Next.js وExpress وقاعدة PostgreSQL لكل شركة، مع المخزون والمبيعات وتهيئة الشركات. لا يزال قيد التطوير.",
    ai: "AI Connect · مثال Svelte",
    aiText: "بنيت مثال Vite يربط AI Wallet ويعرض الردود المتدفقة وينفذ أداة MCP، مع اختبارات لمنع تكرار الأخطاء. أُغلق الطلب #1148 دون دمج.",
    pr: "عرض طلب الدمج",
  },
  it: {
    title: "Esperienza.",
    label: "Percorso professionale",
    intro: "Oltre tre anni di esperienza complessiva tra lavoro freelance e professionale, costruendo software per utenti reali.",
    rows: [
      ["Software engineer full-stack", "Giu 2026 – oggi", "Sviluppo software aziendali: flussi CRM complessi, moduli dinamici, elaborazione asincrona dei media e deploy con Docker."],
      ["Ingegnere full-stack", "Ott 2025 – giu 2026", "Contributo a Correctia, piattaforma AI per scrittura e apprendimento del francese con oltre 300 utenti registrati. Feedback AI e abbonamenti Stripe."],
      ["Software engineer associato", "Mar 2025 – set 2025", "Sviluppo di un CMS e API REST con Nuxt.js, FeathersJS e PostgreSQL in un team Agile."],
      ["Sviluppatore full-stack freelance", "Mar 2023 – lug 2026", "Consegna di applicazioni e-commerce e gestionali, tra cui Heartland Rehab e Khalid Book Depot. Attività freelance sovrapposta a ruoli professionali."],
    ],
    extras: "Progetti in corso e apprendimento",
    pos: "Counterpoint POS",
    posText: "Progetto indipendente di gestione retail multi-tenant con Next.js, API Express, un database PostgreSQL per azienda, inventario, vendite e provisioning. In sviluppo, non ancora in produzione.",
    ai: "AI Connect · esempio Svelte",
    aiText: "Esempio Vite che connette AI Wallet, trasmette risposte in streaming ed esegue uno strumento MCP, con test di regressione. PR #1148 chiusa senza merge.",
    pr: "Vedi pull request",
  },
};

export function getExperience(language) {
  const selected = content[language] || content.en;
  return {
    ...selected,
    jobs: selected.rows.map(([role, period, description], index) => ({
      company: companies[index], role, period, description, stack: stacks[index],
    })),
  };
}
