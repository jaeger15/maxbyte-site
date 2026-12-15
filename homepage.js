const navbar = document.getElementById('navbar');

function handleNavbarScroll() {

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

}

window.addEventListener('scroll', handleNavbarScroll, {
    passive: true
});

handleNavbarScroll();


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

menuToggle.addEventListener('click', () => {

    const isOpen = mobileNav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', isOpen);

});


/* CLOSE MOBILE MENU WHEN LINK CLICKED */

mobileNav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

        mobileNav.classList.remove('open');

        menuToggle.setAttribute('aria-expanded', 'false');

    });

});


/* FAQ ACCORDION */

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {

    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {

        const isActive = item.classList.contains('active');

        faqItems.forEach(faq => {
            faq.classList.remove('active');
        });

        if (!isActive) {
            item.classList.add('active');
        }

    });

});

/* ===== SLIDER KARTU CUSTOM (tambahkan di homepage.js, atau muat sebagai file terpisah) ===== */
document.querySelectorAll('.plan-slider').forEach(function (slider) {
    var output = document.getElementById(slider.dataset.output);

    // satuan mengikuti bahasa aktif (ID / EN)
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
(function () {
    var btn = document.getElementById('seeMoreBtn');
    var box = document.getElementById('aboutMore');
    if (!btn || !box) return;

    btn.addEventListener('click', function () {
        var open = box.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
        var isEn = document.documentElement.lang === 'en';
        btn.querySelector('.see-more-label').textContent = open
            ? (isEn ? 'See less' : 'Lihat lebih sedikit')
            : (isEn ? 'See more' : 'Lihat selengkapnya');
    });
})();

(function () {
    var grid = document.querySelector('.feature-marquee .feature-grid');
    if (!grid) return;

    Array.prototype.slice.call(grid.children).forEach(function (card) {
        var copy = card.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        grid.appendChild(copy);
    });
})();
