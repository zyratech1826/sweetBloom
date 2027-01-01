/* ========================================
   SWEET BLOOM BAKERY
   JavaScript Interactions
======================================== */


/* ========================================
   1. MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "×" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}


/* ========================================
   2. FOOTER CURRENT YEAR
======================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ========================================
   3. SCROLL REVEAL ANIMATION
======================================== */

const revealElements = document.querySelectorAll(".reveal, .image-up, .image-left, .image-right, .image-zoom");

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
        threshold: 0.14
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* ========================================
   4. NAVIGATION ACTIVE LINK
======================================== */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a[href^='#']");

const activeSectionObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === "#" + entry.target.id) {
                        link.classList.add("active");
                    }
                });
            }
        });
    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach(section => {
    activeSectionObserver.observe(section);
});


/* ========================================
   5. PRODUCT CARD HEART EFFECT
======================================== */

const productHearts = document.querySelectorAll(".product-heart");

productHearts.forEach(heart => {
    heart.style.cursor = "pointer";
    heart.addEventListener("click", () => {
        const isLiked = heart.classList.toggle("liked");
        heart.textContent = isLiked ? "♥" : "♡";
    });
});


/* ========================================
   6. BUTTON CLICK ANIMATION
======================================== */

const buttons = document.querySelectorAll(".button, .showcase-btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        button.classList.add("button-clicked");
        setTimeout(() => {
            button.classList.remove("button-clicked");
        }, 250);
    });
});


/* ========================================
   7. GALLERY MOTION SHOWCASE
======================================== */

const bakerySlides = [
    {
        title: "Belgian Chocolate Drip",
        tag: "SIGNATURE CAKE",
        bgWord: "CHOCOLATE",
        bgColor: "#f3dfd3",
        accentColor: "#6e3f28",
        image: "assests/belgian-chocalate.jpg" // Update with your exact file name
    },
    {
        title: "Strawberry Panna Cotta",
        tag: "BERRY DELIGHT",
        bgWord: "BERRIES",
        bgColor: "#fce4ec",
        accentColor: "#b84a6f",
        image: "assests/strawberry.jpg" // Update with your exact file name
    },
    {
        title: "Mint Confetti Cupcakes",
        tag: "PARTY FAVOURITE",
        bgWord: "CUPCAKE",
        bgColor: "#dff3f0",
        accentColor: "#3b7d75",
        image: "assests/Mint.jpg" // Update with your exact file name
    },
    {
        title: "Sea Salt Chocochip",
        tag: "WARM & GOOEY",
        bgWord: "COOKIES",
        bgColor: "#f7ead9",
        accentColor: "#8c5832",
        image: "assests/seasalt.jpg" // Update with your exact file name
    },
    {
        title: "Vanilla Bean Swirl",
        tag: "CLASSIC SWEET",
        bgWord: "VANILLA",
        bgColor: "#fff3d6",
        accentColor: "#a6752e",
        image: "assests/venilla.jpg" // Update with your exact file name
    },
    {
        title: "Pearl Sugar Cinnamon Rolls",
        tag: "FRESHLY BAKED",
        bgWord: "PASTRY",
        bgColor: "#ebd9ce",
        accentColor: "#5c3a28",
        image: "assests/pearlsugar.jpg" // Update with your exact file name
    }
];

const gallerySection = document.getElementById("gallery");
const stage = document.getElementById("showcaseStage");
const bgText = document.getElementById("showcaseBgText");
const titleEl = document.getElementById("showcaseTitle");
const tagEl = document.getElementById("showcaseTag");
const dotsContainer = document.getElementById("showcaseDots");
const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");
const orderBtn = document.getElementById("showcaseOrderBtn");

if (gallerySection && stage) {
    let currentIndex = 0;
    let slideDirection = 1;
    let autoPlayTimer;

    bakerySlides.forEach((slide, idx) => {
        const card = document.createElement("div");
        card.className = "showcase-item";
        card.innerHTML = `<img src="${slide.image}" alt="${slide.title}">`;
        card.addEventListener("click", () => {
            if (idx !== currentIndex) {
                slideDirection = idx > currentIndex ? 1 : -1;
                goToSlide(idx);
            }
        });
        stage.appendChild(card);

        const dot = document.createElement("button");
        dot.className = "showcase-dot";
        dot.setAttribute("aria-label", `View ${slide.title}`);
        dot.addEventListener("click", () => {
            slideDirection = idx > currentIndex ? 1 : -1;
            goToSlide(idx);
        });
        dotsContainer.appendChild(dot);
    });

    const cards = Array.from(stage.querySelectorAll(".showcase-item"));
    const dots = Array.from(dotsContainer.querySelectorAll(".showcase-dot"));

    function goToSlide(index) {
        const total = bakerySlides.length;
        currentIndex = (index + total) % total;
        const prevIndex = (currentIndex - 1 + total) % total;
        const nextIndex = (currentIndex + 1) % total;
        const activeSlide = bakerySlides[currentIndex];

        // Smoothly transition section background & accent colors
        gallerySection.style.setProperty("--slide-bg", activeSlide.bgColor);
        gallerySection.style.setProperty("--slide-accent", activeSlide.accentColor);

        // Glide background typography
        bgText.style.opacity = "0";
        bgText.style.transform = `translate(calc(-50% + ${slideDirection * 45}px), -50%)`;
        setTimeout(() => {
            bgText.textContent = activeSlide.bgWord;
            bgText.style.transform = "translate(-50%, -50%)";
            bgText.style.opacity = "1";
        }, 200);

        // Update active treat title & tag
        tagEl.textContent = activeSlide.tag;
        titleEl.textContent = activeSlide.title;

        // Pre-fill WhatsApp order link for active dessert
        if (orderBtn) {
            const msg = encodeURIComponent(`Hi Sweet Bloom Bakery! ♡ I'd love to order: ${activeSlide.title}`);
            orderBtn.href = `https://wa.me{msg}`;
            orderBtn.target = "_blank";
            orderBtn.rel = "noopener noreferrer";
        }

        // Position left, center, right, and offscreen items
        cards.forEach((card, i) => {
            card.classList.remove("is-center", "is-prev", "is-next", "is-hidden-left", "is-hidden-right");
            if (i === currentIndex) {
                card.classList.add("is-center");
            } else if (i === prevIndex) {
                card.classList.add("is-prev");
            } else if (i === nextIndex) {
                card.classList.add("is-next");
            } else {
                const diff = (i - currentIndex + total) % total;
                card.classList.add(diff > total / 2 ? "is-hidden-left" : "is-hidden-right");
            }
        });

        // Update active dot
        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    prevBtn.addEventListener("click", () => {
        slideDirection = -1;
        goToSlide(currentIndex - 1);
    });

    nextBtn.addEventListener("click", () => {
        slideDirection = 1;
        goToSlide(currentIndex + 1);
    });

    // Keyboard arrow navigation when gallery is in view
    document.addEventListener("keydown", (e) => {
        const rect = gallerySection.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (!inView) return;

        if (e.key === "ArrowLeft") {
            slideDirection = -1;
            goToSlide(currentIndex - 1);
        } else if (e.key === "ArrowRight") {
            slideDirection = 1;
            goToSlide(currentIndex + 1);
        }
    });

    // Mobile touch swipe support
    let touchStartX = 0;
    stage.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    stage.addEventListener("touchend", (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
if (Math.abs(diff) > 45) {
slideDirection = diff < 0 ? 1 : -1;
goToSlide(currentIndex + slideDirection);
}
}, { passive: true });
// Gentle auto-play (pauses on hover)
function startAutoPlay() {
clearInterval(autoPlayTimer);
autoPlayTimer = setInterval(() => {
slideDirection = 1;
goToSlide(currentIndex + 1);
}, 4200);
}
gallerySection.addEventListener("mouseenter", () => clearInterval(autoPlayTimer));
gallerySection.addEventListener("mouseleave", startAutoPlay);
// Initialize
goToSlide(0);
startAutoPlay();
}
/* ========================================
8. PAGE LOAD ANIMATION
======================================== */
window.addEventListener("load", () => {
document.body.classList.add("page-loaded");
});