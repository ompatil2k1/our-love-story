
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        const dreamsGrid = document.getElementById("dreamsGrid");

        if (!dreamsGrid) return;

        const dreamCards = dreamsGrid.querySelectorAll(".dream-card");

        dreamCards.forEach((card, index) => {
            card.style.setProperty("--dream-index", index);

            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "button");

            const title = card.querySelector("h3");

            card.setAttribute(
                "aria-label",
                title
                    ? `Dream: ${title.textContent}`
                    : `Dream ${index + 1}`
            );

            function toggleDream() {
                const isActive = card.classList.toggle("dream-active");

                card.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            }

            card.addEventListener("click", event => {
                if (event.target.closest("a, button")) return;
                toggleDream();
            });

            card.addEventListener("keydown", event => {
                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {
                    event.preventDefault();
                    toggleDream();
                }
            });
        });

        const dreamImages = dreamsGrid.querySelectorAll("img");

        dreamImages.forEach(image => {
            image.loading = "lazy";
            image.decoding = "async";
        });

        // Expose a simple helper for other scripts.
        window.LoveDreams = {
            cards: dreamCards,

            reset() {
                dreamCards.forEach(card => {
                    card.classList.remove("dream-active");
                    card.setAttribute("aria-pressed", "false");
                });
            }
        };
    });
})();
