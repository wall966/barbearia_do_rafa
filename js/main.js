/* =========================================================
   Barbearia do Rafa — scripts
   ========================================================= */

/* ---------- Contatos (edite aqui) ---------- */
const CONFIG = {
    whatsapp: "5518997732789",
    address: "Rua do Pereirinha, 731, Penápolis - SP",
    // ficha da barbearia no Google Maps (abre só o local, sem rota)
    mapsUrl: "https://maps.app.goo.gl/8yRidiNCFfB3SY3d8",
};

/* ---------- Traduções ---------- */
const I18N = {
    pt: {
        "nav.portfolio": "Portfólio",
        "nav.about": "Sobre",
        "nav.ages": "Idades",
        "nav.services": "Serviços",
        "nav.location": "Localização",
        "hero.title": "Cortes modernos<br>&amp; clássicos.",
        "hero.text": "Degradê, barba na navalha e corte pra todas as idades. Do primeiro corte do seu filho ao seu de sempre.",
        "hero.note": "feito aqui ✂",
        "cta.book": "Agende seu horário",
        "cta.gps": "Ver localização",
        "strip": "Degradê ✦ Barba na navalha ✦ Primeiro corte ✦ Infantil ✦ Social ✦ Todas as idades ✦ ",
        "portfolio.eyebrow": "Portfólio",
        "portfolio.title": "Feito aqui na cadeira",
        "portfolio.note": "arrasta pro lado →",
        "portfolio.insta": "Tem mais no Instagram",
        "about.eyebrow": "Quem faz",
        "about.title": "Prazer, eu sou o Rafa.",
        "about.p1": "Fundador da Barbearia do Rafa, transformei a paixão pela barbearia em um espaço onde cada cliente é recebido com atenção, conversa boa e acabamento caprichado.",
        "about.p2": "Do degradê ao corte clássico, cada detalhe é feito com calma e precisão, pra você sair daqui do jeito que imaginou.",
        "ages.eyebrow": "Pra família toda",
        "ages.title": "Corte pra todas as idades",
        "ages.first.note": "o primeiro a gente nunca esquece",
        "ages.first.t": "Primeiro corte",
        "ages.first.d": "O primeiro corte é um momento especial e pede atenção redobrada. Aqui o pequeno vai no tempo dele: com calma, paciência, os pais do lado e sem pressa nenhuma.",
        "ages.first.cta": "Agendar o primeiro corte",
        "ages.a1.t": "Crianças",
        "ages.a1.d": "Do tigelinha ao degradê, com jeito pra criançada ficar tranquila na cadeira.",
        "ages.a2.t": "Jovens",
        "ages.a2.d": "Degradê, cacheado na régua e os cortes do momento.",
        "ages.a3.t": "Adultos",
        "ages.a3.d": "Social, clássico e barba na navalha.",
        "ages.a4.t": "Melhor idade",
        "ages.a4.d": "Atendimento tranquilo e aquele corte de sempre, bem feito.",
        "services.eyebrow": "Serviços",
        "services.title": "O que rola por aqui",
        "services.sub": "Valores e horários direto no WhatsApp.",
        "services.cta": "Consultar valores",
        "services.s1.t": "Corte degradê",
        "services.s1.d": "low, mid ou high fade",
        "services.s2.t": "Corte clássico",
        "services.s2.d": "social e tesoura",
        "services.s3.t": "Barba na navalha",
        "services.s3.d": "desenho e acabamento",
        "services.s4.t": "Corte + barba",
        "services.s4.d": "o combo completo",
        "services.s5.t": "Infantil &amp; primeiro corte",
        "services.s5.d": "com toda a paciência",
        "location.eyebrow": "Localização",
        "location.title": "Chega mais",
        "location.maps": "Ver no Google Maps",
        "whats.msg": "Olá! Vim pelo site e gostaria de agendar um horário.",
        "whats.first": "Olá, Rafa! 👋\nVim pelo site e quero agendar o *PRIMEIRO CORTE* do meu pequeno ✂️💙\n\n👶 *Nome da criança:* \n🎂 *Idade:* \n📅 *Melhor dia/horário:* \n\nSei que é um momento especial, então queria combinar tudo com calma 😊",
        "whats.prices": "Olá! Vim pelo site e gostaria de saber os valores dos serviços.",
    },
    en: {
        "nav.portfolio": "Portfolio",
        "nav.about": "About",
        "nav.ages": "All ages",
        "nav.services": "Services",
        "nav.location": "Location",
        "hero.title": "Modern<br>&amp; classic cuts.",
        "hero.text": "Fades, straight-razor beard and cuts for all ages. From your kid's first haircut to your usual one.",
        "hero.note": "made here ✂",
        "cta.book": "Book your appointment",
        "cta.gps": "See location",
        "strip": "Fades ✦ Straight-razor beard ✦ First haircut ✦ Kids ✦ Classic ✦ All ages ✦ ",
        "portfolio.eyebrow": "Portfolio",
        "portfolio.title": "Made right here in the chair",
        "portfolio.note": "swipe sideways →",
        "portfolio.insta": "More on Instagram",
        "about.eyebrow": "The barber",
        "about.title": "Hi, I'm Rafa.",
        "about.p1": "As the founder of Barbearia do Rafa, I turned my passion for barbering into a place where every client gets attention, good conversation and a sharp finish.",
        "about.p2": "From fades to classic cuts, every detail is done calmly and precisely, so you leave exactly the way you imagined.",
        "ages.eyebrow": "For the whole family",
        "ages.title": "Cuts for all ages",
        "ages.first.note": "you never forget the first one",
        "ages.first.t": "First haircut",
        "ages.first.d": "A baby's first haircut is a special moment and needs extra care. Here the little one goes at their own pace: calmly, patiently, with parents close by and no rush at all.",
        "ages.first.cta": "Book the first haircut",
        "ages.a1.t": "Kids",
        "ages.a1.d": "From bowl cuts to fades, with the right touch so kids stay relaxed in the chair.",
        "ages.a2.t": "Teens",
        "ages.a2.d": "Fades, sharp curly cuts and the latest styles.",
        "ages.a3.t": "Adults",
        "ages.a3.d": "Classic, scissor cuts and straight-razor beard.",
        "ages.a4.t": "Seniors",
        "ages.a4.d": "Relaxed service and your usual cut, done right.",
        "services.eyebrow": "Services",
        "services.title": "What we do here",
        "services.sub": "Prices and times straight on WhatsApp.",
        "services.cta": "Check prices",
        "services.s1.t": "Fade cut",
        "services.s1.d": "low, mid or high fade",
        "services.s2.t": "Classic cut",
        "services.s2.d": "clippers and scissors",
        "services.s3.t": "Straight-razor beard",
        "services.s3.d": "shaping and finish",
        "services.s4.t": "Cut + beard",
        "services.s4.d": "the full combo",
        "services.s5.t": "Kids &amp; first haircut",
        "services.s5.d": "with all the patience",
        "location.eyebrow": "Location",
        "location.title": "Come by",
        "location.maps": "View on Google Maps",
        "whats.msg": "Hi! I found you through the website and would like to book an appointment.",
        "whats.first": "Hi, Rafa! 👋\nI found you through the website and I'd like to book my little one's *FIRST HAIRCUT* ✂️💙\n\n👶 *Child's name:* \n🎂 *Age:* \n📅 *Best day/time:* \n\nI know it's a special moment, so I'd like to plan everything calmly 😊",
        "whats.prices": "Hi! I found you through the website and would like to know the service prices.",
    },
    es: {
        "nav.portfolio": "Portafolio",
        "nav.about": "Sobre mí",
        "nav.ages": "Edades",
        "nav.services": "Servicios",
        "nav.location": "Ubicación",
        "hero.title": "Cortes modernos<br>&amp; clásicos.",
        "hero.text": "Degradado, barba a navaja y cortes para todas las edades. Del primer corte de tu hijo al tuyo de siempre.",
        "hero.note": "hecho aquí ✂",
        "cta.book": "Reserva tu turno",
        "cta.gps": "Ver ubicación",
        "strip": "Degradado ✦ Barba a navaja ✦ Primer corte ✦ Infantil ✦ Clásico ✦ Todas las edades ✦ ",
        "portfolio.eyebrow": "Portafolio",
        "portfolio.title": "Hecho aquí en la silla",
        "portfolio.note": "desliza hacia el lado →",
        "portfolio.insta": "Hay más en Instagram",
        "about.eyebrow": "El barbero",
        "about.title": "Mucho gusto, soy Rafa.",
        "about.p1": "Fundador de Barbearia do Rafa, convertí mi pasión por la barbería en un espacio donde cada cliente recibe atención, buena conversación y un acabado impecable.",
        "about.p2": "Del degradado al corte clásico, cada detalle se hace con calma y precisión, para que salgas tal como lo imaginaste.",
        "ages.eyebrow": "Para toda la familia",
        "ages.title": "Cortes para todas las edades",
        "ages.first.note": "el primero nunca se olvida",
        "ages.first.t": "Primer corte",
        "ages.first.d": "El primer corte es un momento especial y requiere atención extra. Aquí el pequeño va a su ritmo: con calma, paciencia, los padres al lado y sin ninguna prisa.",
        "ages.first.cta": "Reservar el primer corte",
        "ages.a1.t": "Niños",
        "ages.a1.d": "Del corte tazón al degradado, con mano para que los niños estén tranquilos en la silla.",
        "ages.a2.t": "Jóvenes",
        "ages.a2.d": "Degradado, rizos bien definidos y los cortes del momento.",
        "ages.a3.t": "Adultos",
        "ages.a3.d": "Clásico, a tijera y barba a navaja.",
        "ages.a4.t": "Mayores",
        "ages.a4.d": "Atención tranquila y tu corte de siempre, bien hecho.",
        "services.eyebrow": "Servicios",
        "services.title": "Lo que hacemos aquí",
        "services.sub": "Precios y horarios directo por WhatsApp.",
        "services.cta": "Consultar precios",
        "services.s1.t": "Corte degradado",
        "services.s1.d": "low, mid o high fade",
        "services.s2.t": "Corte clásico",
        "services.s2.d": "máquina y tijera",
        "services.s3.t": "Barba a navaja",
        "services.s3.d": "diseño y acabado",
        "services.s4.t": "Corte + barba",
        "services.s4.d": "el combo completo",
        "services.s5.t": "Infantil &amp; primer corte",
        "services.s5.d": "con toda la paciencia",
        "location.eyebrow": "Ubicación",
        "location.title": "Ven a visitarnos",
        "location.maps": "Ver en Google Maps",
        "whats.msg": "¡Hola! Te encontré por el sitio web y me gustaría reservar un turno.",
        "whats.first": "¡Hola, Rafa! 👋\nTe encontré por el sitio web y quiero reservar el *PRIMER CORTE* de mi pequeño ✂️💙\n\n👶 *Nombre del niño/a:* \n🎂 *Edad:* \n📅 *Mejor día/horario:* \n\nSé que es un momento especial, así que quiero organizar todo con calma 😊",
        "whats.prices": "¡Hola! Te encontré por el sitio web y me gustaría saber los precios de los servicios.",
    },
};

const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };

/* ---------- Links (WhatsApp / GPS) ---------- */
/* Cada botão pode ter sua própria mensagem: data-msg="whats.first", etc.
   No WhatsApp: *negrito*, _itálico_ e \n = nova linha. */
function updateLinks(lang) {
    document.querySelectorAll(".js-whats").forEach((a) => {
        const text = I18N[lang][a.dataset.msg] || I18N[lang]["whats.msg"];
        a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
    });
    document.querySelectorAll(".js-gps").forEach((a) => (a.href = CONFIG.mapsUrl));
}

/* ---------- Idioma ---------- */
function setLanguage(lang) {
    if (!I18N[lang]) lang = "pt";
    const dict = I18N[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const value = dict[el.dataset.i18n];
        if (value !== undefined) el.innerHTML = value;
    });
    document.documentElement.lang = HTML_LANG[lang];
    document.querySelectorAll(".lang__btn").forEach((btn) =>
        btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang))
    );
    updateLinks(lang);

    try { localStorage.setItem("lang", lang); } catch (_) { /* modo privado */ }
}

document.querySelectorAll(".lang__btn").forEach((btn) =>
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang))
);

let savedLang = "pt";
try { savedLang = localStorage.getItem("lang") || "pt"; } catch (_) { /* modo privado */ }
setLanguage(savedLang);

/* ---------- Cabeçalho e menu mobile ---------- */
const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
});
nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
    })
);

document.getElementById("ano").textContent = new Date().getFullYear();

/* ---------- Carrossel infinito ----------
   As fotos são triplicadas; quando a rolagem sai do conjunto
   do meio, ela é reposicionada sem o cliente perceber.
   Rola sozinho e pausa quando o cliente toca, arrasta ou passa o mouse. */
(function initCarousel() {
    const carousel = document.getElementById("carousel");
    const track = carousel.querySelector(".carousel__track");
    const originals = [...track.children];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SPEED = 30; // px por segundo

    const before = originals.map((n) => n.cloneNode(true));
    const after = originals.map((n) => n.cloneNode(true));
    [...before, ...after].forEach((n) => n.setAttribute("aria-hidden", "true"));
    track.prepend(...before);
    track.append(...after);

    let setWidth = 0;
    let pos = 0;           // posição fracionária para a rolagem automática
    let paused = false;
    let resumeTimer;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startScroll = 0;

    const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
    const measure = () => { setWidth = originals[0].offsetLeft - before[0].offsetLeft; };
    const wrap = () => {
        if (!setWidth) return;
        if (carousel.scrollLeft < setWidth * 0.5) carousel.scrollLeft += setWidth;
        else if (carousel.scrollLeft > setWidth * 1.5) carousel.scrollLeft -= setWidth;
    };
    const autoActive = () => !paused && !dragging && !reduceMotion;

    measure();
    carousel.scrollLeft = setWidth;
    pos = carousel.scrollLeft;

    carousel.addEventListener("scroll", wrap, { passive: true });

    window.addEventListener("resize", () => {
        const ratio = setWidth ? carousel.scrollLeft / setWidth : 1;
        measure();
        carousel.scrollLeft = setWidth * ratio;
        pos = carousel.scrollLeft;
    });

    /* rolagem automática */
    const pause = () => { paused = true; clearTimeout(resumeTimer); };
    const resumeLater = (ms = 2500) => {
        clearTimeout(resumeTimer);
        resumeTimer = setTimeout(() => { pos = carousel.scrollLeft; paused = false; }, ms);
    };

    let last = performance.now();
    function tick(now) {
        const dt = Math.min(now - last, 100); // evita saltos ao voltar para a aba
        last = now;
        if (autoActive() && !document.hidden) {
            pos += SPEED * dt / 1000;
            carousel.scrollLeft = pos;
            wrap();
            if (Math.abs(carousel.scrollLeft - pos) > 2) pos = carousel.scrollLeft;
        }
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    carousel.addEventListener("mouseenter", pause);
    carousel.addEventListener("mouseleave", () => { if (!dragging) resumeLater(600); });
    carousel.addEventListener("touchstart", pause, { passive: true });
    carousel.addEventListener("touchend", () => resumeLater(), { passive: true });
    carousel.addEventListener("wheel", () => { pause(); resumeLater(); }, { passive: true });

    /* arrastar com o mouse (no celular a rolagem nativa já funciona) */
    carousel.addEventListener("pointerdown", (e) => {
        moved = false;
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        dragging = true;
        startX = e.clientX;
        startScroll = carousel.scrollLeft;
        pause();
    });
    window.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        if (!moved && Math.abs(dx) > 5) {
            moved = true;
            carousel.classList.add("is-dragging");
        }
        if (!moved) return;
        const target = startScroll - dx;
        carousel.scrollLeft = target;
        wrap();
        // mantém o arraste contínuo depois de um reposicionamento infinito
        const drift = carousel.scrollLeft - target;
        if (Math.abs(drift) > 2) startScroll += drift;
    });
    window.addEventListener("pointerup", () => {
        if (!dragging) return;
        dragging = false;
        carousel.classList.remove("is-dragging");
        if (!carousel.matches(":hover")) resumeLater();
    });

    /* setas */
    const go = (dir) => {
        pause();
        carousel.scrollBy({ left: dir * (originals[0].offsetWidth + gap()), behavior: "smooth" });
        resumeLater(3000);
    };
    document.querySelector(".js-prev").addEventListener("click", () => go(-1));
    document.querySelector(".js-next").addEventListener("click", () => go(1));

    /* lightbox (ampliar a foto) */
    const lightbox = document.getElementById("lightbox");
    const lbImg = lightbox.querySelector("img");
    const closeLb = () => { lightbox.hidden = true; document.body.style.overflow = ""; };

    track.addEventListener("click", (e) => {
        const card = e.target.closest(".card");
        if (!card || moved) return;
        const img = card.querySelector("img");
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
    });
    lightbox.addEventListener("click", (e) => { if (e.target !== lbImg) closeLb(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lightbox.hidden) closeLb(); });
})();
