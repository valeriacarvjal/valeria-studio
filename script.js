
const loader = document.getElementById("loader");
const counter = document.getElementById("counter");
const character = document.getElementById("character");
const speech = document.getElementById("speech");
const stars = document.getElementById("stars");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let progress = 0;
let speechTimer;
let activePanel = null;
let previousFocus = null;

// ENTRADA CINEMATOGRÁFICA

// ENTRADA CINEMATOGRÁFICA CON GSAP

const pushCharacter = document.getElementById("pushCharacter");
const world = document.querySelector(".world");

const introTexts = world.querySelectorAll(
    ".name, .profession, .tagline, .side-text, header, footer"
);

const introAssets = [
    "images/valeria-push-recovery.gif",
    "images/valeria-effort.png",
    "images/valeria-walk-right.gif",
    "images/valeria-idle-animated.gif"
];

introAssets.forEach(src => {
    const img = new Image();
    img.src = src;
});

function finishEntrance() {

    loader.style.display = "none";
    loader.setAttribute("aria-hidden", "true");

    pushCharacter.style.display = "none";

    character.src = idleImage.src;
    character.classList.add("idle");
    character.style.visibility = "visible";

    world.classList.add("intro-start");

    world.inert = false;

}

function startEntrance() {

    if (reducedMotion || typeof gsap === "undefined") {
        finishEntrance();
        return;
    }

    const stage = character.parentElement;
    const rect = stage.getBoundingClientRect();

    const height = rect.height;
    const center = rect.left + rect.width / 2;

    const motion = {
        wall: window.innerWidth
    };

    character.style.visibility = "hidden";

    world.inert = true;

    gsap.set(introTexts, {
        opacity: 0
    });

    pushCharacter.src = "images/valeria-effort.png";

    gsap.set(pushCharacter, {
        height: height,
        top: rect.top,
        left: window.innerWidth,
        xPercent: -10,
        autoAlpha: 1,
        scaleX: 1,
        scaleY: 1,
        transformOrigin: "10% 70%"
    });

    function moveWall() {

        gsap.set(loader, {
            x: motion.wall - window.innerWidth
        });

        gsap.set(pushCharacter, {
            left: motion.wall
        });

    }

    const timeline = gsap.timeline();

    // LA PARED OFRECE RESISTENCIA

    timeline.to(motion, {
        wall: window.innerWidth * .72,
        duration: 1.1,
        ease: "power1.in",
        onUpdate: moveWall
    });

    timeline.to(pushCharacter, {
        scaleX: .96,
        scaleY: 1.025,
        duration: .12,
        repeat: 5,
        yoyo: true
    }, 0);

    // EMPIEZA A EMPUJAR

    timeline.call(() => {
        pushCharacter.src =
            "images/valeria-push-recovery.gif";
    });

    timeline.to(motion, {
        wall: window.innerWidth * .58,
        duration: .8,
        ease: "power2.out",
        onUpdate: moveWall
    });

    // ULTIMO ESFUERZO

    timeline.to(motion, {
        wall: 0,
        duration: 1.5,
        ease: "power2.inOut",
        onUpdate: moveWall
    });

    // RECUPERA EL ALIENTO

    timeline.to(pushCharacter, {
        duration: .7
    });

    // SE GIRA Y CAMINA HACIA EL CENTRO

    timeline.call(() => {

        const position =
            pushCharacter.getBoundingClientRect();

        const currentCenter =
            position.left + position.width / 2;

        pushCharacter.src = "images/valeria-walk-right.gif";

        gsap.set(pushCharacter, {
            left: currentCenter,
            xPercent: -50,
            scaleX: 1,
            scaleY: 1,
            transformOrigin: "center center"
        });

        loader.style.display = "none";

    });

    timeline.to(pushCharacter, {
    left: center,
    duration: 2.8,
    ease: "none"
});

    // LLEGA AL CENTRO

    timeline.call(() => {

        pushCharacter.src = idleImage.src;

        gsap.set(pushCharacter, {
            scaleX: 1
        });

        character.src = idleImage.src;
        character.classList.add("idle");

        world.classList.add("intro-start");

    });

    // TRANSICION SUAVE AL HERO

    timeline.to(pushCharacter, {
        opacity: 0,
        duration: .35
    });

    timeline.call(() => {

        finishEntrance();

    });

    // APARECEN LOS TITULOS Y BOTONES

    timeline.fromTo(introTexts, {
        opacity: 0,
        y: 20
    }, {
        opacity: 1,
        y: 0,
        duration: .7,
        stagger: .13,
        ease: "power2.out"
    });

}

const loading = setInterval(() => {

    progress += Math.floor(Math.random() * 8) + 3;

    if (progress >= 100) {

        progress = 100;

        clearInterval(loading);

        setTimeout(startEntrance, 350);

    }

    counter.textContent = progress + "%";

}, 65);

// ESTRELLAS ANIMADAS

for (let i = 0; i < 65; i++) {

    const star = document.createElement("span");

    star.classList.add("star");

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    stars.appendChild(star);

}

// REACCIONES DEL PERSONAJE

const messages = [
    "¡Hola! ¿Creamos tu próxima web?",
    "Tu negocio merece una web única.",
    "Transformemos tus ideas en realidad.",
    "¡Descubre lo que puedo crear para ti!",
    "¿Tienes un proyecto? ¡Hablemos!"
];

let messageIndex = 0;

function showMessage(message) {

    clearTimeout(speechTimer);

    speech.textContent = message;

    speech.classList.add("visible");

    speechTimer = setTimeout(() => {

        speech.classList.remove("visible");

    }, 3000);

}

let isWaving = false;

const waveImage = new Image();
waveImage.src = "images/valeria-wave.gif";

function interactWithCharacter() {

    if (isWaving) return;

    showMessage(messages[messageIndex]);

    messageIndex =
        (messageIndex + 1) % messages.length;

    if (reducedMotion) return;

    isWaving = true;

    character.src = waveImage.src;

    setTimeout(() => {

        character.src = idleImage.src;

        isWaving = false;

    }, 2500);

}

character.addEventListener(
    "click",
    interactWithCharacter
);

    showMessage(messages[messageIndex]);

    messageIndex =
        (messageIndex + 1) % messages.length;

    if (!reducedMotion) {

        character.animate([
            { transform: "translateY(0)" },
            { transform: "translateY(-18px)" },
            { transform: "translateY(0)" }
        ], {
            duration: 500,
            easing: "ease-in-out"
        });

    }




character.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        interactWithCharacter();

    }

});

character.addEventListener("mouseenter", () => {

    showMessage("¡Hey! Haz clic en mí ✦");

});

// PARALLAX DEL FONDO

const clouds = document.querySelectorAll(".cloud");

if (!reducedMotion) {

    document.addEventListener("mousemove", event => {

        const x =
            event.clientX / window.innerWidth - 0.5;

        const y =
            event.clientY / window.innerHeight - 0.5;

        clouds.forEach((cloud, index) => {

            const speed = (index + 1) * 8;

            cloud.style.marginLeft =
                x * speed + "px";

            cloud.style.marginTop =
                y * speed + "px";

        });

        stars.style.transform =
            `translate(${x * 15}px, ${y * 15}px)`;

    });

}

// ABRIR VENTANAS

document.querySelectorAll("[data-panel]").forEach(button => {

    button.addEventListener("click", () => {

        const panel = document.getElementById(
            button.dataset.panel
        );

        if (!panel || panel === activePanel) return;

if (activePanel) {
    activePanel.classList.remove("active");
    activePanel.setAttribute("aria-hidden", "true");
} else {
    previousFocus = button;
}

        panel.classList.add("active");

        panel.setAttribute("aria-hidden", "false");

        activePanel = panel;

        document.querySelector(".world").inert = true;

        document.body.style.overflow = "hidden";

        panel.querySelector(".close-panel").focus();

    });

});

// CERRAR VENTANAS

function closePanel() {

    if (!activePanel) return;

    activePanel.classList.remove("active");

    activePanel.setAttribute("aria-hidden", "true");

    activePanel = null;

    document.querySelector(".world").inert = false;

    document.body.style.overflow = "";

    if (previousFocus) previousFocus.focus();

}

document.querySelectorAll(".close-panel").forEach(button => {

    button.addEventListener("click", closePanel);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closePanel();

    }

});

// ALTERNATIVA SI NO CARGA EL GIF

character.addEventListener("error", () => {

    if (!character.dataset.fallback) {

        character.dataset.fallback = "true";

        character.src = "images/valeria-character.png";

    }

});

if (reducedMotion) {

    character.src = "images/valeria-character.png";

}
// PERSONAJE EN REPOSO

const idleImage = new Image();
idleImage.src = reducedMotion
    ? "images/valeria-idle.png"
    : "images/valeria-idle-animated.gif";


// OJOS INTERACTIVOS

const eyeLayer = document.createElementNS(
    "http://www.w3.org/2000/svg", "svg"
);

eyeLayer.setAttribute("viewBox", "0 0 1024 1536");
eyeLayer.classList.add("eye-layer");

eyeLayer.innerHTML = `
    <defs>
        <clipPath id="leftEyeClip">
            <path d="M420 150 Q434 133 451 148
                     Q441 169 420 150 Z"/>
        </clipPath>

        <clipPath id="rightEyeClip">
            <path d="M487 143 Q505 125 526 139
                     Q509 162 487 143 Z"/>
        </clipPath>
    </defs>

    <g clip-path="url(#leftEyeClip)">
        <rect x="415" y="130" width="42"
              height="40" fill="#fff5e9"/>

        <g class="pupil">
            <circle cx="438" cy="150" r="10" fill="#80502f"/>
            <circle cx="438" cy="150" r="6" fill="#211713"/>
            <circle cx="435" cy="146" r="2.5" fill="white"/>
        </g>

        <rect class="eyelid" x="415" y="130"
              width="42" height="40" fill="#edab82"/>
    </g>

    <g clip-path="url(#rightEyeClip)">
        <rect x="482" y="123" width="50"
              height="42" fill="#fff5e9"/>

        <g class="pupil">
            <circle cx="507" cy="142" r="11" fill="#80502f"/>
            <circle cx="507" cy="142" r="6.5" fill="#211713"/>
            <circle cx="504" cy="138" r="2.5" fill="white"/>
        </g>

        <rect class="eyelid" x="482" y="123"
              width="50" height="42" fill="#edab82"/>
    </g>
`;

character.parentElement.appendChild(eyeLayer);

  function positionEyes() {

    const width = character.offsetWidth;
    const height = character.offsetHeight;

    eyeLayer.style.width = width + "px";
    eyeLayer.style.height = height + "px";

    eyeLayer.style.left = character.offsetLeft + "px";
    eyeLayer.style.top = character.offsetTop + "px";

    eyeLayer.style.transformOrigin = "bottom center";
    eyeLayer.style.scale = getComputedStyle(character).scale;
eyeLayer.style.rotate = getComputedStyle(character).rotate;

    eyeLayer.style.opacity =
        character.classList.contains("idle") &&
        character.complete &&
        character.naturalWidth > 0 ? "1" : "0";

    requestAnimationFrame(positionEyes);

}

positionEyes();

// SEGUIMIENTO DEL RATON

const pupils = eyeLayer.querySelectorAll(".pupil");

document.addEventListener("pointermove", event => {

    if (reducedMotion) return;

    const rect = character.getBoundingClientRect();

    const x = Math.max(-1, Math.min(1,
        (event.clientX - rect.left - rect.width / 2)
        / (window.innerWidth / 2)
    ));

    const y = Math.max(-1, Math.min(1,
        (event.clientY - rect.top - rect.height * .1)
        / (window.innerHeight / 2)
    ));

    pupils.forEach(pupil => {

        pupil.setAttribute(
            "transform",
            `translate(${x * 5}, ${y * 3})`
        );

    });

});

// PARPADEO AUTOMATICO

function blink() {

    eyeLayer.classList.add("blink");

    setTimeout(() => {

        eyeLayer.classList.remove("blink");

    }, 140);

    setTimeout(blink, 2500 + Math.random() * 3500);

}

if (!reducedMotion) {
    setTimeout(blink, 3000);
}// LUCIÉRNAGAS INTERACTIVAS

const forest = document.querySelector(".world");

for (let i = 0; i < 30; i++) {

    const firefly = document.createElement("span");

    firefly.className = "firefly";

    firefly.style.left = Math.random() * 100 + "%";
    firefly.style.top = 30 + Math.random() * 65 + "%";

    firefly.style.setProperty(
        "--duration",
        5 + Math.random() * 10 + "s"
    );

    firefly.style.animationDelay =
        -Math.random() * 10 + "s";

    forest.appendChild(firefly);

    if (!reducedMotion) {

        document.addEventListener("pointermove", event => {

            const x = event.clientX / innerWidth - .5;
            const y = event.clientY / innerHeight - .5;

            firefly.style.translate =
                `${x * 40}px ${y * 30}px`;

        });

    }

}// REACCION CORPORAL AL CURSOR

const characterStage = character.parentElement;

document.addEventListener("pointermove", event => {

    if (reducedMotion) return;

    if (!character.classList.contains("idle")) return;

    const x = event.clientX / window.innerWidth - .5;

    characterStage.style.setProperty(
        "--stage-rotation",
        `${x * 4}deg`
    );

});

document.addEventListener("pointerleave", () => {

    characterStage.style.setProperty(
        "--stage-rotation",
        "0deg"
    );

});// GALERÍA INTERACTIVA DE PROYECTOS

const projectGallery = document.getElementById("projectGallery");
const galleryToggle = document.getElementById("galleryToggle");
const projectCards = document.querySelectorAll(".gallery-project");

galleryToggle.addEventListener("click", () => {

    const isRandom = projectGallery.classList.toggle("random");

    galleryToggle.setAttribute("aria-pressed", isRandom);

});

document.getElementById("proyectos").addEventListener("pointermove", event => {

    if (reducedMotion || window.innerWidth <= 768) return;

    const x = event.clientX / window.innerWidth - .5;
    const y = event.clientY / window.innerHeight - .5;

    projectCards.forEach((card, index) => {

        const speed = 25 + index * 15;

        card.style.translate =
            `${x * speed}px ${y * speed * .4}px`;

    });

});

document.getElementById("proyectos").addEventListener("pointerleave", () => {

    projectCards.forEach(card => {

        card.style.translate = "0px 0px";

    });

});
/* INTERACCIÓN DE SERVICIOS EN MÓVILES */

const touchServices = document.querySelectorAll(".service-item");

touchServices.forEach(item => {

    item.addEventListener("click", () => {

        if (!window.matchMedia(
            "(hover: none) and (pointer: coarse)"
        ).matches) return;

        const wasActive = item.classList.contains("touch-active");

        touchServices.forEach(service => {
            service.classList.remove("touch-active");
        });

        if (!wasActive) {
            item.classList.add("touch-active");
        }

    });

});