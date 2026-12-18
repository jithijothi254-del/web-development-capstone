export function navigateTo(page) {
    const sections = document.querySelectorAll("main section");

    sections.forEach(section => {
        section.style.display = "none";
    });

    const selectedPage = document.getElementById(page);

    if (selectedPage) {
        selectedPage.style.display = "block";
    } else {
        document.getElementById("home").style.display = "block";
    }

    if (window.location.hash !== "#" + page) {
        window.history.pushState(null, "", "#" + page);
    }
}

export function setupRouter() {
    document.querySelectorAll("nav a, .shop-btn").forEach(link => {
        link.addEventListener("click", function (event) {
            const page = this.getAttribute("href").replace("#", "");

            if (document.getElementById(page)) {
                event.preventDefault();
                navigateTo(page);
            }
        });
    });

    window.addEventListener("popstate", function () {
        const page = window.location.hash.replace("#", "") || "home";
        navigateTo(page);
    });

    const initialPage = window.location.hash.replace("#", "") || "home";

    const sections = document.querySelectorAll("main section");

    sections.forEach(section => {
        section.style.display = "none";
    });

    const firstPage = document.getElementById(initialPage) ||
        document.getElementById("home");

    firstPage.style.display = "block";
}
