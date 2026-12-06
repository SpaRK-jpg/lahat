"use strict";

/* =========================================
   ELEMENT REFERENCES
========================================= */

const messageButton = document.getElementById("message-button");
const initialView = document.getElementById("initial-view");
const letterView = document.getElementById("letter-view");
const typewriterText = document.getElementById("typewriter-text");
const signature = document.getElementById("signature");
const cursor = document.getElementById("cursor");
const paperSheet = document.getElementById("paper-sheet");
const ambientEffects = document.getElementById("ambient-effects");
const roseStage = document.querySelector(".rose-stage");
const letterSong = document.getElementById("letter-song");

/* =========================================
   LETTER MESSAGE
========================================= */

const messageToType = `Hindi ko alam kung saan ako dapat magsimula. Hilig ko ang pagsusulat o ang paglikha, pero hindi sa ganitong klase ng paraan. Kadalasan, patungkol lang ito sa mga bagay na aking napagmamasdan, naririnig, at mga bagay na hindi ko nauunawaan. Aminado akong hindi ako magaling sa pagpapahayag ng sarili kong nararamdaman, pero sa pagkakataong ito, gusto kong subukan.

Alam kong may mga pagkakataong nahihirapan ka sa sitwasyong kinalalagyan mo, sa mga emosyong hindi mo makontrol. Marahil ay hindi mo rin alam kung paano ipapaliwanag ang mga ito, pero huwag mo sanang isipin na kailangan mong harapin ang lahat nang mag isa. Nandito ako palagi, sa mga araw na hindi magaan, lalo na sa mga panahong napakagulo ng lahat.

Maaaring hindi ko kayang ayusin ang lahat ng bagay na nagpapabigat sa'yo, at maaaring hindi ko rin alam ang mga tamang salitang kailangan mong marinig. Pero puwede akong makinig, umunawa, at manatili sa tabi mo. Hindi mo kailangang laging magpakatatag. Puwede kang mapagod, umiyak, at magpahinga sa mga panahong napakabigat na.

Gusto kong makilala ang bawat bahagi mo hindi lamang ang mga bersiyong masaya at madaling mahalin, pati na rin ang mga bahaging ikaw mismo ay nahihirapang unawain. Hindi dahil inaasahan kong magiging madali ang lahat, kundi dahil gusto kong patuloy kang makilala sa bawat pagbabagong pagdaraanan mo.

Hindi ko ipinapangakong magiging perpekto ako o lagi kong malalaman kung paano ka tutulungan. Ngunit nangangako akong patuloy na matututo at makikinig. Gusto ko lamang na maramdaman mong may kasama ka habang hinaharap mo ang mga ito, at mayroon kang ako na puwede mong takbuhan kapag napakabigat na ng mundo.

Mamahalin kita palagi sa kahit anong bersyon at sitwasyon.`;

/* =========================================
   TYPEWRITER SETTINGS
========================================= */

const typingSpeed = 45;
let typeIndex = 0;
let typingStarted = false;
let typingTimer = null;

/* =========================================
   AUTOMATIC LETTER FONT SIZE
========================================= */

function adjustLetterSize() {
    const length = messageToType.length;
    const isMobile = window.innerWidth <= 760;

    let fontSize;

    if (length < 600) {
        fontSize = 1.5;
    } else if (length < 1200) {
        fontSize = 1.35;
    } else if (length < 2000) {
        fontSize = 1.2;
    } else if (length < 3000) {
        fontSize = 1.1;
    } else {
        fontSize = 1.06;
    }

    if (isMobile) {
        fontSize -= 0.08;
    }

    typewriterText.style.fontSize = `${fontSize}rem`;
}

window.addEventListener("resize", () => {
    if (typingStarted) {
        adjustLetterSize();
    }
});

/* =========================================
   TYPEWRITER EFFECT
========================================= */

function typeWriterEffect() {
    if (typeIndex < messageToType.length) {
        const character = messageToType.charAt(typeIndex);

        typewriterText.textContent += character;
        typeIndex++;

        let delay = typingSpeed;

        if ([".", "!", "?", ","].includes(character)) {
            delay = typingSpeed * 5;
        }

        if (character === "\n") {
            delay = typingSpeed * 3;
        }

        typingTimer = window.setTimeout(typeWriterEffect, delay);
    } else {
        cursor.style.display = "none";
        signature.classList.add("visible");

        if (paperSheet) {
            paperSheet.classList.add("paper-finished");
        }

        if (roseStage) {
            roseStage.classList.remove("rose-typing");
            roseStage.classList.add("rose-finished");
        }
    }
}

/* =========================================
   AMBIENT EFFECT GENERATOR
========================================= */

function createAmbientEffects() {
    if (!ambientEffects) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    /* A few petals keep the scene alive without competing with the letter. */
    const petalCount = 4;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement("span");
        petal.className = "rose-petal";

        petal.style.setProperty("--petal-left", Math.random() * 100 + "%");
        petal.style.setProperty("--petal-size", (10 + Math.random() * 12) + "px");
        petal.style.setProperty("--petal-duration", (16 + Math.random() * 12) + "s");
        petal.style.setProperty("--petal-delay", (-Math.random() * 25) + "s");

        ambientEffects.appendChild(petal);
    }

    /* SMALL GLOWING PARTICLES */
    const particleCount = 10;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");
        particle.className = "glow-particle";

        particle.style.setProperty("--particle-left", Math.random() * 100 + "%");
        particle.style.setProperty("--particle-top", Math.random() * 100 + "%");
        particle.style.setProperty("--particle-size", (1 + Math.random() * 3) + "px");
        particle.style.setProperty("--particle-duration", (6 + Math.random() * 8) + "s");
        particle.style.setProperty("--particle-delay", (-Math.random() * 12) + "s");

        ambientEffects.appendChild(particle);
    }

    /* OCCASIONAL PINK SPARKLES */
    const sparkleCount = 2;

    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement("span");
        sparkle.className = "pink-sparkle";

        sparkle.style.setProperty("--sparkle-left", (10 + Math.random() * 80) + "%");
        sparkle.style.setProperty("--sparkle-top", (10 + Math.random() * 75) + "%");
        sparkle.style.setProperty("--sparkle-duration", (6 + Math.random() * 7) + "s");
        sparkle.style.setProperty("--sparkle-delay", (-Math.random() * 12) + "s");

        ambientEffects.appendChild(sparkle);
    }
}

createAmbientEffects();

/* =========================================
   OPEN ENVELOPE
========================================= */

messageButton.addEventListener("click", () => {
    if (typingStarted) return;

    typingStarted = true;
    adjustLetterSize();

    // Start the local audio file directly from the envelope tap.
    if (letterSong) {
        letterSong.currentTime = 0;
        letterSong.play().catch(() => {});
    }

    if (roseStage) {
        roseStage.classList.add("rose-typing");
    }

    messageButton.classList.add("opening");

    window.setTimeout(() => {
        initialView.style.opacity = "0";
    }, 950);

    window.setTimeout(() => {
        initialView.style.display = "none";
        letterView.style.display = "block";

        requestAnimationFrame(() => {
            letterView.style.opacity = "1";

            window.setTimeout(() => {
                typeWriterEffect();
            }, 600);
        });
    }, 1750);
});


