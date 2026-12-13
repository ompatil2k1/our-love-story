
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        document.body.classList.add("page-loaded");

        initializeCurrentYear();
        initializeExternalLinks();
        initializeImageFallbacks();
        initializeImageZoom();
        initializeBackToTop();
    });

    function initializeCurrentYear() {
        const yearElements = document.querySelectorAll(
            "[data-current-year]"
        );

        yearElements.forEach(element => {
            element.textContent = new Date().getFullYear();
        });
    }

    function initializeExternalLinks() {
        document.querySelectorAll('a[href^="http"]').forEach(link => {
            if (link.hostname !== window.location.hostname) {
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            }
        });
    }

    function initializeImageFallbacks() {
        document.querySelectorAll("img").forEach(image => {
            image.addEventListener("error", () => {
                image.classList.add("image-error");
                image.setAttribute("data-image-error", "true");
            }, { once: true });
        });
    }

    function initializeImageZoom() {
        const images = [...document.querySelectorAll("main img[alt]:not([alt=''])")]
            .filter(image => !image.closest("[data-lightbox]"));
        if (!images.length) return;

        const dialog = document.createElement("dialog");
        const preview = document.createElement("img");
        const close = document.createElement("button");
        dialog.className = "image-zoom-overlay";
        dialog.setAttribute("aria-label", "Enlarged photograph");
        close.type = "button";
        close.textContent = "×";
        close.setAttribute("aria-label", "Close photograph");
        dialog.append(preview, close);
        document.body.append(dialog);
        let opener;

        for (const image of images) {
            image.tabIndex = 0;
            image.setAttribute("role", "button");
            image.setAttribute("aria-label", "Enlarge " + image.alt);
            image.setAttribute("aria-haspopup", "dialog");

            function open(event) {
                event.stopPropagation();
                opener = image;
                preview.src = image.currentSrc || image.src;
                preview.alt = image.alt;
                dialog.showModal();
            }
            image.addEventListener("click", open);
            image.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    open(event);
                }
            });
        }
        dialog.addEventListener("click", () => dialog.close());
        dialog.addEventListener("close", () => {
            if (dialog.open) return;
            window.LoveEffects?.play("click");
            preview.removeAttribute("src");
            opener?.focus({ preventScroll: true });
        });
    }

    function initializeBackToTop() {
        const button = document.getElementById("backToTop");

        if (!button) return;

        const updateButton = () => {
            button.hidden = window.scrollY < 400;
        };

        window.addEventListener("scroll", updateButton, {
            passive: true
        });

        button.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        updateButton();
    }
})();
