/* =========================================================
   LUXESTAY — MAIN JAVASCRIPT
   ========================================================= */


/* ================= MOBILE MENU ================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("open");

        const isOpen = navMenu.classList.contains("open");

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });


    // Close menu after clicking a navigation link

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("open");

            menuToggle.setAttribute(
                "aria-label",
                "Open menu"
            );

        });

    });

}


/* ================= STICKY NAVBAR ================= */

const navbar = document.getElementById("navbar");

function updateNavbar() {

    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateNavbar);

updateNavbar();


/* ================= DATE SETUP ================= */

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");

function getToday() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


if (checkin && checkout) {

    const today = getToday();

    checkin.min = today;
    checkout.min = today;


    checkin.addEventListener("change", () => {

        if (!checkin.value) return;

        checkout.min = checkin.value;

        if (
            checkout.value &&
            checkout.value <= checkin.value
        ) {
            checkout.value = "";
        }

    });

}


/* ================= BOOKING AVAILABILITY ================= */

const availabilityButton =
    document.getElementById("checkAvailability");

if (availabilityButton) {

    availabilityButton.addEventListener("click", () => {

        const checkinValue =
            checkin ? checkin.value : "";

        const checkoutValue =
            checkout ? checkout.value : "";

        const guests =
            document.getElementById("guests");


        if (!checkinValue || !checkoutValue) {

            showBookingMessage(
                "Please select both check-in and check-out dates.",
                "error"
            );

            return;

        }


        if (checkoutValue <= checkinValue) {

            showBookingMessage(
                "Check-out date must be after the check-in date.",
                "error"
            );

            return;

        }


        const guestCount =
            guests ? guests.options[guests.selectedIndex].text : "2 Guests";


        showBookingMessage(
            `Great! We're checking availability for ${guestCount}.`,
            "success"
        );

    });

}


/* ================= BOOKING MESSAGE ================= */

function showBookingMessage(message, type) {

    const existingMessage =
        document.querySelector(".booking-message");

    if (existingMessage) {
        existingMessage.remove();
    }


    const messageBox =
        document.createElement("div");

    messageBox.className =
        `booking-message ${type}`;

    messageBox.textContent = message;


    const bookingCard =
        document.querySelector(".booking-card");

    if (!bookingCard) return;


    bookingCard.parentElement.appendChild(messageBox);


    setTimeout(() => {

        messageBox.classList.add("hide");

        setTimeout(() => {
            messageBox.remove();
        }, 300);

    }, 4000);

}


/* ================= SMOOTH INTERNAL LINKS ================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId =
            this.getAttribute("href");

        if (
            !targetId ||
            targetId === "#"
        ) {
            return;
        }


        const target =
            document.querySelector(targetId);

        if (!target) return;


        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* ================= ROOM IMAGE FALLBACK ================= */

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

        image.style.backgroundColor = "#e9e6de";

        image.style.minHeight = "200px";

        image.alt = "LuxeStay image";

    });

});


/* ================= REVEAL ANIMATION ================= */

const revealElements =
    document.querySelectorAll(
        ".room-card, .amenity-card, .testimonial-card, .intro-content, .intro-image, .dining-content"
    );


if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


/* ================= ESC KEY ================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (navMenu) {
            navMenu.classList.remove("open");
        }

        if (menuToggle) {
            menuToggle.setAttribute(
                "aria-label",
                "Open menu"
            );
        }

    }

});