
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        initializeScrollReveal();
        initializeSmoothScrolling();
        initializeImageAnimations();
    });

    function initializeScrollReveal() {
        const elements = document.querySelectorAll(
            ".reveal, .fade-in, .slide-up"
        );

        if (!elements.length) return;

        if (
            !("IntersectionObserver" in window) ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            elements.forEach(element => {
                element.classList.add("visible");
            });

            return;
        }

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observerInstance.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        elements.forEach(element => {
            observer.observe(element);
        });
    }

    function initializeSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener("click", event => {
                const targetId = link.getAttribute("href");

                if (!targetId || targetId === "#") return;

                const target = document.querySelector(targetId);

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches ? "auto" : "smooth",
                    block: "start"
                });
            });
        });
    }

    function initializeImageAnimations() {
        const images = document.querySelectorAll(
            ".gallery-item img, .dream-card img, .timeline-card img"
        );

        images.forEach(image => {
            image.addEventListener("load", () => {
                image.classList.add("image-loaded");
            }, { once: true });

            if (image.complete && image.naturalWidth > 0) {
                image.classList.add("image-loaded");
            }
        });
    }
})();
