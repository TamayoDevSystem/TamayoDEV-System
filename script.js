(function () {
  const WHATSAPP_NUMBER = "573218747258";

  const translations = {
    es: {
      splashText: `INICIALIZANDO SISTEMA...`,
      splashSkip: `Entrar ahora`,
      navHome: `Inicio`,
      navServices: `Servicios`,
      navProjects: `Proyectos`,
      navCommunity: `Comunidad`,
      login: `Acceso Discord`,
      eyebrow: `ESTUDIO DE DESARROLLO DIGITAL`,
      heroLine1: `CREAMOS`,
      heroLine2: `EXPERIENCIAS`,
      heroLine3: `DIGITALES.`,
      heroDesc: `Diseñamos comunidades, desarrollamos bots y construimos experiencias web modernas para proyectos que quieren destacar.`,
      explore: `Explorar servicios`,
      quoteWhatsapp: `Cotizar por WhatsApp`,
      join: `Conocer comunidad`,
      built: `Hecho para creadores`,
      builtSub: `Ideas que se convierten en proyectos.`,
      cardWebSub: `Modern interfaces`,
      cardDiscordSub: `Bots · Servers · Dashboards`,
      scrollCue: `SCROLL TO EXPLORE`,
      servicesTitle: `SOLUCIONES <span class="gradient-text">DIGITALES.</span>`,
      servicesDesc: `Herramientas y experiencias creadas para impulsar tu comunidad o negocio.`,
      service1: `SERVIDORES DISCORD`,
      service1Desc: `Estructura profesional, roles, canales, permisos, seguridad y configuración completa para tu comunidad.`,
      service2: `BOTS A MEDIDA`,
      service2Desc: `Bots personalizados, automatizaciones, comandos, sistemas de moderación e integraciones.`,
      service3: `DESARROLLO WEB`,
      service3Desc: `Páginas modernas, paneles de control y sitios adaptables a móviles, tablets y ordenadores.`,
      service4: `SISTEMAS Y DASHBOARDS`,
      service4Desc: `Paneles intuitivos para administrar proyectos, conectar servicios y organizar procesos.`,
      more: `Consultar servicio`,
      projectsTitle: `DISEÑADO PARA <span class="gradient-text">DESTACAR.</span>`,
      projectsDesc: `Cada proyecto tiene su propia identidad. Estas son algunas de las soluciones que podemos construir.`,
      project1: `Comunidades digitales`,
      project2: `Experiencias web`,
      project3: `Bots y automatizaciones`,
      processTitle: `DE LA IDEA AL <span class="gradient-text">RESULTADO.</span>`,
      processDesc: `Un proceso claro para convertir lo que imaginas en una solución funcional.`,
      step1: `HABLAMOS`,
      step1Desc: `Conocemos tu idea y lo que necesitas.`,
      step2: `DISEÑAMOS`,
      step2Desc: `Definimos estructura, estilo y funciones.`,
      step3: `DESARROLLAMOS`,
      step3Desc: `Construimos y probamos tu proyecto.`,
      step4: `ENTREGAMOS`,
      step4Desc: `Te entregamos una solución lista para usar.`,
      communityTitle: `TU PRÓXIMO PROYECTO<br><span class="gradient-text">COMIENZA AQUÍ.</span>`,
      communityDesc: `Únete a nuestra comunidad para solicitar servicios, recibir soporte y conocer las novedades de TamayoDev System.`,
      joinDiscord: `Unirme a Discord`,
      contactTitle: `¿TIENES UNA IDEA?`,
      contactDesc: `Cuéntanos qué quieres crear y trabajemos en ello — por WhatsApp directo o en nuestra comunidad de Discord.`,
      startProjectWhatsapp: `Cotizar por WhatsApp`,
      startProject: `Ir a Discord`,
      footer: `© 2026 TamayoDev System. Todos los derechos reservados.`,
      modalEyebrow: `COTIZACIÓN RÁPIDA`,
      modalTitle: `INICIA TU <span class="gradient-text">PROYECTO.</span>`,
      modalSubtitle: `Elige el servicio y envíanos tu idea directo por WhatsApp sin necesidad de tener Discord.`,
      fieldService: `Servicio que necesitas`,
      optWeb: `Desarrollo Web (Negocios / Portafolios / Landings)`,
      optDiscord: `Servidores Discord (Setup / Roleplay / Comunidad)`,
      optBot: `Bots a Medida (Discord.js / Automatización)`,
      optDashboard: `Sistemas y Dashboards`,
      optOther: `Otro proyecto digital`,
      fieldName: `Tu nombre o negocio`,
      phName: `Ej. Carlos / Tienda El Sol`,
      fieldDetails: `Cuéntanos brevemente tu idea`,
      phDetails: `Ej. Necesito una página web para mostrar mis productos y recibir pedidos...`,
      btnSendWhatsapp: `Enviar por WhatsApp`,
      btnGoDiscord: `Prefiero Discord`
    },
    en: {
      splashText: `INITIALIZING SYSTEM...`,
      splashSkip: `Enter now`,
      navHome: `Home`,
      navServices: `Services`,
      navProjects: `Projects`,
      navCommunity: `Community`,
      login: `Discord Login`,
      eyebrow: `DIGITAL DEVELOPMENT STUDIO`,
      heroLine1: `WE CREATE`,
      heroLine2: `DIGITAL`,
      heroLine3: `EXPERIENCES.`,
      heroDesc: `We design communities, build custom bots, and craft modern web experiences for projects that want to stand out.`,
      explore: `Explore services`,
      quoteWhatsapp: `Quote on WhatsApp`,
      join: `Join community`,
      built: `Built for creators`,
      builtSub: `Ideas that turn into real projects.`,
      cardWebSub: `Modern interfaces`,
      cardDiscordSub: `Bots · Servers · Dashboards`,
      scrollCue: `SCROLL TO EXPLORE`,
      servicesTitle: `DIGITAL <span class="gradient-text">SOLUTIONS.</span>`,
      servicesDesc: `Tools and experiences built to grow your community or business.`,
      service1: `DISCORD SERVERS`,
      service1Desc: `Professional layout, roles, channels, permissions, security, and full setup for your community.`,
      service2: `CUSTOM BOTS`,
      service2Desc: `Tailored bots, automations, commands, moderation systems, and integrations.`,
      service3: `WEB DEVELOPMENT`,
      service3Desc: `Modern websites, control panels, and responsive layouts for mobile, tablet, and desktop.`,
      service4: `SYSTEMS & DASHBOARDS`,
      service4Desc: `Intuitive panels to manage projects, connect services, and organize workflows.`,
      more: `Request service`,
      projectsTitle: `DESIGNED TO <span class="gradient-text">STAND OUT.</span>`,
      projectsDesc: `Every project has its own identity. Here are some solutions we can build.`,
      project1: `Digital communities`,
      project2: `Web experiences`,
      project3: `Bots & automations`,
      processTitle: `FROM IDEA TO <span class="gradient-text">RESULT.</span>`,
      processDesc: `A clear workflow to turn your idea into a working solution.`,
      step1: `DISCOVER`,
      step1Desc: `We learn about your idea and goals.`,
      step2: `DESIGN`,
      step2Desc: `We define structure, style, and features.`,
      step3: `BUILD`,
      step3Desc: `We develop and test your project.`,
      step4: `DELIVER`,
      step4Desc: `We hand over a ready-to-use solution.`,
      communityTitle: `YOUR NEXT PROJECT<br><span class="gradient-text">STARTS HERE.</span>`,
      communityDesc: `Join our community to request services, get support, and stay up to date with TamayoDev System.`,
      joinDiscord: `Join Discord`,
      contactTitle: `GOT AN IDEA?`,
      contactDesc: `Tell us what you want to build and let's make it happen — directly on WhatsApp or in our Discord community.`,
      startProjectWhatsapp: `Quote on WhatsApp`,
      startProject: `Go to Discord`,
      footer: `© 2026 TamayoDev System. All rights reserved.`,
      modalEyebrow: `QUICK QUOTE`,
      modalTitle: `START YOUR <span class="gradient-text">PROJECT.</span>`,
      modalSubtitle: `Pick a service and send your idea straight to WhatsApp with no Discord account required.`,
      fieldService: `Service needed`,
      optWeb: `Web Development (Business / Portfolios / Landings)`,
      optDiscord: `Discord Servers (Setup / Roleplay / Community)`,
      optBot: `Custom Bots (Discord.js / Automation)`,
      optDashboard: `Systems & Dashboards`,
      optOther: `Other digital project`,
      fieldName: `Your name or business`,
      phName: `E.g. Alex / Sunrise Store`,
      fieldDetails: `Briefly describe your idea`,
      phDetails: `E.g. I need a website to showcase my products and receive orders...`,
      btnSendWhatsapp: `Send on WhatsApp`,
      btnGoDiscord: `Prefer Discord`
    },
    pt: {
      splashText: `INICIALIZANDO SISTEMA...`,
      splashSkip: `Entrar agora`,
      navHome: `Início`,
      navServices: `Serviços`,
      navProjects: `Projetos`,
      navCommunity: `Comunidade`,
      login: `Acesso Discord`,
      eyebrow: `ESTÚDIO DE DESENVOLVIMENTO DIGITAL`,
      heroLine1: `CRIAMOS`,
      heroLine2: `EXPERIÊNCIAS`,
      heroLine3: `DIGITAIS.`,
      heroDesc: `Projetamos comunidades, desenvolvemos bots e criamos experiências web modernas para projetos que querem se destacar.`,
      explore: `Explorar serviços`,
      quoteWhatsapp: `Orçar no WhatsApp`,
      join: `Conhecer comunidade`,
      built: `Feito para criadores`,
      builtSub: `Ideias que viram projetos reais.`,
      cardWebSub: `Interfaces modernas`,
      cardDiscordSub: `Bots · Servidores · Dashboards`,
      scrollCue: `ROLE PARA EXPLORAR`,
      servicesTitle: `SOLUÇÕES <span class="gradient-text">DIGITAIS.</span>`,
      servicesDesc: `Ferramentas e experiências criadas para impulsionar sua comunidade ou negócio.`,
      service1: `SERVIDORES DISCORD`,
      service1Desc: `Estrutura profissional, cargos, canais, permissões, segurança e configuração completa para sua comunidade.`,
      service2: `BOTS SOB MEDIDA`,
      service2Desc: `Bots personalizados, automações, comandos, sistemas de moderação e integrações.`,
      service3: `DESENVOLVIMENTO WEB`,
      service3Desc: `Sites modernos, painéis de controle e layouts responsivos para celular, tablet e computador.`,
      service4: `SISTEMAS E DASHBOARDS`,
      service4Desc: `Painéis intuitivos para gerenciar projetos, conectar serviços e organizar processos.`,
      more: `Consultar serviço`,
      projectsTitle: `PROJETADO PARA <span class="gradient-text">DESTACAR.</span>`,
      projectsDesc: `Cada projeto tem sua identidade. Veja algumas soluções que podemos construir.`,
      project1: `Comunidades digitais`,
      project2: `Experiências web`,
      project3: `Bots e automações`,
      processTitle: `DA IDEIA AO <span class="gradient-text">RESULTADO.</span>`,
      processDesc: `Um processo claro para transformar sua ideia em uma solução funcional.`,
      step1: `CONVERSAMOS`,
      step1Desc: `Entendemos sua ideia e o que você precisa.`,
      step2: `PROJETAMOS`,
      step2Desc: `Definimos estrutura, visual e recursos.`,
      step3: `DESENVOLVEMOS`,
      step3Desc: `Construímos e testamos seu projeto.`,
      step4: `ENTREGAMOS`,
      step4Desc: `Entregamos uma solução pronta para uso.`,
      communityTitle: `SEU PRÓXIMO PROJETO<br><span class="gradient-text">COMEÇA AQUI.</span>`,
      communityDesc: `Entre na nossa comunidade para solicitar serviços, receber suporte e acompanhar as novidades do TamayoDev System.`,
      joinDiscord: `Entrar no Discord`,
      contactTitle: `TEM UMA IDEIA?`,
      contactDesc: `Conte o que você quer criar e vamos trabalhar nisso — direto no WhatsApp ou na nossa comunidade do Discord.`,
      startProjectWhatsapp: `Orçar no WhatsApp`,
      startProject: `Ir para o Discord`,
      footer: `© 2026 TamayoDev System. Todos os direitos reservados.`,
      modalEyebrow: `ORÇAMENTO RÁPIDO`,
      modalTitle: `INICIE SEU <span class="gradient-text">PROJETO.</span>`,
      modalSubtitle: `Escolha o serviço e envie sua ideia direto pelo WhatsApp sem precisar ter Discord.`,
      fieldService: `Serviço que você precisa`,
      optWeb: `Desenvolvimento Web (Negócios / Portfólios / Landings)`,
      optDiscord: `Servidores Discord (Setup / Roleplay / Comunidade)`,
      optBot: `Bots Sob Medida (Discord.js / Automação)`,
      optDashboard: `Sistemas e Dashboards`,
      optOther: `Outro projeto digital`,
      fieldName: `Seu nome ou negócio`,
      phName: `Ex. Lucas / Loja Sol`,
      fieldDetails: `Conte brevemente sua ideia`,
      phDetails: `Ex. Preciso de um site para mostrar meus produtos e receber pedidos...`,
      btnSendWhatsapp: `Enviar pelo WhatsApp`,
      btnGoDiscord: `Prefiro Discord`
    }
  };

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.es;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });
  }

  // SPLASH SCREEN (4 SEGUNDOS)
  const SPLASH_DURATION = 4000;
  const splash = document.getElementById("splash-screen");
  const splashProgress = document.getElementById("splash-progress");
  const splashSkip = document.getElementById("splash-skip");

  if (splash) {
    let closed = false;
    const start = performance.now();

    function closeSplash() {
      if (closed) return;
      closed = true;
      if (splashProgress) splashProgress.style.width = "100%";
      splash.classList.add("is-hidden");
      setTimeout(() => {
        splash.style.display = "none";
      }, 460);
    }

    function step(now) {
      if (closed) return;
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / SPLASH_DURATION) * 100);
      if (splashProgress) splashProgress.style.width = pct + "%";
      if (elapsed >= SPLASH_DURATION) {
        closeSplash();
      } else {
        requestAnimationFrame(step);
      }
    }

    if (splashSkip) splashSkip.addEventListener("click", closeSplash);
    setTimeout(closeSplash, SPLASH_DURATION + 350);
    requestAnimationFrame(step);
  }

  // IDIOMA
  const langSelect = document.getElementById("language");
  const savedLang = localStorage.getItem("tamayodev_lang") || "es";
  if (langSelect) {
    langSelect.value = savedLang;
    applyLanguage(savedLang);
    langSelect.addEventListener("change", (e) => {
      const nextLang = e.target.value;
      localStorage.setItem("tamayodev_lang", nextLang);
      applyLanguage(nextLang);
    });
  } else {
    applyLanguage("es");
  }

  // MENÚ MÓVIL
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // MODAL DE COTIZACIÓN WHATSAPP
  const modal = document.getElementById("quote-modal");
  const backdrop = document.getElementById("quote-backdrop");
  const closeBtn = document.getElementById("quote-close");
  const serviceSelect = document.getElementById("quote-service-select");
  const nameInput = document.getElementById("quote-name");
  const detailsInput = document.getElementById("quote-details");
  const sendWaBtn = document.getElementById("send-whatsapp-btn");
  const footerWa = document.getElementById("footer-whatsapp");

  function buildWhatsappUrl() {
    const lang = (langSelect && langSelect.value) || "es";
    const serviceVal = (serviceSelect && serviceSelect.value) || "general";
    const serviceText = serviceSelect && serviceSelect.selectedOptions[0]
      ? serviceSelect.selectedOptions[0].textContent.trim()
      : serviceVal;
    const clientName = (nameInput && nameInput.value.trim()) || "";
    const details = (detailsInput && detailsInput.value.trim()) || "";

    let message = "";
    if (lang === "en") {
      message = `Hello TamayoDev System! I want a quote.\n• Service: ${serviceText}`;
      if (clientName) message += `\n• Name/Business: ${clientName}`;
      if (details) message += `\n• Details: ${details}`;
    } else if (lang === "pt") {
      message = `Olá TamayoDev System! Gostaria de um orçamento.\n• Serviço: ${serviceText}`;
      if (clientName) message += `\n• Nome/Negócio: ${clientName}`;
      if (details) message += `\n• Detalhes: ${details}`;
    } else {
      message = `¡Hola TamayoDev System! Quiero cotizar un proyecto.\n• Servicio: ${serviceText}`;
      if (clientName) message += `\n• Nombre/Negocio: ${clientName}`;
      if (details) message += `\n• Detalles: ${details}`;
    }

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function updateWhatsappLink() {
    const url = buildWhatsappUrl();
    if (sendWaBtn) sendWaBtn.setAttribute("href", url);
    if (footerWa) footerWa.setAttribute("href", url);
  }

  function openModal(serviceKey) {
    if (!modal) return;
    if (serviceSelect && serviceKey) {
      const exists = Array.from(serviceSelect.options).some((opt) => opt.value === serviceKey);
      if (exists) serviceSelect.value = serviceKey;
    }
    updateWhatsappLink();
    modal.hidden = false;
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
  }

  document.querySelectorAll("[data-quote-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-quote-service"));
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  [serviceSelect, nameInput, detailsInput, langSelect].forEach((el) => {
    if (el) {
      el.addEventListener("input", updateWhatsappLink);
      el.addEventListener("change", updateWhatsappLink);
    }
  });

  updateWhatsappLink();
})();
