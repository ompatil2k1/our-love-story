(function () {
    "use strict";

    const pageFlow = {
        "home.html": { href: "gallery.html", label: "Explore Our Gallery" },
        "gallery.html": { href: "dreams.html", label: "See Our Dreams" },
        "dreams.html": { href: "story.html", label: "Read Our Story" },
        "story.html": { href: "poems.html", label: "Read Love Letters" },
        "poems.html": { href: "proposal.html", label: "A Special Question Awaits" },
        "proposal.html": { href: "marry.html", label: "Continue to the Surprise" },
        "marry.html": { href: "home.html", label: "Back to Our World" }
    };

    document.addEventListener("DOMContentLoaded", () => {
        const page = window.location.pathname.split("/").pop().toLowerCase();
        const nextPage = pageFlow[page];
        const footer = document.querySelector(".site-footer");

        if (!nextPage || !footer || document.querySelector(".page-navigation")) return;

        const navigation = document.createElement("nav");
        navigation.className = "page-navigation container";
        navigation.setAttribute("aria-label", "Continue to the next page");
        navigation.innerHTML = `
            <a class="btn btn-primary next-page-button" href="${nextPage.href}">
                <span>${nextPage.label}</span>
                <span aria-hidden="true">&rarr;</span>
            </a>
        `;

        footer.before(navigation);
    });
})();
