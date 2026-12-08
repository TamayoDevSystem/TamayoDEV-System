const DISCORD_CLIENT_ID = "1510455961763188946";
const DISCORD_INVITE = "https://discord.gg/f5CVXqsHnb";
const redirectUri = window.location.origin + window.location.pathname;

// Discord OAuth en frontend (flujo implícito heredado). Para producción con datos privados,
// sustituir por Authorization Code + PKCE/backend y validar state en servidor.
const loginUrl = `https://discord.com/oauth2/authorize?client_id=${DISCORD_CLIENT_ID}&response_type=token&redirect_uri=${encodeURIComponent(redirectUri)}&scope=identify`;

const translations = {
  es: {
    navHome:"Inicio",navServices:"Servicios",navProjects:"Proyectos",navCommunity:"Comunidad",login:"Acceso Discord",
    eyebrow:"ESTUDIO DE DESARROLLO DIGITAL",heroLine1:"CREAMOS",heroLine2:"EXPERIENCIAS",heroLine3:"DIGITALES.",
    heroDesc:"Diseñamos comunidades, desarrollamos bots y construimos experiencias web modernas para proyectos que quieren destacar.",
    explore:"Explorar servicios",join:"Conocer comunidad",built:"Hecho para creadores",builtSub:"Ideas que se convierten en proyectos.",
    servicesTitle:"SOLUCIONES <span class='gradient-text'>DIGITALES.</span>",servicesDesc:"Herramientas y experiencias creadas para impulsar tu comunidad o negocio.",
    service1:"SERVIDORES DISCORD",service1Desc:"Estructura profesional, roles, canales, permisos, seguridad y configuración completa para tu comunidad.",
    service2:"BOTS A MEDIDA",service2Desc:"Bots personalizados, automatizaciones, comandos, sistemas de moderación e integraciones.",
    service3:"DESARROLLO WEB",service3Desc:"Páginas modernas, paneles de control y sitios adaptables a móviles, tablets y ordenadores.",
    service4:"SISTEMAS Y DASHBOARDS",service4Desc:"Paneles intuitivos para administrar proyectos, conectar servicios y organizar procesos.",
    more:"Consultar servicio",projectsTitle:"DISEÑADO PARA <span class='gradient-text'>DESTACAR.</span>",projectsDesc:"Cada proyecto tiene su propia identidad. Estas son algunas de las soluciones que podemos construir.",
    project1:"Comunidades digitales",project2:"Experiencias web",project3:"Bots y automatizaciones",
    processTitle:"DE LA IDEA AL <span class='gradient-text'>RESULTADO.</span>",processDesc:"Un proceso claro para convertir lo que imaginas en una solución funcional.",
    step1:"HABLAMOS",step1Desc:"Conocemos tu idea y lo que necesitas.",step2:"DISEÑAMOS",step2Desc:"Definimos estructura, estilo y funciones.",
    step3:"DESARROLLAMOS",step3Desc:"Construimos y probamos tu proyecto.",step4:"ENTREGAMOS",step4Desc:"Te entregamos una solución lista para usar.",
    communityTitle:"TU PRÓXIMO PROYECTO<br><span class='gradient-text'>COMIENZA AQUÍ.</span>",communityDesc:"Únete a nuestra comunidad para solicitar servicios, recibir soporte y conocer las novedades de TamayoDev System.",
    joinDiscord:"Unirme a Discord",contactUs:"Contactar",contactTitle:"¿TIENES UNA IDEA?",contactDesc:"Cuéntanos qué quieres crear y trabajemos en ello.",
    startProject:"Iniciar un proyecto",footer:"© 2026 TamayoDev System. Todos los derechos reservados."
  },
  en: {
    navHome:"Home",navServices:"Services",navProjects:"Projects",navCommunity:"Community",login:"Discord login",
    eyebrow:"DIGITAL DEVELOPMENT STUDIO",heroLine1:"WE CREATE",heroLine2:"DIGITAL",heroLine3:"EXPERIENCES.",
    heroDesc:"We design communities, develop bots and build modern web experiences for projects that want to stand out.",
    explore:"Explore services",join:"Discover community",built:"Made for creators",builtSub:"Ideas turned into projects.",
    servicesTitle:"DIGITAL <span class='gradient-text'>SOLUTIONS.</span>",servicesDesc:"Tools and experiences built to grow your community or business.",
    service1:"DISCORD SERVERS",service1Desc:"Professional structure, roles, channels, permissions, security and complete setup for your community.",
    service2:"CUSTOM BOTS",service2Desc:"Custom bots, automations, commands, moderation systems and integrations.",
    service3:"WEB DEVELOPMENT",service3Desc:"Modern pages, dashboards and websites adapted to phones, tablets and computers.",
    service4:"SYSTEMS & DASHBOARDS",service4Desc:"Intuitive panels to manage projects, connect services and organize workflows.",
    more:"Explore service",projectsTitle:"BUILT TO <span class='gradient-text'>STAND OUT.</span>",projectsDesc:"Every project has its own identity. Here are some solutions we can build.",
    project1:"Digital communities",project2:"Web experiences",project3:"Bots & automation",
    processTitle:"FROM IDEA TO <span class='gradient-text'>RESULT.</span>",processDesc:"A clear process to turn your idea into a working solution.",
    step1:"DISCOVER",step1Desc:"We learn about your idea and needs.",step2:"DESIGN",step2Desc:"We define structure, style and features.",
    step3:"DEVELOP",step3Desc:"We build and test your project.",step4:"DELIVER",step4Desc:"We deliver a solution ready to use.",
    communityTitle:"YOUR NEXT PROJECT<br><span class='gradient-text'>STARTS HERE.</span>",communityDesc:"Join our community to request services, get support and follow TamayoDev System updates.",
    joinDiscord:"Join Discord",contactUs:"Contact us",contactTitle:"HAVE AN IDEA?",contactDesc:"Tell us what you want to create and let's work on it.",
    startProject:"Start a project",footer:"© 2026 TamayoDev System. All rights reserved."
  },
  pt: {
    navHome:"Início",navServices:"Serviços",navProjects:"Projetos",navCommunity:"Comunidade",login:"Acesso Discord",
    eyebrow:"ESTÚDIO DE DESENVOLVIMENTO DIGITAL",heroLine1:"CRIAMOS",heroLine2:"EXPERIÊNCIAS",heroLine3:"DIGITAIS.",
    heroDesc:"Criamos comunidades, desenvolvemos bots e construímos experiências web modernas para projetos que querem se destacar.",
    explore:"Explorar serviços",join:"Conhecer comunidade",built:"Feito para criadores",builtSub:"Ideias que viram projetos.",
    servicesTitle:"SOLUÇÕES <span class='gradient-text'>DIGITAIS.</span>",servicesDesc:"Ferramentas e experiências criadas para impulsionar sua comunidade ou negócio.",
    service1:"SERVIDORES DISCORD",service1Desc:"Estrutura profissional, cargos, canais, permissões, segurança e configuração completa para sua comunidade.",
    service2:"BOTS PERSONALIZADOS",service2Desc:"Bots personalizados, automações, comandos, sistemas de moderação e integrações.",
    service3:"DESENVOLVIMENTO WEB",service3Desc:"Páginas modernas, painéis e sites adaptados para celulares, tablets e computadores.",
    service4:"SISTEMAS E DASHBOARDS",service4Desc:"Painéis intuitivos para administrar projetos, conectar serviços e organizar processos.",
    more:"Consultar serviço",projectsTitle:"FEITO PARA <span class='gradient-text'>SE DESTACAR.</span>",projectsDesc:"Cada projeto tem sua própria identidade. Estas são algumas soluções que podemos construir.",
    project1:"Comunidades digitais",project2:"Experiências web",project3:"Bots e automações",
    processTitle:"DA IDEIA AO <span class='gradient-text'>RESULTADO.</span>",processDesc:"Um processo claro para transformar sua ideia em uma solução funcional.",
    step1:"CONVERSAMOS",step1Desc:"Conhecemos sua ideia e suas necessidades.",step2:"PLANEJAMOS",step2Desc:"Definimos estrutura, estilo e funções.",
    step3:"DESENVOLVEMOS",step3Desc:"Construímos e testamos seu projeto.",step4:"ENTREGAMOS",step4Desc:"Entregamos uma solução pronta para usar.",
    communityTitle:"SEU PRÓXIMO PROJETO<br><span class='gradient-text'>COMEÇA AQUI.</span>",communityDesc:"Entre na nossa comunidade para solicitar serviços, receber suporte e acompanhar as novidades da TamayoDev System.",
    joinDiscord:"Entrar no Discord",contactUs:"Contato",contactTitle:"TEM UMA IDEIA?",contactDesc:"Conte o que deseja criar e vamos trabalhar nisso.",
    startProject:"Iniciar um projeto",footer:"© 2026 TamayoDev System. Todos os direitos reservados."
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.es;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });
  try { localStorage.setItem("tamayodev-language", lang); } catch (_) {}
}
const languageSelect = document.getElementById("language");
let savedLanguage = "es";
try { savedLanguage = localStorage.getItem("tamayodev-language") || "es"; } catch (_) {}
languageSelect.value = savedLanguage;
setLanguage(savedLanguage);
languageSelect.addEventListener("change", e => setLanguage(e.target.value));

document.getElementById("login-button").addEventListener("click", () => {
  window.location.href = loginUrl;
});

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const audio = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");
const musicIcon = musicButton.querySelector("i");
musicButton.addEventListener("click", async () => {
  try {
    if (audio.paused) {
      await audio.play();
      musicButton.classList.add("is-playing");
      musicIcon.className = "fa-solid fa-volume-high";
    } else {
      audio.pause();
      musicButton.classList.remove("is-playing");
      musicIcon.className = "fa-solid fa-volume-xmark";
    }
  } catch (error) {
    musicIcon.className = "fa-solid fa-volume-xmark";
    console.warn("El navegador no permitió reproducir el audio:", error);
  }
});

// Si Discord devuelve un token, consultar el perfil antes de mostrar un nombre.
// No se guarda el token en localStorage.
const hashParams = new URLSearchParams(window.location.hash.slice(1));
const accessToken = hashParams.get("access_token");
if (accessToken) {
  fetch("https://discord.com/api/users/@me", {
    headers: { Authorization: `Bearer ${accessToken}` }
  })
    .then(response => {
      if (!response.ok) throw new Error("No se pudo validar la sesión de Discord.");
      return response.json();
    })
    .then(user => {
      const button = document.getElementById("login-button");
      button.innerHTML = `<i class="fa-brands fa-discord"></i><span>${user.global_name || user.username}</span>`;
      history.replaceState(null, "", window.location.pathname + window.location.search);
    })
    .catch(error => console.error(error));
}
