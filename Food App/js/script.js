
// ========================================
// 1. PAGE LOADER
// ========================================

window.addEventListener("load", function () {

    const pageLoader = document.getElementById("pageLoader");

    if (pageLoader) {

        pageLoader.style.opacity = "0";

        pageLoader.style.transition = "opacity 0.5s ease";

        setTimeout(function () {

            pageLoader.style.display = "none";

        }, 500);

    }

});


// ========================================
// 2. MOBILE NAVIGATION MENU
// ========================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


if (menuToggle && navLinks) {

    // OPEN AND CLOSE MENU

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen ? "&times;" : "☰";

    });


    // CLOSE MENU AFTER CLICKING A LINK

    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = "☰";

        });

    });

}


// ========================================
// 3. GOOGLE MAP POPUP ELEMENTS
// ========================================

const mapPopup = document.getElementById("mapPopup");

const openMap = document.getElementById("openMap");

const closeMap = document.getElementById("closeMap");


// ========================================
// 4. OPEN GOOGLE MAP POPUP
// ========================================

if (openMap && mapPopup) {

    openMap.addEventListener("click", function () {

        mapPopup.classList.add("active");

        document.body.style.overflow = "hidden";

        if (closeMap) {

            closeMap.focus();

        }

    });

}


// ========================================
// 5. CLOSE GOOGLE MAP POPUP FUNCTION
// ========================================

function closeMapPopup() {

    if (mapPopup) {

        mapPopup.classList.remove("active");

        document.body.style.overflow = "";

        if (openMap) {

            openMap.focus();

        }

    }

}


// ========================================
// 6. CLOSE MAP USING CLOSE BUTTON
// ========================================

if (closeMap) {

    closeMap.addEventListener("click", function () {

        closeMapPopup();

    });

}


// ========================================
// 7. CLOSE MAP WHEN CLICKING OUTSIDE
// ========================================

if (mapPopup) {

    mapPopup.addEventListener("click", function (event) {

        if (event.target === mapPopup) {

            closeMapPopup();

        }

    });

}


// ========================================
// 8. CLOSE MAP USING ESCAPE KEY
// ========================================

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        mapPopup &&
        mapPopup.classList.contains("active")
    ) {

        closeMapPopup();

    }

});


// ========================================
// 9. CLOSE MOBILE MENU USING ESCAPE KEY
// ========================================

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        navLinks &&
        menuToggle
    ) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

    }

});


// ========================================
// 10. CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
// ========================================

document.addEventListener("click", function (event) {

    if (
        navLinks &&
        menuToggle &&
        navLinks.classList.contains("active") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

    }

});


// ========================================
// 11. PREVENT BACKGROUND SCROLLING
//      WHILE GOOGLE MAP IS OPEN
// ========================================

if (mapPopup) {

    const mapObserver = new MutationObserver(function () {

        if (mapPopup.classList.contains("active")) {

            document.body.style.overflow = "hidden";

        } else {

            document.body.style.overflow = "";

        }

    });

    mapObserver.observe(mapPopup, {

        attributes: true,

        attributeFilter: ["class"]

    });

}


// ========================================
// END OF SCRIPT.JS
// ========================================
