
(function () {
    "use strict";

    const ACCESS_KEY = "loveGatePassed";
    const PASSWORD_PAGE = "password.html";

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    const publicPages = [
        "",
        "index.html",
        PASSWORD_PAGE,
        "404.html"
    ];

    if (publicPages.includes(currentPage)) {
        return;
    }

    const hasAccess =
        sessionStorage.getItem(ACCESS_KEY) === "true";

    if (!hasAccess) {
        window.location.replace(PASSWORD_PAGE);
    }
})();
