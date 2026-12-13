
/* =========================================================
   OUR LOVE STORY — PROPOSAL PAGE
   File: js/proposal.js
   ========================================================= */

(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", initializeProposal);

    function initializeProposal() {
        const startButton = document.getElementById("startProposal");
        const proposalMessage = document.getElementById("proposalMessage");
        if (!startButton) return;

        const heartbeat = document.getElementById("heartbeatSound");
        const cue = window.LoveData?.getSound("heartbeat");
        if (heartbeat && cue) {
            heartbeat.preload = "auto";
            heartbeat.src = cue.file;
        }

        function playHeartbeat() {
            if (heartbeat && !heartbeat.paused) return;
            const music = document.getElementById("backgroundMusic");
            if (music && heartbeat) {
                // Give the heartbeat the opening solo, including on phones with fixed media volume.
                music.muted = true;
                const restore = () => {
                    music.muted = false;
                    heartbeat.removeEventListener("pause", restore);
                    heartbeat.removeEventListener("error", restore);
                };
                heartbeat.addEventListener("pause", restore);
                heartbeat.addEventListener("error", restore);
                window.LoveEffects.play("heartbeat").then(played => {
                    if (!played) restore();
                });
            } else {
                window.LoveEffects?.play("heartbeat");
            }
        }

        let started = false;

        startButton.addEventListener("click", async () => {
            playHeartbeat();
            if (started) return;

            started = true;
            startButton.disabled = true;
            startButton.textContent = "A moment from my heart... ♥";

            window.LoveMusic?.startSong();

            document.body.classList.add("proposal-started");

            await new Promise(resolve => setTimeout(resolve, 700));

            if (proposalMessage) {
                proposalMessage.classList.add("proposal-revealed");

                proposalMessage.scrollIntoView({
                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches ? "auto" : "smooth",
                    block: "start"
                });
            }

            startButton.textContent = "With all my love ❤️";
            startButton.disabled = false;
        });

        // Reveal proposal sections as they enter the viewport.
        const sections = document.querySelectorAll(
            ".proposal-letter, .proposal-moment-content"
        );

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("visible");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.2 }
            );

            sections.forEach(section => observer.observe(section));
        } else {
            sections.forEach(section => {
                section.classList.add("visible");
            });
        }
    }
})();
