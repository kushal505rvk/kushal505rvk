document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const navToggle = document.querySelector(".nav-toggle");
    const siteNav = document.getElementById("site-nav");

    if (navToggle && siteNav) {
        navToggle.addEventListener("click", () => {
            const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!isExpanded));
            body.classList.toggle("nav-open");
        });

        siteNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                body.classList.remove("nav-open");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const filterButtons = document.querySelectorAll("[data-filter]");
    const menuItems = document.querySelectorAll(".menu-item");

    if (filterButtons.length && menuItems.length) {
        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const filter = button.dataset.filter;

                filterButtons.forEach((btn) => {
                    const isActive = btn === button;
                    btn.classList.toggle("is-active", isActive);
                    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
                });

                menuItems.forEach((item) => {
                    const matches = filter === "all" || item.dataset.category === filter;
                    item.hidden = !matches;
                });
            });
        });
    }

    document.querySelectorAll("form").forEach((form) => {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const message = form.querySelector(".form-message");
            if (message) {
                message.textContent = form.classList.contains("order-form")
                    ? "Thanks! Your order is in the queue."
                    : "Thanks for joining. Check your inbox soon.";
            }
            form.reset();
        });
    });

    const year = new Date().getFullYear();
    document.querySelectorAll("[data-year]").forEach((element) => {
        element.textContent = year;
    });
});