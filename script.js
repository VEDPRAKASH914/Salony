
document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // 1. MOBILE NAVIGATION
    // =================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        // Close menu after clicking a navigation link

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // =================================
    // 2. PROFILE IMAGE
    // =================================

    const profileImage = document.getElementById("profileImage");

    const profilePlaceholder = document.getElementById(
        "profilePlaceholder"
    );

    if (profileImage && profilePlaceholder) {

        function showPlaceholder() {

            profileImage.style.display = "none";
            profilePlaceholder.style.display = "flex";

        }

        function showProfileImage() {

            profileImage.style.display = "block";
            profilePlaceholder.style.display = "none";

        }

        if (profileImage.getAttribute("src").trim() !== "") {

            profileImage.addEventListener("load", showProfileImage);

            profileImage.addEventListener("error", showPlaceholder);

            if (profileImage.complete && profileImage.naturalWidth > 0) {
                showProfileImage();
            }

        } else {

            showPlaceholder();

        }

    }


    // =================================
    // 3. RESUME & CERTIFICATE LINKS
    // =================================

    const resourceLinks = document.querySelectorAll(".resource-link");

    resourceLinks.forEach(link => {

        link.addEventListener("click", event => {

            const url = link.getAttribute("href");

            if (!url || url === "#") {

                event.preventDefault();

                const resource = link.dataset.placeholder || "resource";

                alert(
                    "Please add your " +
                    resource +
                    " URL in index.html first."
                );

            }

        });

    });


    // =================================
    // 4. SCROLL REVEAL ANIMATIONS
    // =================================

    const revealElements = document.querySelectorAll(".reveal");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !prefersReducedMotion) {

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
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    // =================================
    // 5. SMOOTH SECTION NAVIGATION
    // =================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    });


    // =================================
    // 6. AUTOMATIC COPYRIGHT YEAR
    // =================================

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

});
