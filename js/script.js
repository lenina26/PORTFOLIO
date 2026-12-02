
// Mengatur tahun pada footer
document.getElementById('year').textContent = new Date().getFullYear();


// Mengatur tampilan navbar saat halaman di-scroll
const nav = document.getElementById('mainNav');
const links = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', scrollY > 40);

    let cur = '';

    document.querySelectorAll('section[id],header[id]').forEach(s => {
        if (scrollY >= s.offsetTop - 160) {
            cur = s.id;
        }
    });

    links.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + cur);
    });
});


// Menutup navbar setelah menu diklik
links.forEach(a => {
    a.addEventListener('click', () => {
        const n = document.getElementById('nav');

        if (n.classList.contains('show')) {
            bootstrap.Collapse.getInstance(n)?.hide();
        }
    });
});


// Menampilkan animasi saat section terlihat
const io = new IntersectionObserver(es => {
    es.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => {
                e.target.classList.add('show');
            }, (e.target.dataset.d || 0));

            io.unobserve(e.target);
        }
    });
}, { threshold: .15 });

document.querySelectorAll('.reveal').forEach((el, i) => {
    el.dataset.d = (i % 3) * 120;
    io.observe(el);
});


// Membuat efek teks berganti otomatis
const words = [
    'Web Developer.',
    'UI/UX Designer.',
    'Informatics Student.'
];

let w = 0, c = 0, del = false;
const t = document.getElementById('typed');

(function type() {
    const word = words[w];

    t.textContent = word.slice(0, c);

    if (!del && c === word.length) {
        del = true;
        return setTimeout(type, 1500);
    }

    if (del && c === 0) {
        del = false;
        w = (w + 1) % words.length;
    }

    c += del ? -1 : 1;
    setTimeout(type, del ? 40 : 90);
})();


// Mengatur animasi angka pada statistik
document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;

    const o = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;

        let n = 0;

        const s = setInterval(() => {
            n++;
            el.textContent = n + (el.dataset.count < 5 ? '' : '+');

            if (n >= target) {
                clearInterval(s);
            }
        }, 30);

        o.disconnect();
    });

    o.observe(el);
});


