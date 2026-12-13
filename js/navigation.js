
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        const menuToggle = document.getElementById("menuToggle");
        const mainNav = document.getElementById("mainNav");

        if (!menuToggle || !mainNav) return;

        // Start the cue before following the link, without delaying navigation.
        function navigationCue(event) {
            if (event.target.closest("nav a, a.btn, .logo, #menuToggle")) {
                window.LoveEffects?.play("page-transition");
            }
        }
        document.addEventListener("pointerdown", event => {
            if (event.button === 0) navigationCue(event);
        });
        document.addEventListener("click", event => {
            if (event.detail === 0) navigationCue(event);
        });

        function openMenu() {
            mainNav.classList.add("active");
            menuToggle.classList.add("active");

            menuToggle.setAttribute("aria-expanded", "true");
            menuToggle.setAttribute("aria-label", "Close menu");

            document.body.classList.add("menu-open");
        }

        function closeMenu() {
            mainNav.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");

            document.body.classList.remove("menu-open");
        }

        function toggleMenu() {
            const isOpen = mainNav.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        }

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", toggleMenu);

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        document.addEventListener("click", event => {
            const clickedInsideNav = mainNav.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (
                !clickedInsideNav &&
                !clickedToggle &&
                mainNav.classList.contains("active")
            ) {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 850) {
                closeMenu();
            }
        });

        const currentPage = location.pathname
            .split("/")
            .pop()
            .toLowerCase();

        mainNav.querySelectorAll("a").forEach(link => {
            const linkPage = new URL(
                link.href,
                location.href
            ).pathname.split("/").pop().toLowerCase();

            if (linkPage === currentPage) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            } else {
                link.classList.remove("active");
                link.removeAttribute("aria-current");
            }
        });
    });
})();
