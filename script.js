const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("active");
  });
}, { threshold: 0.16 });
revealElements.forEach((element) => revealObserver.observe(element));

const counters = document.querySelectorAll("[data-count]");
let countersStarted = false;
function formatCounter(value) {
  if (value >= 1000000) return "1M+";
  return `${value}+`;
}
function startCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    const duration = 1600;
    const startTime = performance.now();
    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentValue = Math.floor(progress * target);
      if (target >= 1000000) counter.textContent = progress < 1 ? "0M+" : "1M+";
      else counter.textContent = formatCounter(currentValue);
      if (progress < 1) requestAnimationFrame(updateCounter);
      else counter.textContent = formatCounter(target);
    }
    requestAnimationFrame(updateCounter);
  });
}
const statsSection = document.querySelector(".stats-section");
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      startCounters();
    }
  });
}, { threshold: 0.3 });
if (statsSection) statsObserver.observe(statsSection);

const carousels = document.querySelectorAll("[data-carousel]");
carousels.forEach((carousel) => {
  const slides = carousel.querySelectorAll(".media-slide");
  const prevButton = carousel.querySelector("[data-prev]");
  const nextButton = carousel.querySelector("[data-next]");
  let currentIndex = 0;
  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    slides[index].classList.add("active");
  }
  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }
  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  }
  nextButton.addEventListener("click", nextSlide);
  prevButton.addEventListener("click", prevSlide);
  setInterval(nextSlide, 5000);
  let startX = 0;
  carousel.addEventListener("touchstart", (event) => startX = event.touches[0].clientX);
  carousel.addEventListener("touchend", (event) => {
    const difference = startX - event.changedTouches[0].clientX;
    if (difference > 50) nextSlide();
    if (difference < -50) prevSlide();
  });
});
/* ================================
   Language Switch EN / ES
================================ */

const translations = {
  en: {
    navAbout: "About Me",
    navServices: "Services",
    navProjects: "Projects",
    navContact: "Contact Me",

    heroEyebrow: "Creative Studio / Visual Identity / Content",
    heroTitle: "Creative design that connects,",
    heroText:
      "Lele Creative Studio creates visual identities, content, and digital assets for brands, agencies, and companies that need professional, memorable, and strategic design.",

    viewProjects: "View Projects",
    servicesButton: "Services",
    contactMe: "Contact Me",

    branding: "Branding",
    webServices: "Web Services",
    content: "Content",
    creativeDirection: "Creative Direction",

    aboutLabel: "About Me",
    aboutTitle: "A creative studio built for brands, campaigns, and visual impact.",
    aboutText:
      "Lele Creative Studio is a creative design brand focused on building strong visual experiences for brands, companies, and agencies. From studio work to on-field content creation, the studio combines strategy, creativity, and professional execution to deliver visuals that connect with audiences and elevate brand presence.",

    brandsLabel: "Trusted Creative Work",
    brandsTitle: "Brands and companies that have trusted her creative vision.",
    brandsText: "A visual snapshot of companies and brands where Lele Creative Studio has contributed with creative direction, content, design, and visual storytelling.",

    tagBrandIdentity: "Brand Identity",
    tagSocialMedia: "Social Media Visuals",
    tagOnSiteContent: "On-site Content",
    tagCampaignDesign: "Campaign Design",

    activeClients: "Active Clients",
    contentsProduced: "Videos / Contents Produced",
    views: "Views",

    projectsLabel: "Projects",
    projectsTitle: "Selected creative work and visual campaigns.",
    projectsText: "A curated showcase of branding, content creation, graphic design, social media visuals, and creative direction projects.",

    projectsTitle: "Work that makes brands feel memorable.",
    projectsText:
    "A compact showcase of campaigns, social media visuals, brand identity systems, and content direction created to connect brands with their audience.",
    viewAllProjects: "View all projects",
    featuredCategory: "Brand Campaign",
    featuredTitle: "Wendy’s Brand Campaign",
    featuredText:
    "A bold visual campaign concept designed to reinforce brand personality, content consistency, and digital presence.",
    viewProject: "View project",
    moreSelectedWork: "More selected work",
    socialProjectTitle: "Social Media Campaign",
    socialProjectCategory: "Social Media",
    identityProjectTitle: "Brand Identity Design",
    identityProjectCategory: "Visual Identity",
    reelsProjectTitle: "Reels & Content Creation",
    reelsProjectCategory: "Content Creation",
    doveProjectTitle: "Dove Campaign Visual System",
    doveProjectCategory: "Brand Campaign",
    ugcProjectTitle: "UGC Content Production",
    ugcProjectCategory: "Content Creation",
    modalServicesLabel: "Services:",
    requestSimilarProject: "Request similar project",

    contactTitle: "Let’s create something memorable together.",
    contactText:
      "For collaborations, brand projects, campaigns, or creative direction, contact Lele Creative Studio.",
    emailMe: "Email Me",

    reviewsLabel: "Reviews",
    reviewsTitle: "What clients say",

    servicesLabel: "Extra Services",
    servicesTitle: "Web design, landing pages, and brand identity built with strategy.",
    servicesText:
      "Personalized creative services for brands that need more than visuals: digital presence, conversion-focused design, and a professional identity.",

    serviceLandingKicker: "Conversion Focused",
    serviceLandingTitle: "Landing Page",
    serviceLandingText:
      "A page designed to convert visitors into clients. Perfect for selling a service or capturing leads.",

    serviceWebsiteKicker: "Professional Presence",
    serviceWebsiteTitle: "Website",
    serviceWebsiteText:
      "Your complete website: home, services, about me, contact and more. A professional online presence.",

    serviceBrandKicker: "Brand System",
    serviceBrandTitle: "Brand Identity",
    serviceBrandText:
      "Visual identity, brand direction, colors, typography, and digital assets designed to make your brand look consistent and memorable.",

    serviceMobileKicker: "Mobile Experience",
    serviceMobileTitle: "Mobile App Visual Experience",
    serviceMobileText:
      "Visual concept, mobile-first interface direction, and app-style screens for brands that want to present a polished mobile experience.",

    includesTitle: "Includes",
    landingIncludeOne: "Custom mobile-first design",
    landingIncludeTwo: "Optimized for conversion",
    landingIncludeThree: "Integrated form or WhatsApp",
    landingIncludeFour: "Delivery in 5–7 business days",
    landingIncludeFive: "One revision round",

    websiteIncludeOne: "3 to 5 custom pages",
    websiteIncludeTwo: "Full responsive design",
    websiteIncludeThree: "Intuitive navigation",
    websiteIncludeFour: "Basic SEO configuration",
    websiteIncludeFive: "Delivery in 10–14 business days",
    websiteIncludeSix: "Two revision rounds",

    brandIncludeOne: "Visual identity direction",
    brandIncludeTwo: "Color palette and typography",
    brandIncludeThree: "Social media visual guidelines",
    brandIncludeFour: "Brand assets ready for digital use",

    mobileIncludeOne: "Mobile-first visual concept",
    mobileIncludeTwo: "App-style interface screens",
    mobileIncludeThree: "User experience flow direction",
    mobileIncludeFour: "Brand-aligned visual design",

    reserveText: "Reserve with 50%",
    quoteWebsite: "Quote your Website",
    quoteBrand: "Quote your Brand",
    quoteMobile: "Quote Mobile Design"
  },

  es: {
    navAbout: "Sobre mí",
    navServices: "Servicios",
    navProjects: "Proyectos",
    navContact: "Contáctame",

    heroEyebrow: "Estudio creativo / Identidad visual / Contenido",
    heroTitle: "Diseño visual que conecta.",
    heroText:
      "Lele Creative Studio crea identidades visuales, contenido y piezas digitales para marcas, agencias y empresas que necesitan diseño profesional, memorable y estratégico.",

    viewProjects: "Ver proyectos",
    servicesButton: "Servicios",
    ontactMe: "Contáctame",

    branding: "Branding",
    webServices: "Servicios Web",
    content: "Contenido",
    creativeDirection: "Dirección creativa",

    aboutLabel: "Sobre mí",
    aboutTitle: "Un estudio creativo creado para marcas, campañas e impacto visual.",
    aboutText: "Lele Creative Studio es una marca de diseño creativo enfocada en construir experiencias visuales sólidas para marcas, empresas y agencias. Desde trabajo en estudio hasta creación de contenido en campo, el estudio combina estrategia, creatividad y ejecución profesional para entregar visuales que conectan con audiencias y elevan la presencia de marca.",
    
    brandsLabel: "Marcas que han confiado",
    brandsTitle: "Empresas y marcas que han confiado en su visión creativa.",
    brandsText:"Una muestra visual de empresas y marcas donde Lele Creative Studio ha contribuido con dirección creativa, contenido, diseño y storytelling visual.",
    
    tagBrandIdentity: "Identidad de marca",
    tagSocialMedia: "Visuales para redes sociales",
    tagOnSiteContent: "Contenido en campo",
    tagCampaignDesign: "Diseño de campañas",

    activeClients: "Clientes activos",
    contentsProduced: "Videos / Contenidos producidos",
    views: "Visualizaciones",

    projectsLabel: "Proyectos",
    projectsTitle: "Trabajo creativo seleccionado y campañas visuales.",
    projectsText: "Una muestra curada de branding, creación de contenido, diseño gráfico, visuales para redes sociales y dirección creativa.",

    projectsTitle: "Trabajo que hace memorable a una marca.",
    projectsText:
    "Una muestra compacta de campañas, visuales para redes sociales, sistemas de identidad y dirección de contenido creados para conectar marcas con su audiencia.",
    viewAllProjects: "Ver todos los proyectos",
    featuredCategory: "Campaña de marca",
    featuredTitle: "Campaña de marca Wendy’s",
    featuredText:
    "Un concepto visual diseñado para reforzar personalidad de marca, consistencia de contenido y presencia digital.",
    viewProject: "Ver proyecto",
    moreSelectedWork: "Más trabajos seleccionados",
    socialProjectTitle: "Campaña para Redes Sociales",
    socialProjectCategory: "Redes Sociales",
    identityProjectTitle: "Diseño de Identidad de Marca",
    identityProjectCategory: "Identidad Visual",
    reelsProjectTitle: "Reels y Creación de Contenido",
    reelsProjectCategory: "Creación de Contenido",
    doveProjectTitle: "Sistema Visual para Campaña Dove",
    doveProjectCategory: "Campaña de Marca",
    ugcProjectTitle: "Producción de Contenido UGC",
    ugcProjectCategory: "Creación de Contenido",
    modalServicesLabel: "Servicios:",
    requestSimilarProject: "Solicitar un proyecto similar",

    contactTitle: "Creemos algo memorable juntos.",
    contactText:
      "Para colaboraciones, proyectos de marca, campañas o dirección creativa, contacta a Lele Creative Studio.",
    emailMe: "Escríbeme",

    reviewsLabel: "Reseñas",
    reviewsTitle: "Lo que dicen los clientes",

    servicesLabel: "Servicios Extra",
    servicesTitle: "Diseño web, landing pages e identidad de marca con estrategia.",
    servicesText:
      "Servicios creativos personalizados para marcas que necesitan más que visuales: presencia digital, diseño enfocado en conversión e identidad profesional.",

    serviceLandingKicker: "Enfocada en conversión",
    serviceLandingTitle: "Landing Page",
    serviceLandingText:
      "Una página diseñada para convertir visitantes en clientes. Perfecta para vender un servicio o captar leads.",

    serviceWebsiteKicker: "Presencia profesional",
    serviceWebsiteTitle: "Sitio Web",
    serviceWebsiteText:
      "Tu sitio completo: inicio, servicios, sobre mí, contacto y más. Presencia online profesional.",

    serviceBrandKicker: "Sistema de marca",
    serviceBrandTitle: "Identidad de Marca",
    serviceBrandText:
      "Identidad visual, dirección de marca, colores, tipografías y recursos digitales diseñados para que tu marca se vea consistente y memorable.",

    serviceMobileKicker: "Experiencia móvil",
    serviceMobileTitle: "Experiencia visual para App Móvil",
    serviceMobileText:
      "Concepto visual, dirección mobile-first y pantallas estilo app para marcas que quieren presentar una experiencia móvil profesional.",

    includesTitle: "Incluye",
    landingIncludeOne: "Diseño personalizado mobile-first",
    landingIncludeTwo: "Optimizada para conversión",
    landingIncludeThree: "Formulario o WhatsApp integrado",
    landingIncludeFour: "Entrega en 5–7 días hábiles",
    landingIncludeFive: "Una ronda de revisiones",

    websiteIncludeOne: "3 a 5 páginas personalizadas",
    websiteIncludeTwo: "Diseño responsive completo",
    websiteIncludeThree: "Navegación intuitiva",
    websiteIncludeFour: "SEO básico configurado",
    websiteIncludeFive: "Entrega en 10–14 días hábiles",
    websiteIncludeSix: "Dos rondas de revisiones",

    brandIncludeOne: "Dirección de identidad visual",
    brandIncludeTwo: "Paleta de colores y tipografías",
    brandIncludeThree: "Guía visual para redes sociales",
    brandIncludeFour: "Recursos de marca listos para uso digital",

    mobileIncludeOne: "Concepto visual mobile-first",
    mobileIncludeTwo: "Pantallas estilo aplicación",
    mobileIncludeThree: "Dirección de flujo de experiencia de usuario",
    mobileIncludeFour: "Diseño visual alineado a la marca",

    reserveText: "Reserva con el 50%",
    quoteWebsite: "Cotiza tu Sitio Web",
    quoteBrand: "Cotiza tu Marca",
    quoteMobile: "Cotiza diseño móvil"
  }
};

const languageButtons = document.querySelectorAll(".language-option");
const translatableElements = document.querySelectorAll("[data-i18n]");

function setLanguage(language) {
  translatableElements.forEach((element) => {
    const translationKey = element.dataset.i18n;

    if (translations[language] && translations[language][translationKey]) {
      element.textContent = translations[language][translationKey];
    }
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === language);
  });

  document.documentElement.lang = language;
  localStorage.setItem("leleLanguage", language);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });
});

const savedLanguage = localStorage.getItem("leleLanguage") || "en";
setLanguage(savedLanguage);

/* ================================
   Services Carousel
================================ */

const servicesCarousel = document.querySelector("[data-services-carousel]");

if (servicesCarousel) {
  const serviceCards = servicesCarousel.querySelectorAll(".service-card");
  const serviceDots = servicesCarousel.querySelectorAll("[data-services-dot]");
  const servicePrev = servicesCarousel.querySelector("[data-services-prev]");
  const serviceNext = servicesCarousel.querySelector("[data-services-next]");

  let currentServiceIndex = 0;

  function showService(index) {
    serviceCards.forEach((card) => {
      card.classList.remove("active");
    });

    serviceDots.forEach((dot) => {
      dot.classList.remove("active");
    });

    serviceCards[index].classList.add("active");
    serviceDots[index].classList.add("active");
    currentServiceIndex = index;
  }

  function nextService() {
    const nextIndex = (currentServiceIndex + 1) % serviceCards.length;
    showService(nextIndex);
  }

  function prevService() {
    const prevIndex =
      (currentServiceIndex - 1 + serviceCards.length) % serviceCards.length;
    showService(prevIndex);
  }

  serviceNext.addEventListener("click", nextService);
  servicePrev.addEventListener("click", prevService);

  serviceDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.servicesDot);
      showService(index);
    });
  });

  let startX = 0;

  servicesCarousel.addEventListener("touchstart", (event) => {
    startX = event.touches[0].clientX;
  });

  servicesCarousel.addEventListener("touchend", (event) => {
    const endX = event.changedTouches[0].clientX;
    const difference = startX - endX;

    if (difference > 50) {
      nextService();
    }

    if (difference < -50) {
      prevService();
    }
  });
}

/* ================================
   Projects Proposal 2
================================ */

const projectData = {
  wendys: {
    category: "Brand Campaign",
    title: "Wendy’s Brand Campaign",
    description:
      "A bold visual campaign concept designed to reinforce brand personality, content consistency, and digital presence.",
    services: "Creative direction, graphic design, social content direction",
    slides: ["01", "02", "03"]
  },
  social: {
    category: "Social Media",
    title: "Social Media Campaign",
    description:
      "Digital content assets created to increase engagement, maintain consistency, and strengthen brand recognition.",
    services: "Social media visuals, campaign design, content direction",
    slides: ["SM 01", "SM 02", "SM 03"]
  },
  identity: {
    category: "Visual Identity",
    title: "Brand Identity Design",
    description:
      "A visual identity system built to make the brand feel polished, consistent, and memorable across digital channels.",
    services: "Brand direction, colors, typography, digital assets",
    slides: ["ID 01", "ID 02", "ID 03"]
  },
  reels: {
    category: "Content Creation",
    title: "Reels & Content Creation",
    description:
      "Short-form content direction and visual production for brands that need fresh, consistent, and strategic content.",
    services: "Reel concepts, content direction, social media production",
    slides: ["RE 01", "RE 02", "RE 03"]
  },
  dove: {
    category: "Brand Campaign",
    title: "Dove Campaign Visual System",
    description:
      "A soft and refined campaign visual system focused on clean presentation, consistency, and emotional brand connection.",
    services: "Campaign visuals, brand system, content design",
    slides: ["DV 01", "DV 02", "DV 03"]
  },
  ugc: {
    category: "Content Creation",
    title: "UGC Content Production",
    description:
      "A content production direction designed for organic-style visuals, product storytelling, and platform-ready assets.",
    services: "UGC direction, content planning, social visuals",
    slides: ["UGC 01", "UGC 02", "UGC 03"]
  }
};

const projectModal = document.querySelector("[data-project-modal]");
const modalCategory = document.querySelector("[data-modal-category]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalDescription = document.querySelector("[data-modal-description]");
const modalServices = document.querySelector("[data-modal-services]");
const modalSlides = document.querySelectorAll(".modal-media-slide");
const modalThumbs = document.querySelectorAll("[data-modal-thumb]");
const openProjectButtons = document.querySelectorAll("[data-open-project]");
const closeProjectButtons = document.querySelectorAll("[data-close-project]");
const modalPrev = document.querySelector("[data-modal-prev]");
const modalNext = document.querySelector("[data-modal-next]");

let currentModalSlide = 0;
let currentProject = null;

function showModalSlide(index) {
  modalSlides.forEach((slide) => slide.classList.remove("active"));
  modalThumbs.forEach((thumb) => thumb.classList.remove("active"));

  modalSlides[index].classList.add("active");
  modalThumbs[index].classList.add("active");
  currentModalSlide = index;
}

function openProjectModal(projectKey) {
  const project = projectData[projectKey];

  if (!project || !projectModal) return;

  currentProject = project;
  currentModalSlide = 0;

  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalServices.textContent = project.services;

  modalSlides.forEach((slide, index) => {
    slide.querySelector("span").textContent = project.slides[index];
  });

  showModalSlide(0);

  projectModal.classList.add("active");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProjectModal() {
  if (!projectModal) return;

  projectModal.classList.remove("active");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

openProjectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openProjectModal(button.dataset.openProject);
  });
});

closeProjectButtons.forEach((button) => {
  button.addEventListener("click", closeProjectModal);
});

modalNext?.addEventListener("click", () => {
  const nextIndex = (currentModalSlide + 1) % modalSlides.length;
  showModalSlide(nextIndex);
});

modalPrev?.addEventListener("click", () => {
  const prevIndex = (currentModalSlide - 1 + modalSlides.length) % modalSlides.length;
  showModalSlide(prevIndex);
});

modalThumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    showModalSlide(Number(thumb.dataset.modalThumb));
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProjectModal();
  }
});

const selectedWorkTrack = document.querySelector("[data-selected-work-track]");
const selectedWorkPrev = document.querySelector("[data-work-prev]");
const selectedWorkNext = document.querySelector("[data-work-next]");

selectedWorkNext?.addEventListener("click", () => {
  selectedWorkTrack.scrollBy({ left: 300, behavior: "smooth" });
});

selectedWorkPrev?.addEventListener("click", () => {
  selectedWorkTrack.scrollBy({ left: -300, behavior: "smooth" });
});