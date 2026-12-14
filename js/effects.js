
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        initializeFloatingHearts();
        initializeStars();
        initializeGlowEffects();
    });

    function initializeFloatingHearts() {
        const container = document.querySelector(".floating-hearts");

        if (!container) return;

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            return;
        }

        const heartSymbols = ["♥", "♡", "❤"];

        const heartCount = window.innerWidth < 768 ? 8 : 16;

        for (let i = 0; i < heartCount; i++) {
            const heart = document.createElement("span");

            heart.className = "floating-heart";
            heart.textContent =
                heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

            heart.style.left = `${Math.random() * 100}%`;
            heart.style.animationDelay = `${Math.random() * 12}s`;
            heart.style.animationDuration = `${10 + Math.random() * 12}s`;
            heart.style.fontSize = `${12 + Math.random() * 16}px`;
            heart.style.opacity = `${0.15 + Math.random() * 0.3}`;

            container.appendChild(heart);
        }
    }

    function initializeStars() {
        const container = document.querySelector(".stars");

        if (!container) return;

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            return;
        }

        const starCount = window.innerWidth < 768 ? 35 : 65;

        for (let i = 0; i < starCount; i++) {
            const star = document.createElement("span");

            star.className = "twinkle-star";

            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 4}s`;
            star.style.animationDuration = `${2 + Math.random() * 4}s`;
            star.style.width = `${1 + Math.random() * 3}px`;
            star.style.height = star.style.width;

            container.appendChild(star);
        }
    }

    function initializeGlowEffects() {
        const orbs = document.querySelectorAll(".glow-orb");

        orbs.forEach((orb, index) => {
            orb.style.setProperty("--orb-index", index);

            if (window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches) {
                orb.style.animation = "none";
            }
        });
    }

    function createHearts(count = 15) {
        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            return;
        }

        const heartSymbols = ["♥", "♡", "💗", "❤"];

        for (let i = 0; i < count; i++) {
            const heart = document.createElement("span");

            heart.className = "celebration-heart-particle";

            heart.textContent =
                heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.animationDelay = `${Math.random() * 2}s`;
            heart.style.animationDuration = `${3 + Math.random() * 3}s`;
            heart.style.fontSize = `${15 + Math.random() * 20}px`;

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 7000);
        }
    }

    function createSparkles(count = 20) {
        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            return;
        }

        for (let i = 0; i < count; i++) {
            const sparkle = document.createElement("span");

            sparkle.className = "celebration-sparkle";

            sparkle.textContent = "✦";
            sparkle.style.left = `${Math.random() * 100}vw`;
            sparkle.style.top = `${Math.random() * 100}vh`;
            sparkle.style.animationDelay = `${Math.random() * 2}s`;

            document.body.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 4000);
        }
    }

    // A single effect channel lets the newest interaction replace the previous cue.
    const generalChannel = new Audio();
    const amplifiedChannels = new WeakMap();
    let audioContext;
    let channel;
    let timer;
    let sequence = 0;

    function stopAll() {
        ++sequence;
        clearTimeout(timer);
        channel?.pause();
    }

    async function play(id) {
        const cue = window.LoveData?.getSound(id);
        if (!cue) return;
        stopAll();
        const current = sequence;
        channel = document.getElementById(id + "Sound") || generalChannel;
        if (channel.getAttribute("src") !== cue.file) channel.src = cue.file;
        channel.currentTime = 0;
        if (cue.volume > 1 && window.AudioContext) {
            try {
                audioContext ||= new AudioContext();
                let gain = amplifiedChannels.get(channel);
                if (!gain) {
                    const source = audioContext.createMediaElementSource(channel);
                    gain = audioContext.createGain();
                    source.connect(gain);
                    gain.connect(audioContext.destination);
                    amplifiedChannels.set(channel, gain);
                }
                gain.gain.value = cue.volume;
                channel.volume = 1;
                audioContext.resume();
            } catch (error) {
                channel.volume = 1;
            }
        } else {
            channel.volume = cue.volume;
        }
        channel.loop = false;
        try {
            await channel.play();
            if (current === sequence && cue.seconds) {
                timer = setTimeout(stopAll, cue.seconds * 1000);
            }
            return true;
        } catch (error) {
            return current === sequence && error.name === "NotAllowedError" ? false : undefined;
        }
    }

    window.addEventListener("pagehide", stopAll);
    window.LoveEffects = {
        play,
        stopAll,
        createHearts,
        createSparkles
    };
})();
