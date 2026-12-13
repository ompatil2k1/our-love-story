
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        const galleryGrid = document.getElementById("galleryGrid");
        const galleryFilters = document.getElementById("galleryFilters");

        const lightbox = document.getElementById("lightbox");
        const lightboxImage = document.getElementById("lightboxImage");
        const lightboxCaption = document.getElementById("lightboxCaption");

        const closeButton = document.getElementById("lightboxClose");
        const previousButton = document.getElementById("lightboxPrev");
        const nextButton = document.getElementById("lightboxNext");

        if (!galleryGrid) return;

        const items = [...galleryGrid.querySelectorAll(".gallery-item")];

        for (const item of items) {
            item.tabIndex = 0;
            item.setAttribute("role", "button");
            item.setAttribute("aria-haspopup", "dialog");
            item.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    item.click();
                }
            });
        }

        let visibleItems = items;
        let currentIndex = 0;
        let previousFocus = null;
        let slideshowTimer = null;

        function filterGallery(category) {
            items.forEach(item => {
                const itemCategory = item.dataset.category;

                const visible =
                    category === "all" ||
                    itemCategory === category;

                item.hidden = !visible;
            });

            visibleItems = items.filter(item => !item.hidden);
        }

        function initializeFilters() {
            if (!galleryFilters) return;

            galleryFilters.addEventListener("click", event => {
                const button = event.target.closest("[data-filter]");

                if (!button) return;

                const category = button.dataset.filter;

                galleryFilters.querySelectorAll("[data-filter]")
                    .forEach(filterButton => {
                        filterButton.classList.toggle(
                            "active",
                            filterButton === button
                        );
                    });

                filterGallery(category);
            });
        }

        function getImageData(index) {
            const item = visibleItems[index];

            if (!item) return null;

            const image = item.querySelector("img");
            const caption = item.querySelector("figcaption");

            if (!image) return null;

            return {
                src: image.currentSrc || image.src,
                alt: image.alt || "Gallery photograph",
                caption: caption?.textContent.trim() || image.alt
            };
        }

        function showImage(index) {
            if (!visibleItems.length || !lightbox) return;

            currentIndex =
                (index + visibleItems.length) % visibleItems.length;

            const imageData = getImageData(currentIndex);

            if (!imageData) return;

            lightboxImage.src = imageData.src;
            lightboxImage.alt = imageData.alt;

            if (lightboxCaption) {
                lightboxCaption.textContent = imageData.caption;
            }

            if (!lightbox.classList.contains("active")) window.LoveEffects?.play("sparkle");
            lightbox.classList.add("active");
            lightbox.setAttribute("aria-hidden", "false");

            document.body.classList.add("lightbox-open");

            if (closeButton) {
                closeButton.focus();
            }
        }

        function closeLightbox() {
            if (!lightbox?.classList.contains("active")) return;

            window.LoveEffects?.play("click");
            stopSlideshow();

            lightbox.classList.remove("active");
            lightbox.setAttribute("aria-hidden", "true");

            document.body.classList.remove("lightbox-open");

            lightboxImage.removeAttribute("src");

            if (previousFocus) {
                previousFocus.focus();
                previousFocus = null;
            }
        }

        function showPrevious() {
            showImage(currentIndex - 1);
        }

        function showNext() {
            showImage(currentIndex + 1);
        }

        function stopSlideshow() {
            if (!slideshowTimer) return;

            clearInterval(slideshowTimer);
            slideshowTimer = null;
        }

        function startSlideshow() {
            if (visibleItems.length < 2) return;

            stopSlideshow();

            slideshowTimer = setInterval(() => {
                showNext();
            }, 3000);
        }

        galleryGrid.addEventListener("click", event => {
            const button = event.target.closest("[data-lightbox]");

            if (!button) return;

            const item = button.closest(".gallery-item");

            const index = visibleItems.indexOf(item);

            if (index === -1) return;

            previousFocus = button;
            showImage(index);
        });

        if (closeButton) {
            closeButton.addEventListener("click", closeLightbox);
        }

        if (previousButton) {
            previousButton.addEventListener("click", showPrevious);
        }

        if (nextButton) {
            nextButton.addEventListener("click", showNext);
        }

        if (lightbox) {
            lightbox.addEventListener("click", event => {
                if (event.target === lightbox) {
                    closeLightbox();
                }
            });
        }

        // A second tap/click on the enlarged photo restores the gallery.
        if (lightboxImage) {
            lightboxImage.addEventListener("click", closeLightbox);
        }

        document.addEventListener("keydown", event => {
            if (!lightbox?.classList.contains("active")) return;

            if (event.key === "Escape") {
                closeLightbox();
            }

            if (event.key === "ArrowLeft") {
                showPrevious();
            }

            if (event.key === "ArrowRight") {
                showNext();
            }

            if (event.key === "Tab") {
                const focusable = [
                    closeButton,
                    previousButton,
                    nextButton
                ].filter(element =>
                    element && !element.disabled
                );

                if (!focusable.length) return;

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (
                    event.shiftKey &&
                    document.activeElement === first
                ) {
                    event.preventDefault();
                    last.focus();
                } else if (
                    !event.shiftKey &&
                    document.activeElement === last
                ) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });

        initializeFilters();
        filterGallery("all");

        // Optional slideshow API for use by other scripts.
        window.LoveGallery = {
            next: showNext,
            previous: showPrevious,
            startSlideshow,
            stopSlideshow,
            close: closeLightbox
        };
    });
})();
