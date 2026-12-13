
/* =========================================================
   OUR LOVE STORY — MARRY PAGE
   File: js/marry.js
   ========================================================= */

(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", initializeMarry);

    function initializeMarry() {
        const yesButton = document.getElementById("yesButton");
        const noButton = document.getElementById("noButton");

        const marryContent = document.getElementById("marryContent");
        const marryMessage = document.getElementById("marryMessage");
        const marryActions = document.getElementById("marryActions");

        const celebrationSection = document.getElementById(
            "celebrationSection"
        );

        if (!yesButton || !noButton) return;

        let hasAccepted = false;
        let messageIndex = 0;

        const gentleMessages = [
            "Take your time. There is no rush. ❤️",
            "Whatever your answer, I hope you feel loved.",
            "You can think about it. Your feelings matter.",
            "I'm happy you made it this far through our little story."
        ];

        function showMessage(message) {
            if (!marryMessage) return;

            marryMessage.textContent = message;
            marryMessage.classList.add("message-visible");
        }

        function handleNo() {
            if (hasAccepted) return;

            window.LoveMusic?.startSong("mitwaa");
            showMessage(
                gentleMessages[messageIndex % gentleMessages.length]
            );

            messageIndex++;
        }

        function handleYes() {
            if (hasAccepted) return;

            hasAccepted = true;

            yesButton.disabled = true;
            noButton.disabled = true;

            if (marryMessage) {
                marryMessage.textContent = "";
            }

            if (marryContent) {
                marryContent.classList.add("marry-accepted");
            }

            if (marryActions) {
                marryActions.classList.add("actions-hidden");
            }

            window.LoveMusic?.startSong();
            window.LoveEffects?.play("celebration");

            // Reveal the celebration.
            if (celebrationSection) {
                celebrationSection.hidden = false;
                celebrationSection.setAttribute("aria-hidden", "false");
                celebrationSection.classList.add("celebration-active");

                const reduceMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                celebrationSection.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "center"
                });
            }

            // Confetti animation.
            if (window.LoveConfetti) {
                window.LoveConfetti.start();
            }

            // Floating heart animation.
            if (window.LoveEffects) {
                window.LoveEffects.createHearts(30);
            }

            document.body.classList.add("love-celebration");
        }

        yesButton.addEventListener("click", handleYes);
        noButton.addEventListener("click", handleNo);
    }
})();
