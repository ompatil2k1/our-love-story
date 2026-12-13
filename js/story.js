
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        const timeline = document.getElementById("storyTimeline");

        if (!timeline) return;

        const chapters = [
            ...timeline.querySelectorAll(".timeline-item")
        ];

        chapters.forEach((chapter, index) => {
            chapter.style.setProperty("--chapter-index", index);

            const card = chapter.querySelector(".timeline-card");
            const title = chapter.querySelector("h3");

            if (!card) return;

            card.setAttribute("tabindex", "0");

            if (title) {
                card.setAttribute(
                    "aria-label",
                    `Story chapter ${index + 1}: ${title.textContent}`
                );
            }

            const image = card.querySelector("img");

            if (image) {
                image.loading = "lazy";
                image.decoding = "async";
            }

            card.addEventListener("click", event => {
                if (event.target.closest("a, button")) return;

                card.classList.toggle("chapter-active");
            });

            card.addEventListener("keydown", event => {
                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {
                    event.preventDefault();
                    card.classList.toggle("chapter-active");
                }
            });
        });

        const episodeCards = document.querySelectorAll(
            ".episode-card"
        );

        episodeCards.forEach((card, index) => {
            card.style.setProperty("--episode-index", index);
        });

        window.LoveStory = {
            chapters,

            scrollToChapter(index) {
                const chapter = chapters[index];

                if (!chapter) return;

                chapter.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            },

            getChapterCount() {
                return chapters.length;
            }
        };
    });
})();
