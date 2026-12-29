(function () {
  "use strict";

  var THEME_KEY = "windiag_site_theme";
  var LANG_KEY = "windiag_site_lang";

  var TRANSLATIONS = {
    "pt-BR": {
      "meta.title": "WinDiag — Diagnóstico Windows e gestão de frota por evidência",
      "meta.title404": "404 — Página não encontrada · WinDiag",
      "nav.skip": "Ir para o conteúdo principal",
      "brand.aria": "WinDiag — início",
      "nav.aria": "Navegação principal",
      "nav.features": "Recursos",
      "nav.business": "Business",
      "nav.compare": "Comparativo",
      "nav.security": "Segurança",
      "nav.faq": "FAQ",
      "nav.download": "Baixar grátis",
      "hero.eyebrow": "Diagnóstico local & observabilidade operacional",
      "hero.title": "Diagnóstico Windows claro. Gestão de frota por evidência.",
      "hero.subtitle": "Do atendimento rápido em um único PC ao acompanhamento de dezenas de estações distribuídas. Sem telemetria invasiva, sem acesso remoto à tela e com trilha auditável.",
      "hero.ctaFree": "Baixar WinDiag Free",
      "hero.ctaBusiness": "Conhecer WinDiag Business",
      "hero.trustAria": "Características técnicas",
      "hero.trust1": "Windows 10/11",
      "hero.trust2": ".NET 8",
      "hero.trust3": "Offline no Free",
      "hero.trust4": "SHA-256 verificável",
      "hero.specAria": "Resumo operacional do produto",
      "hero.specHeader": "contrato-operacional.md",
      "hero.specBadge": "Somente leitura",
      "hero.spec1Label": "WinDiag Free",
      "hero.spec1Value": "100% local · zero conta ou servidor",
      "hero.spec2Label": "WinDiag Business",
      "hero.spec2Value": "Multi-unidade · HTTPS + DPAPI",
      "hero.spec3Label": "Controle remoto",
      "hero.spec3Value": "Não incluso por design",
      "hero.spec4Label": "Dados sensíveis",
      "hero.spec4Value": "Zero PII, prints ou dumps brutos",
      "hero.spec5Label": "Integridade",
      "hero.spec5Value": "SHA256SUMS.txt + trilha append-only",
      "preview.title": "Interface real, sem maquiagem",
      "preview.subtitle": "Capturas diretas do painel WinDiag Business em execução. Alterne entre o tema claro e escuro no topo para testar a adaptação da Visão Geral.",
      "preview.tablistAria": "Telas do WinDiag Business",
      "preview.tabOverview": "Visão Geral",
      "preview.tabIncidents": "Incidentes",
      "preview.noteSynced": "Sincronizado com o tema",
      "preview.noteLightOnly": "Captura em tema claro",
      "preview.captionOverview": "Cobertura por unidade, estações com leitura recente, coletas atrasadas, ações em aberto e alertas prioritários consolidados em um único painel.",
      "preview.captionIncidents": "Fila de incidentes com evidência técnica, próxima ação recomendada, contagem de recorrência, responsável e registro de intervenções.",
      "preview.altOverview": "Painel WinDiag Business — Visão Geral com cobertura por unidade, evolução de RAM disponível e alertas prioritários.",
      "preview.altIncidents": "Painel WinDiag Business — Incidentes com coleta atrasada, tela azul (BugCheck) e aumento de setores realocados em SSD.",
      "free.title": "WinDiag Free",
      "free.subtitle": "Utilitário desktop gratuito, rápido e 100% offline para técnicos de suporte, analistas e quem precisa entender o que está travando uma estação Windows — sem instalar agentes ou enviar dados para fora.",
      "free.card1Title": "Diagnóstico explicado",
      "free.card1Body": "Consolida CPU, RAM, saúde S.M.A.R.T. de SSD/HDD, erros críticos, drivers e atualizações pendentes com explicação clara do impacto e do próximo passo recomendado.",
      "free.card2Title": "Investigar lentidão (\"Travou agora\")",
      "free.card2Body": "Captura instantânea durante o engasgo para isolar processos, picos de disco, contenção de memória ou travamentos recorrentes sem adivinhação.",
      "free.card3Title": "Auditoria & limpeza reversível",
      "free.card3Body": "Inspeciona inicialização, serviços, tarefas agendadas e arquivos temporários com registro prévio e reversão segura antes de alterar o ambiente.",
      "free.card4Title": "Ferramentas 1-clique com preview",
      "free.card4Body": "Ações padronizadas de manutenção — como rede, spooler, cache e verificação de integridade — exibem exatamente o comando que será executado antes da confirmação.",
      "free.dlAria": "Downloads do WinDiag Free",
      "free.dlTitle": "Download direto e verificável",
      "free.dlSub": "Publicações oficiais no GitHub Releases para Windows 10/11 (x64).",
      "free.dlSetup": "Instalador padrão",
      "free.dlPortable": "Execução sem instalação",
      "free.dlSums": "Assinatura de integridade",
      "biz.title": "WinDiag Business",
      "biz.subtitle": "Para equipes de TI e empresas com múltiplas unidades que precisam antecipar falhas de hardware, acompanhar recorrência e comprovar melhorias — mantendo controle total sobre privacidade e governança.",
      "biz.callout": "Sem controle remoto invasivo — gestão por evidência e trilha auditável.",
      "biz.cta": "Solicitar piloto",
      "biz.ctaCompare": "Comparar com o Free",
      "biz.p1Title": "Painel multi-unidade",
      "biz.p1Body": "Cobertura percentual por filial, status de leitura recente, atrasos acima da janela útil e filtros por setor, prioridade e responsável.",
      "biz.p2Title": "Coletor DPAPI/HTTPS de privilégio mínimo",
      "biz.p2Body": "Execução agendada em segundo plano sem abrir portas nas estações. Envia apenas JSON estruturado sobre HTTPS com credencial protegida por DPAPI.",
      "biz.p3Title": "Motor de alertas & recorrência",
      "biz.p3Body": "Agrupa eventos repetidos — como tela azul (BugCheck), aumento de setores realocados em SSD ou coleta atrasada — com evidência técnica e próxima ação sugerida.",
      "biz.p4Title": "Validação de intervenções",
      "biz.p4Body": "Registre responsável, status e ação executada. O painel acompanha leituras posteriores para confirmar se o problema foi de fato resolvido.",
      "biz.p5Title": "Exportações executivas PDF/Excel",
      "biz.p5Body": "Relatórios gerenciais prontos para diretoria, auditoria ou decisão de troca de parque, com indicador, base (numerador/denominador) e período selecionado.",
      "biz.p6Title": "Implantação flexível (com ou sem Docker)",
      "biz.p6Body": "Suba no seu ambiente com o Kit-Servidor sem Docker ou via Docker Compose + PostgreSQL. Nas estações, escolha entre o Kit-Coletor de 2 cliques ou deploy remoto em lote na LAN (WinRM/GPO).",
      "cmp.title": "Free vs Business",
      "cmp.subtitle": "Duas edições complementares com a mesma base técnica de diagnóstico e escopos claramente separados.",
      "cmp.colCriteria": "Critério",
      "cmp.colFree": "WinDiag Free",
      "cmp.colBiz": "WinDiag Business",
      "cmp.r1Label": "Público",
      "cmp.r1Free": "Técnicos, suporte avulso e uso individual",
      "cmp.r1Biz": "Equipes de TI, PMEs e operações multi-unidade",
      "cmp.r2Label": "Telemetria",
      "cmp.r2Free": "Zero envio — 100% offline no equipamento",
      "cmp.r2Biz": "JSON allowlist enviado para o seu servidor",
      "cmp.r3Label": "Multi-unidade",
      "cmp.r3Free": "Não aplicável (1 estação por vez)",
      "cmp.r3Biz": "Incluído — matriz, filiais e setores",
      "cmp.r4Label": "Coletor agendado",
      "cmp.r4Free": "Execução manual sob demanda",
      "cmp.r4Biz": "Incluído — DPAPI/HTTPS de privilégio mínimo",
      "cmp.r5Label": "Alertas & recorrência",
      "cmp.r5Free": "Inspeção pontual na interface local",
      "cmp.r5Biz": "Automático — contagem, severidade e validação",
      "cmp.r6Label": "RBAC & auditoria",
      "cmp.r6Free": "Não aplicável (uso local)",
      "cmp.r6Biz": "RBAC por unidade + trilha append-only",
      "cmp.r7Label": "Relatórios PDF/Excel",
      "cmp.r7Free": "Resumo técnico local da estação",
      "cmp.r7Biz": "Executivo e consolidado (PDF/Excel)",
      "cmp.r8Label": "Licença & suporte",
      "cmp.r8Free": "Gratuito · releases públicos no GitHub",
      "cmp.r8Biz": "Sob consulta · implantação e suporte dedicado",
      "sec.title": "Segurança & Privacidade (LGPD)",
      "sec.subtitle": "Arquitetura desenhada para minimizar exposição de dados e atender requisitos reais de conformidade, sem depender de promessas vagas.",
      "sec.c1Tag": "Contrato",
      "sec.c1Title": "Allowlist estrita de telemetria",
      "sec.c1Body": "Apenas métricas técnicas previamente declaradas (hardware, S.M.A.R.T., contadores de estabilidade e códigos StopCode) trafegam do coletor para a API.",
      "sec.c2Tag": "Minimização",
      "sec.c2Title": "Zero PII, prints ou dumps brutos",
      "sec.c2Body": "O coletor não captura tela, não lê arquivos pessoais, não coleta histórico de navegação e não transmite despejos completos do Visualizador de Eventos.",
      "sec.c3Tag": "Credenciais",
      "sec.c3Title": "Proteção local com DPAPI",
      "sec.c3Body": "Tokens do coletor ficam cifrados via Windows Data Protection API (DPAPI) em disco, com transporte exclusivamente sobre HTTPS.",
      "sec.c4Tag": "Acesso",
      "sec.c4Title": "RBAC validado no servidor",
      "sec.c4Body": "Permissões por unidade e perfil (leitura, operação, administração) são aplicadas no backend em todas as consultas e exportações.",
      "sec.c5Tag": "Governança",
      "sec.c5Title": "Trilha de auditoria append-only",
      "sec.c5Body": "Alterações de status, atribuições de responsável, registros de intervenção e eventos administrativos ficam gravados em log somente-acréscimo para conferência histórica.",
      "faq.title": "Perguntas frequentes",
      "faq.subtitle": "Respostas diretas para decisões técnicas e de aquisição.",
      "faq.q1": "O WinDiag Free funciona 100% offline?",
      "faq.a1": "Sim. O WinDiag Free não exige conta, licença online nem conexão com servidor externo. Você pode usá-lo inclusive pela versão portátil em máquinas isoladas da rede e validar a integridade pelo arquivo SHA256SUMS.txt.",
      "faq.q2": "Qual é a diferença prática entre o Free e o Business?",
      "faq.a2": "O Free resolve o atendimento pontual diretamente na estação (diagnóstico, investigação de travamento e limpeza reversível). O Business adiciona coleta agendada de baixa exposição, painel central multi-unidade, detecção de recorrência, controle de intervenções e relatórios gerenciais PDF/Excel.",
      "faq.q3": "O Business possui controle remoto invasivo?",
      "faq.a3": "Não. Por decisão de arquitetura e privacidade, o painel opera em modo somente leitura remota: não controla mouse/teclado, não exibe a tela do usuário e não executa comandos arbitrários nas estações. Ele entrega evidência técnica confiável para a equipe agir localmente ou pelo fluxo aprovado.",
      "faq.q4": "Como o WinDiag trata privacidade e LGPD?",
      "faq.a4": "Aplicando minimização de dados desde a origem: o contrato de envio usa allowlist estrita de indicadores técnicos da máquina, sem PII, conteúdo de documentos, capturas de tela ou dumps brutos de eventos. Tokens ficam protegidos por DPAPI e o acesso no painel respeita RBAC por unidade e trilha append-only.",
      "faq.q5": "Como é feito o deploy do WinDiag Business?",
      "faq.a5": "O WinDiag Business é implantado em infraestrutura própria (self-hosted), com Kit-Servidor Windows sem Docker ou via Docker Compose + PostgreSQL. Nas estações, o coletor pode ser instalado pelo Kit-Coletor de 2 cliques ou em lote na LAN (WinRM/GPO). Para acesso externo seguro sem abrir portas na borda, o fluxo suporta Cloudflare Tunnel e domínio próprio.",
      "contact.title": "Pronto para avaliar o WinDiag no seu ambiente?",
      "contact.subtitle": "Comece hoje com o WinDiag Free ou abra uma solicitação de piloto e demonstração técnica do WinDiag Business para a sua operação.",
      "contact.ctaIssue": "Solicitar piloto / demo",
      "contact.copyEmail": "Copiar e-mail",
      "contact.copied": "✓ Copiado",
      "footer.copy": "© 2026 WinDiag",
      "footer.security": "Segurança & LGPD",
      "notfound.title": "Página não encontrada",
      "notfound.body": "O endereço solicitado não existe ou foi movido. Volte para a página inicial do WinDiag.",
      "notfound.cta": "Voltar ao início"
    },
    en: {
      "meta.title": "WinDiag — Windows diagnostics and evidence-based fleet oversight",
      "meta.title404": "404 — Page not found · WinDiag",
      "nav.skip": "Skip to main content",
      "brand.aria": "WinDiag — home",
      "nav.aria": "Primary navigation",
      "nav.features": "Features",
      "nav.business": "Business",
      "nav.compare": "Compare",
      "nav.security": "Security",
      "nav.faq": "FAQ",
      "nav.download": "Download free",
      "hero.eyebrow": "Local diagnostics & operational observability",
      "hero.title": "Clear Windows diagnostics. Evidence-based fleet oversight.",
      "hero.subtitle": "From rapid troubleshooting on a single PC to tracking dozens of distributed workstations. No invasive telemetry, no remote screen control, and a full audit trail.",
      "hero.ctaFree": "Download WinDiag Free",
      "hero.ctaBusiness": "Explore WinDiag Business",
      "hero.trustAria": "Technical specifications",
      "hero.trust1": "Windows 10/11",
      "hero.trust2": ".NET 8",
      "hero.trust3": "Offline Free edition",
      "hero.trust4": "Verifiable SHA-256",
      "hero.specAria": "Product operational contract",
      "hero.specHeader": "operational-contract.md",
      "hero.specBadge": "Read-only",
      "hero.spec1Label": "WinDiag Free",
      "hero.spec1Value": "100% local · zero account or server",
      "hero.spec2Label": "WinDiag Business",
      "hero.spec2Value": "Multi-site · HTTPS + DPAPI",
      "hero.spec3Label": "Remote control",
      "hero.spec3Value": "Excluded by design",
      "hero.spec4Label": "Sensitive data",
      "hero.spec4Value": "Zero PII, screenshots, or raw dumps",
      "hero.spec5Label": "Integrity",
      "hero.spec5Value": "SHA256SUMS.txt + append-only log",
      "preview.title": "Real interface, zero mockups",
      "preview.subtitle": "Direct captures of the running WinDiag Business console. Switch between light and dark theme in the header to test the Overview adaptation.",
      "preview.tablistAria": "WinDiag Business views",
      "preview.tabOverview": "Overview",
      "preview.tabIncidents": "Incidents",
      "preview.noteSynced": "Synced with site theme",
      "preview.noteLightOnly": "Light theme capture",
      "preview.captionOverview": "Per-site coverage, recently reported workstations, overdue check-ins, open actions, and priority alerts consolidated in a single dashboard.",
      "preview.captionIncidents": "Incident queue with technical evidence, recommended next action, recurrence count, owner assignment, and intervention logging.",
      "preview.altOverview": "WinDiag Business dashboard — Overview showing per-site coverage, available RAM trend, and priority alerts.",
      "preview.altIncidents": "WinDiag Business dashboard — Incidents showing overdue check-in, blue screen (BugCheck), and SSD reallocated sector growth.",
      "free.title": "WinDiag Free",
      "free.subtitle": "A fast, free, 100% offline desktop utility for support technicians, analysts, and anyone who needs to see what is slowing down a Windows workstation — with no agents or outbound data.",
      "free.card1Title": "Explained diagnostics",
      "free.card1Body": "Consolidates CPU, RAM, SSD/HDD S.M.A.R.T. health, critical errors, drivers, and pending updates with plain-language impact and recommended next steps.",
      "free.card2Title": "Slowdown investigation (\"Freeze snapshot\")",
      "free.card2Body": "Instant capture during a stall to isolate runaway processes, disk spikes, memory contention, or recurring freezes without guesswork.",
      "free.card3Title": "Audit & reversible cleanup",
      "free.card3Body": "Inspects startup items, services, scheduled tasks, and temporary files with prior logging and safe rollback before modifying the system.",
      "free.card4Title": "1-click tools with command preview",
      "free.card4Body": "Standardized maintenance actions — network, print spooler, cache, and integrity checks — display the exact command before confirmation.",
      "free.dlAria": "WinDiag Free downloads",
      "free.dlTitle": "Direct, verifiable downloads",
      "free.dlSub": "Official GitHub Releases builds for Windows 10/11 (x64).",
      "free.dlSetup": "Standard installer",
      "free.dlPortable": "No-install portable build",
      "free.dlSums": "Integrity checksums",
      "biz.title": "WinDiag Business",
      "biz.subtitle": "Built for IT teams and multi-site organizations that need to catch hardware degradation early, track recurrence, and verify fixes — while retaining strict control over privacy and governance.",
      "biz.callout": "No invasive remote control — management by evidence and an auditable trail.",
      "biz.cta": "Request a pilot",
      "biz.ctaCompare": "Compare with Free",
      "biz.p1Title": "Multi-site dashboard",
      "biz.p1Body": "Percentage coverage per branch, recent check-in health, overdue alerts beyond business windows, and filters by department, priority, and owner.",
      "biz.p2Title": "Least-privilege DPAPI/HTTPS collector",
      "biz.p2Body": "Scheduled background execution without opening inbound ports on endpoints. Sends structured allowlisted JSON over HTTPS with DPAPI-protected credentials.",
      "biz.p3Title": "Alert & recurrence engine",
      "biz.p3Body": "Groups recurring issues — such as blue screens (BugCheck), rising SSD reallocated sectors, or overdue check-ins — with evidence and suggested next action.",
      "biz.p4Title": "Intervention validation",
      "biz.p4Body": "Log owner, status, and remediation action. The console tracks subsequent check-ins to confirm whether the issue was actually resolved.",
      "biz.p5Title": "Executive PDF/Excel exports",
      "biz.p5Body": "Management-ready reports for leadership, audits, and hardware refresh planning, complete with numerator/denominator baselines and date ranges.",
      "biz.p6Title": "Flexible deployment (with or without Docker)",
      "biz.p6Body": "Run on your infrastructure with the no-Docker Server Kit or Docker Compose + PostgreSQL. On endpoints, choose the 2-click Collector Kit or batch LAN deployment (WinRM/GPO).",
      "cmp.title": "Free vs Business",
      "cmp.subtitle": "Two complementary editions built on the same diagnostic foundation with clearly separated operational scopes.",
      "cmp.colCriteria": "Criteria",
      "cmp.colFree": "WinDiag Free",
      "cmp.colBiz": "WinDiag Business",
      "cmp.r1Label": "Audience",
      "cmp.r1Free": "Technicians, ad-hoc support, individual use",
      "cmp.r1Biz": "IT teams, SMBs, multi-site operations",
      "cmp.r2Label": "Telemetry",
      "cmp.r2Free": "Zero outbound — 100% offline on device",
      "cmp.r2Biz": "Allowlisted JSON sent to your server",
      "cmp.r3Label": "Multi-site",
      "cmp.r3Free": "Not applicable (1 endpoint at a time)",
      "cmp.r3Biz": "Included — HQ, branches, and departments",
      "cmp.r4Label": "Scheduled collector",
      "cmp.r4Free": "Manual on-demand execution",
      "cmp.r4Biz": "Included — least-privilege DPAPI/HTTPS",
      "cmp.r5Label": "Alerts & recurrence",
      "cmp.r5Free": "Point-in-time check in local UI",
      "cmp.r5Biz": "Automated — count, severity, validation",
      "cmp.r6Label": "RBAC & audit",
      "cmp.r6Free": "Not applicable (local use)",
      "cmp.r6Biz": "Per-site RBAC + append-only audit log",
      "cmp.r7Label": "PDF/Excel reports",
      "cmp.r7Free": "Local technical summary per endpoint",
      "cmp.r7Biz": "Executive and consolidated (PDF/Excel)",
      "cmp.r8Label": "License & support",
      "cmp.r8Free": "Free · public GitHub releases",
      "cmp.r8Biz": "Contact us · rollout and dedicated support",
      "sec.title": "Security & Privacy (LGPD)",
      "sec.subtitle": "Engineered to minimize data exposure and support real compliance reviews without relying on vague claims.",
      "sec.c1Tag": "Contract",
      "sec.c1Title": "Strict telemetry allowlist",
      "sec.c1Body": "Only pre-declared technical metrics (hardware, S.M.A.R.T., stability counters, and StopCode values) move from the collector to the API.",
      "sec.c2Tag": "Minimization",
      "sec.c2Title": "Zero PII, screenshots, or raw dumps",
      "sec.c2Body": "The collector never captures screens, reads personal files, logs browsing history, or transmits raw Event Viewer dumps.",
      "sec.c3Tag": "Credentials",
      "sec.c3Title": "Local protection via DPAPI",
      "sec.c3Body": "Collector tokens are encrypted at rest with the Windows Data Protection API (DPAPI) and transmitted exclusively over HTTPS.",
      "sec.c4Tag": "Access",
      "sec.c4Title": "Server-side unit RBAC",
      "sec.c4Body": "Per-site and role-based permissions (read, operator, admin) are enforced on the backend for every query and export.",
      "sec.c5Tag": "Governance",
      "sec.c5Title": "Append-only audit trail",
      "sec.c5Body": "Status updates, owner assignments, logged interventions, and administrative actions are written to an append-only log for historical review.",
      "faq.title": "Frequently asked questions",
      "faq.subtitle": "Straight answers for technical evaluation and purchasing.",
      "faq.q1": "Does WinDiag Free work 100% offline?",
      "faq.a1": "Yes. WinDiag Free requires no account, online license, or external server connection. You can run the portable build on air-gapped machines and verify integrity against SHA256SUMS.txt.",
      "faq.q2": "What is the practical difference between Free and Business?",
      "faq.a2": "Free handles point-in-time troubleshooting directly on the workstation (diagnostics, freeze snapshots, and reversible cleanup). Business adds low-exposure scheduled collection, a central multi-site console, recurrence detection, intervention tracking, and executive PDF/Excel reports.",
      "faq.q3": "Does Business include invasive remote control?",
      "faq.a3": "No. By design for security and privacy, the console is strictly read-only remotely: it does not control mouse/keyboard, view user screens, or run arbitrary commands on endpoints. It provides reliable evidence so your team acts locally or through your approved workflow.",
      "faq.q4": "How does WinDiag approach privacy and LGPD?",
      "faq.a4": "Through data minimization at the source: the payload contract enforces a strict allowlist of machine-health metrics, excluding PII, document contents, screenshots, and raw event dumps. Tokens use DPAPI encryption, and console access enforces per-site RBAC with an append-only audit trail.",
      "faq.q5": "How is WinDiag Business deployed?",
      "faq.a5": "WinDiag Business is self-hosted on your own infrastructure using either the no-Docker Windows Server Kit or Docker Compose + PostgreSQL. On endpoints, roll out the collector via the 2-click Collector Kit or batch LAN deployment (WinRM/GPO). For secure external access without opening inbound firewall ports, it supports Cloudflare Tunnel and custom domains.",
      "contact.title": "Ready to evaluate WinDiag in your environment?",
      "contact.subtitle": "Start today with WinDiag Free, or open a request for a technical pilot and walkthrough of WinDiag Business for your fleet.",
      "contact.ctaIssue": "Request pilot / demo",
      "contact.copyEmail": "Copy email",
      "contact.copied": "✓ Copied",
      "footer.copy": "© 2026 WinDiag",
      "footer.security": "Security & LGPD",
      "notfound.title": "Page not found",
      "notfound.body": "The requested address does not exist or has moved. Return to the WinDiag home page.",
      "notfound.cta": "Back to home"
    }
  };

  var state = {
    theme: "light",
    lang: "pt-BR",
    tab: "overview"
  };

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      /* Storage may be restricted in private browsing contexts */
    }
  }

  function t(key) {
    var dict = TRANSLATIONS[state.lang] || TRANSLATIONS["pt-BR"];
    return dict[key] || TRANSLATIONS["pt-BR"][key] || "";
  }

  var PREVIEW_ASSETS = {
    overviewLight: "assets/business-overview-light.webp",
    overviewDark: "assets/business-overview-dark.webp",
    incidentsLight: "assets/business-incidents-light.webp"
  };

  var preloadedAssets = {};

  function preloadAsset(src) {
    if (!src || preloadedAssets[src]) {
      return;
    }
    preloadedAssets[src] = true;
    var loader = new Image();
    loader.decoding = "async";
    loader.src = src;
  }

  function swapPreviewSrc(img, nextSrc) {
    if (!img || img.getAttribute("src") === nextSrc) {
      return;
    }
    img.classList.add("is-switching");
    window.setTimeout(function () {
      img.src = nextSrc;
      var done = function () {
        img.classList.remove("is-switching");
      };
      if (img.complete) {
        done();
      } else {
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      }
    }, 90);
  }

  function updateShowcase() {
    var img = document.getElementById("preview-image");
    var url = document.getElementById("preview-url");
    var note = document.getElementById("preview-theme-note");
    var caption = document.getElementById("preview-caption");
    var panel = document.getElementById("panel-showcase");
    if (!img) {
      return;
    }

    if (state.tab === "overview") {
      var nextOverview = state.theme === "dark"
        ? PREVIEW_ASSETS.overviewDark
        : PREVIEW_ASSETS.overviewLight;
      swapPreviewSrc(img, nextOverview);
      img.alt = t("preview.altOverview");
      if (url) {
        url.textContent = state.lang === "en"
          ? "windiag-business.local / overview"
          : "windiag-business.local / visao-geral";
      }
      if (note) {
        note.textContent = t("preview.noteSynced");
      }
      if (caption) {
        caption.textContent = t("preview.captionOverview");
      }
      if (panel) {
        panel.setAttribute("aria-labelledby", "tab-overview");
      }
    } else {
      swapPreviewSrc(img, PREVIEW_ASSETS.incidentsLight);
      img.alt = t("preview.altIncidents");
      if (url) {
        url.textContent = state.lang === "en"
          ? "windiag-business.local / incidents"
          : "windiag-business.local / incidentes";
      }
      if (note) {
        note.textContent = t("preview.noteLightOnly");
      }
      if (caption) {
        caption.textContent = t("preview.captionIncidents");
      }
      if (panel) {
        panel.setAttribute("aria-labelledby", "tab-incidents");
      }
    }
  }

  function applyTheme(nextTheme) {
    state.theme = nextTheme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    safeSet(THEME_KEY, state.theme);

    var metaTheme = document.querySelector("meta[name='theme-color']");
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "dark" ? "#0c0c0e" : "#fafafa");
    }

    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      var isDark = state.theme === "dark";
      toggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      if (state.lang === "en") {
        toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      } else {
        toggle.setAttribute("aria-label", isDark ? "Alternar para tema claro" : "Alternar para tema escuro");
      }
    }

    updateShowcase();
  }

  function applyLang(nextLang) {
    state.lang = nextLang === "en" ? "en" : "pt-BR";
    document.documentElement.lang = state.lang;
    safeSet(LANG_KEY, state.lang);

    var isNotFound = document.body && document.body.getAttribute("data-page") === "404";
    document.title = t(isNotFound ? "meta.title404" : "meta.title");

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var val = t(key);
      if (val) {
        nodes[i].textContent = val;
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var j = 0; j < ariaNodes.length; j++) {
      var aKey = ariaNodes[j].getAttribute("data-i18n-aria-label");
      var aVal = t(aKey);
      if (aVal) {
        ariaNodes[j].setAttribute("aria-label", aVal);
      }
    }

    var langBtn = document.getElementById("lang-toggle");
    var langLabel = document.getElementById("lang-label");
    if (langLabel) {
      langLabel.textContent = state.lang === "pt-BR" ? "EN" : "PT";
    }
    if (langBtn) {
      langBtn.setAttribute(
        "aria-label",
        state.lang === "pt-BR" ? "Switch language to English" : "Alternar idioma para português"
      );
    }

    var menuBtn = document.getElementById("menu-toggle");
    if (menuBtn) {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      if (state.lang === "en") {
        menuBtn.setAttribute("aria-label", expanded ? "Close navigation menu" : "Open navigation menu");
      } else {
        menuBtn.setAttribute("aria-label", expanded ? "Fechar menu de navegação" : "Abrir menu de navegação");
      }
    }

    var copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.classList.remove("is-copied");
    }

    applyTheme(state.theme);
  }

  function setTab(nextTab) {
    state.tab = nextTab === "incidents" ? "incidents" : "overview";
    var tabs = document.querySelectorAll("[data-tab]");
    for (var i = 0; i < tabs.length; i++) {
      var isActive = tabs[i].getAttribute("data-tab") === state.tab;
      tabs[i].classList.toggle("is-active", isActive);
      tabs[i].setAttribute("aria-selected", isActive ? "true" : "false");
    }
    updateShowcase();
  }

  function init() {
    var savedTheme = safeGet(THEME_KEY);
    var savedLang = safeGet(LANG_KEY);

    state.theme = savedTheme === "dark" ? "dark" : "light";
    state.lang = savedLang === "en" ? "en" : "pt-BR";

    applyLang(state.lang);

    var themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      var preloadAltTheme = function () {
        preloadAsset(state.theme === "dark" ? PREVIEW_ASSETS.overviewLight : PREVIEW_ASSETS.overviewDark);
      };
      themeToggle.addEventListener("pointerenter", preloadAltTheme);
      themeToggle.addEventListener("focus", preloadAltTheme);
      themeToggle.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    var langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      langToggle.addEventListener("click", function () {
        applyLang(state.lang === "pt-BR" ? "en" : "pt-BR");
      });
    }

    var tabButtons = document.querySelectorAll("[data-tab]");
    for (var i = 0; i < tabButtons.length; i++) {
      tabButtons[i].addEventListener("pointerenter", function (ev) {
        var target = ev.currentTarget.getAttribute("data-tab");
        if (target === "incidents") {
          preloadAsset(PREVIEW_ASSETS.incidentsLight);
        } else {
          preloadAsset(state.theme === "dark" ? PREVIEW_ASSETS.overviewDark : PREVIEW_ASSETS.overviewLight);
        }
      });
      tabButtons[i].addEventListener("focus", function (ev) {
        var target = ev.currentTarget.getAttribute("data-tab");
        if (target === "incidents") {
          preloadAsset(PREVIEW_ASSETS.incidentsLight);
        } else {
          preloadAsset(state.theme === "dark" ? PREVIEW_ASSETS.overviewDark : PREVIEW_ASSETS.overviewLight);
        }
      });
      tabButtons[i].addEventListener("click", function (ev) {
        var target = ev.currentTarget.getAttribute("data-tab");
        setTab(target);
      });
      tabButtons[i].addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
          ev.preventDefault();
          var next = state.tab === "overview" ? "incidents" : "overview";
          setTab(next);
          var nextBtn = document.getElementById("tab-" + next);
          if (nextBtn) {
            nextBtn.focus();
          }
        }
      });
    }

    var copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
      var copyTimer = null;
      copyEmailBtn.addEventListener("click", function () {
        var email = copyEmailBtn.getAttribute("data-email") || "dougllasdca@gmail.com";
        var showCopied = function () {
          if (copyTimer) {
            window.clearTimeout(copyTimer);
          }
          copyEmailBtn.classList.add("is-copied");
          copyEmailBtn.textContent = t("contact.copied");
          copyTimer = window.setTimeout(function () {
            copyEmailBtn.classList.remove("is-copied");
            copyEmailBtn.textContent = t("contact.copyEmail");
            copyTimer = null;
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(showCopied).catch(function () {
            fallbackCopyEmail(email, showCopied);
          });
        } else {
          fallbackCopyEmail(email, showCopied);
        }
      });
    }

    var menuToggle = document.getElementById("menu-toggle");
    var nav = document.getElementById("primary-nav");
    if (menuToggle && nav) {
      var closeMenu = function () {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
          "aria-label",
          state.lang === "en" ? "Open navigation menu" : "Abrir menu de navegação"
        );
      };

      menuToggle.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        if (state.lang === "en") {
          menuBtnLabel(menuToggle, isOpen, "Close navigation menu", "Open navigation menu");
        } else {
          menuBtnLabel(menuToggle, isOpen, "Fechar menu de navegação", "Abrir menu de navegação");
        }
      });

      var navLinks = nav.querySelectorAll("a");
      for (var k = 0; k < navLinks.length; k++) {
        navLinks[k].addEventListener("click", closeMenu);
      }

      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && nav.classList.contains("is-open")) {
          closeMenu();
          menuToggle.focus();
        }
      });
    }
  }

  function fallbackCopyEmail(text, onSuccess) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.className = "sr-copy-buffer";
    document.body.appendChild(ta);
    ta.select();
    try {
      if (document.execCommand("copy") && typeof onSuccess === "function") {
        onSuccess();
      }
    } catch (_) {
      /* Ignore clipboard denial in restricted environments */
    }
    ta.remove();
  }

  function menuBtnLabel(btn, isOpen, openText, closedText) {
    btn.setAttribute("aria-label", isOpen ? openText : closedText);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
