// Close mobile menu after clicking links

const navLinks = document.querySelectorAll('.nav-link');
const menu = document.querySelector('.navbar-collapse');

navLinks.forEach(link => {

    link.addEventListener('click', () => {

        if (menu.classList.contains('show')) {

            new bootstrap.Collapse(menu).hide();

        }

    });

});

// Navbar shadow on scroll

window.addEventListener('scroll', () => {

    const nav = document.querySelector('.navbar');

    if (window.scrollY > 50) {

        nav.classList.add('shadow-lg');

    } else {

        nav.classList.remove('shadow-lg');

    }

});

// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        window.location.href="Thankyou.html";

    });

}
