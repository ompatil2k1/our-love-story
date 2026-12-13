
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        const loveLetter = document.getElementById("loveLetter");
        const poemsGrid = document.getElementById("poemsGrid");

        initializePoems();
        initializeLetter();

        function initializePoems() {
            if (!poemsGrid) return;

            const poems = poemsGrid.querySelectorAll(".poem-card");

            poems.forEach((poem, index) => {
                poem.style.setProperty("--poem-index", index);

                poem.setAttribute("tabindex", "0");

                const title = poem.querySelector("h3");

                poem.setAttribute(
                    "aria-label",
                    title
                        ? `Read poem: ${title.textContent}`
                        : `Poem ${index + 1}`
                );

                function togglePoem() {
                    poem.classList.toggle("poem-active");
                }

                poem.addEventListener("click", event => {
                    if (event.target.closest("a, button")) return;
                    togglePoem();
                });

                poem.addEventListener("keydown", event => {
                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {
                        event.preventDefault();
                        togglePoem();
                    }
                });
            });
        }

        function initializeLetter() {
            if (!loveLetter) return;

            const paragraphs = loveLetter.querySelectorAll("p");

            paragraphs.forEach((paragraph, index) => {
                paragraph.style.setProperty(
                    "--letter-line-index",
                    index
                );
            });
        }

        function getTextToCopy(element) {
            if (!element) return "";

            return element.innerText.trim();
        }

        async function copyText(text) {
            if (!text) return false;

            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (error) {
                console.warn("Clipboard access unavailable:", error);
                return false;
            }
        }

        // Optional helper to add copy buttons in future.
        window.LovePoems = {
            async copyLetter() {
                return copyText(getTextToCopy(loveLetter));
            },

            async copyPoem(index) {
                const poems = poemsGrid?.querySelectorAll(".poem-card");

                if (!poems || !poems[index]) return false;

                return copyText(getTextToCopy(poems[index]));
            }
        };
    });
})();
