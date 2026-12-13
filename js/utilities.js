
(function () {
    "use strict";

    const LoveUtils = {
        $: (selector, parent = document) =>
            parent.querySelector(selector),

        $$: (selector, parent = document) =>
            [...parent.querySelectorAll(selector)],

        on(element, event, callback, options) {
            if (!element) return;
            element.addEventListener(event, callback, options);
        },

        toggleClass(element, className) {
            if (!element) return;
            element.classList.toggle(className);
        },

        addClass(element, className) {
            if (!element) return;
            element.classList.add(className);
        },

        removeClass(element, className) {
            if (!element) return;
            element.classList.remove(className);
        },

        random(min, max) {
            return Math.random() * (max - min) + min;
        },

        randomInteger(min, max) {
            return Math.floor(this.random(min, max + 1));
        },

        clamp(value, min, max) {
            return Math.min(Math.max(value, min), max);
        },

        wait(milliseconds = 300) {
            return new Promise(resolve =>
                setTimeout(resolve, milliseconds)
            );
        },

        scrollTo(element, offset = 80) {
            if (!element) return;

            const top =
                element.getBoundingClientRect().top +
                window.scrollY -
                offset;

            window.scrollTo({
                top,
                behavior: "smooth"
            });
        },

        safeText(value) {
            return String(value ?? "")
                .replace(/[&<>"']/g, character => ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#039;"
                })[character]);
        },

        prefersReducedMotion() {
            return window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;
        },

        isMobile() {
            return window.matchMedia(
                "(max-width: 768px)"
            ).matches;
        },

        setStorage(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (error) {
                console.warn("Storage unavailable:", error);
            }
        },

        getStorage(key, fallback = null) {
            try {
                const value = localStorage.getItem(key);

                return value === null
                    ? fallback
                    : JSON.parse(value);
            } catch (error) {
                return fallback;
            }
        },

        removeStorage(key) {
            try {
                localStorage.removeItem(key);
            } catch (error) {
                console.warn("Could not remove storage:", error);
            }
        },

        showMessage(element, message, type = "success") {
            if (!element) return;

            element.textContent = message;
            element.className = `form-message ${type}`;
            element.hidden = false;
        },

        hideMessage(element) {
            if (!element) return;

            element.textContent = "";
            element.hidden = true;
        },

        preloadImage(src) {
            return new Promise(resolve => {
                const image = new Image();

                image.onload = () => resolve(true);
                image.onerror = () => resolve(false);

                image.src = src;
            });
        },

        debounce(callback, delay = 200) {
            let timer;

            return (...args) => {
                clearTimeout(timer);

                timer = setTimeout(() => {
                    callback(...args);
                }, delay);
            };
        },

        throttle(callback, delay = 100) {
            let lastCall = 0;

            return (...args) => {
                const now = Date.now();

                if (now - lastCall >= delay) {
                    lastCall = now;
                    callback(...args);
                }
            };
        },

        announce(message) {
            let liveRegion = document.getElementById(
                "loveLiveRegion"
            );

            if (!liveRegion) {
                liveRegion = document.createElement("div");
                liveRegion.id = "loveLiveRegion";
                liveRegion.setAttribute("aria-live", "polite");
                liveRegion.setAttribute("aria-atomic", "true");

                Object.assign(liveRegion.style, {
                    position: "absolute",
                    width: "1px",
                    height: "1px",
                    padding: "0",
                    margin: "-1px",
                    overflow: "hidden",
                    clip: "rect(0,0,0,0)",
                    whiteSpace: "nowrap",
                    border: "0"
                });

                document.body.appendChild(liveRegion);
            }

            liveRegion.textContent = message;
        }
    };

    window.LoveUtils = LoveUtils;
})();




