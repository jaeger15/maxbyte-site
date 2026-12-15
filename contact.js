/* =========================
   NAVBAR: berubah biru saat di-scroll
========================= */

(function () {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll();


    /* =========================
       MENU MOBILE
    ========================= */

    var menuToggle = document.getElementById('menuToggle');
    var mobileNav = document.getElementById('mobileNav');
    if (!menuToggle || !mobileNav) return;

    menuToggle.addEventListener('click', function () {
        var isOpen = mobileNav.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            mobileNav.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
})();


/* =========================
   FORM KONTAK
========================= */

(function () {
    var contactForm = document.getElementById('contactForm');
    var contactSuccess = document.getElementById('contactSuccess');
    var successName = document.getElementById('successName');
    var contactAgain = document.getElementById('contactAgain');
    var nameInput = document.getElementById('cName');

    if (!contactForm || !contactSuccess) return;

    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        var liveSuccessName = document.getElementById('successName');
        var senderName = nameInput ? nameInput.value.trim() : '';
        if (liveSuccessName) {
            var fallbackName = document.documentElement.lang === 'en' ? 'friend' : 'teman';
            liveSuccessName.textContent = senderName || fallbackName;
        }

        contactForm.hidden = true;
        contactSuccess.hidden = false;
    });

    if (contactAgain) {
        contactAgain.addEventListener('click', function () {
            contactForm.reset();
            contactSuccess.hidden = true;
            contactForm.hidden = false;
            if (nameInput) nameInput.focus();
        });
    }
})();
