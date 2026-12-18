document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll(".navlinks a");

    const sections = document.querySelectorAll(
        "main section[id]"
    );


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        links.forEach((link) => {

                            const isActive =
                                link.getAttribute("href") ===
                                `#${currentId}`;

                            link.classList.toggle(
                                "active",
                                isActive
                            );

                            if (isActive) {
                                link.setAttribute(
                                    "aria-current",
                                    "location"
                                );
                            } else {
                                link.removeAttribute(
                                    "aria-current"
                                );
                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach((section) => {
            observer.observe(section);
        });

    }

});