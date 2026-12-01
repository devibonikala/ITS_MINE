
document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // 1. MOBILE NAVIGATION
    // ========================================

    const menuBtn = document.querySelector(".menu-btn");
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".navbar a");

    function closeMenu() {
        if (!menuBtn || !navbar) return;

        navbar.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", () => {
            const isOpen = navbar.classList.toggle("active");

            menuBtn.setAttribute("aria-expanded", String(isOpen));
            menuBtn.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuBtn.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            const clickedInside =
                navbar.contains(event.target) ||
                menuBtn.contains(event.target);

            if (!clickedInside) {
                closeMenu();
            }
        });

        // Close menu when switching to desktop size
        window.addEventListener("resize", () => {
            if (window.innerWidth > 780) {
                closeMenu();
            }
        });
    }


    // ========================================
    // 2. TYPING ANIMATION
    // ========================================

    const typingText = document.getElementById("typing-text");

    const roles = [
        "AI & Generative AI Engineer.",
        "Python Developer.",
        "Machine Learning Enthusiast.",
        "Data Science Enthusiast.",
        "RAG Application Developer.",
        "Agentic AI Enthusiast."
    ];

    if (typingText) {

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentRole = roles[roleIndex];

            typingText.textContent =
                currentRole.substring(0, charIndex);

            if (!deleting && charIndex < currentRole.length) {

                charIndex++;
                setTimeout(typeEffect, 75);

            } else if (!deleting) {

                deleting = true;
                setTimeout(typeEffect, 1400);

            } else if (charIndex > 0) {

                charIndex--;
                setTimeout(typeEffect, 35);

            } else {

                deleting = false;

                roleIndex =
                    (roleIndex + 1) % roles.length;

                setTimeout(typeEffect, 350);
            }
        }

        typeEffect();
    }


    // ========================================
    // 3. HEADER SCROLL EFFECT
    // ========================================

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 24
        );
    }

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

    updateHeader();


    // ========================================
    // 4. SCROLL REVEAL ANIMATION
    // ========================================

    const revealItems = document.querySelectorAll(
        ".glass-panel, .fact-card, .contact-panel, .achievement"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealItems.forEach(item => {

            item.classList.add("reveal");

            revealObserver.observe(item);
        });

    } else {

        revealItems.forEach(item => {
            item.classList.add("visible");
        });
    }


    // ========================================
    // 5. ACTIVE NAVIGATION ON SCROLL
    // ========================================

    const pageSections = document.querySelectorAll(
        "main section[id]"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        navLinks.forEach(link => {

                            const isActive =
                                link.getAttribute("href") ===
                                `#${entry.target.id}`;

                            link.classList.toggle(
                                "active",
                                isActive
                            );
                        });
                    }
                });
            },
            {
                rootMargin: "-30% 0px -60% 0px",
                threshold: 0
            }
        );

        pageSections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    // ========================================
    // 6. AUTOMATIC FOOTER YEAR
    // ========================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ========================================
    // 7. CLOSE MOBILE MENU WITH ESCAPE KEY
    // ========================================

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }
    });

});
