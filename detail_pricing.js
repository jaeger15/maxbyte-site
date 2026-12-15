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
   SLIDER KARTU CUSTOM
   (satuan ikut bahasa aktif ID / EN)
========================= */

document.querySelectorAll('.plan-slider').forEach(function (slider) {
    var output = document.getElementById(slider.dataset.output);

    function unitFor(val) {
        if (document.documentElement.lang === 'en') {
            if (val === 1 && slider.dataset.unitEnOne) return slider.dataset.unitEnOne;
            return slider.dataset.unitEn || slider.dataset.unit;
        }
        return slider.dataset.unit;
    }

    function update() {
        var min = Number(slider.min);
        var max = Number(slider.max);
        var val = Number(slider.value);
        var text = val + ' ' + unitFor(val);

        // warna biru mengisi track sampai posisi tombol
        slider.style.setProperty('--fill', ((val - min) / (max - min)) * 100 + '%');
        if (output) output.textContent = text;
        slider.setAttribute('aria-valuetext', text);
    }

    slider.addEventListener('input', update);
    // dipanggil i18n.js setiap kali pengguna ganti bahasa
    document.addEventListener('maxbyte:langchange', update);
    update();
});

/* =========================
   FAQ ACCORDION
========================= */

(function () {
    var faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        var question = item.querySelector('.faq-question');

        question.addEventListener('click', function () {
            var isActive = item.classList.contains('active');

            faqItems.forEach(function (faq) {
                faq.classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
})();