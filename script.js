const cardData = [
    {
        poem:
`Aunque los hilos se rompan y el cuerpo ya no pueda más,
el mensaje de mi Hierophant nunca quedará atrás.
No llores mi partida, pues mi espíritu en ti se siente;
el valor que sembramos florece eternamente.
"Incluso en la soledad, el vínculo es infinito".`,
        img: "kakyoin.jpg",
        enter: "kakyoin.mp3",
        exit: "kakyoinend.mp3"
    },
    {
        poem:
`El mundo puede detenerse bajo un peso de acero,
pero yo sigo caminando, siendo mi propio sendero.
Acepta el dolor, guárdalo bajo el ala de tu gorra,
y avanza con pasos que el destino nunca borra.
"Yare yare daze... no te detengas ahora".`,
        img: "jotaro.jpg",
        enter: "jotaro.mp3",
        exit: "jotaroend.mp3"
    },
    {
        poem:
`Cuando mis piernas fallaron, aprendí a mirar al cielo,
buscando en la rotación el fin de todo mi duelo.
Que Tusk te enseñe que incluso desde el suelo frío,
puedes alcanzar las estrellas y cruzar cualquier río.
"Solo un paso más, ese es el verdadero milagro".`,
        img: "tusk.jpg",
        enter: "tusk.mp3",
        exit: "tuskend.mp3"
    },
    {
        poem:
`He visto caer a hermanos y mi armadura se ha quebrado,
pero el Silver Chariot jamás se ha retirado.
Si una puerta se cierra, mi florete abre otro camino;
la nobleza de seguir es lo que forja el destino.
"¡Hacia adelante, con el corazón en alto!".`,
        img: "chariot.jpg",
        enter: "chariot.mp3",
        exit: "chariotend.mp3"
    }
];

let exitAudio = null;
let jojoActivated = false;

function login() {
    const user = document.getElementById("user").value.toLowerCase();
    const pass = document.getElementById("pass").value.toLowerCase();

    if (user === "tonta" && pass === "ayayay") {
        hide("login-screen");
        show("welcome-step");
    } else {
        document.getElementById("login-msg").textContent =
            "Yare yare… intenta otra vez 💕";
    }
}

function showMainContent() {
    document.getElementById("bg-music").play();
    hide("welcome-step");
    show("main-content");
}

function activateJojoEffects() {
    if (jojoActivated) return;
    jojoActivated = true;

    document.getElementById("sfx").play();
    show("beginning");
    show("cards-panel");
    show("btn-final");

    spawnMenacing();
}

function openCard(i) {
    const data = cardData[i];

    document.getElementById("modal-img").src = data.img;
    document.getElementById("modal-poem").textContent = data.poem;

    new Audio(data.enter).play();
    exitAudio = new Audio(data.exit);

    show("modal");
}

function closeCard() {
    if (exitAudio) exitAudio.play();
    hide("modal");
}

function spawnMenacing() {
    const symbols = ["ゴゴゴ", "ドドド"];

    for (let i = 0; i < 18; i++) {
        const span = document.createElement("span");
        span.className = "menacing";
        span.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        span.style.left = Math.random() * 100 + "vw";
        span.style.fontSize = (1.2 + Math.random() * 1.5) + "rem";
        span.style.animationDuration = (6 + Math.random() * 6) + "s";

        document.body.appendChild(span);
    }
}

function showFinalMessage() {
    new Audio("bye.mp3").play();

    document.getElementById("final-text").textContent =
`El hambre de gloria me llevó a lo más alto de la montaña,
pero entiendo que cada era tiene su propia hazaña.
Mi Scary Monsters ruge por última vez al viento,
no con furia, sino con un extraño y noble sentimiento.

Te dejo el mundo a tus pies, libre de mi ambición,
pues has demostrado tener una mayor determinación.
Que el destino te trate con la grandeza de un rey,
y que tu camino sea ley, como la mía alguna vez lo fue.

Cabalga hacia tu horizonte, sin mirar lo que queda atrás,
devora tus miedos y no te detengas jamás.
Me despido con orgullo, viendo tu luz brillar,
porque solo los mejores saben cuándo hay que soltar.

"¡USHAAA! Que el mundo sea tuyo, ahora y siempre."`;

    show("new-year-msg");
}

/* Helpers */
function hide(id) {
    document.getElementById(id).classList.add("hidden");
}

function show(id) {
    document.getElementById(id).classList.remove("hidden");
}
