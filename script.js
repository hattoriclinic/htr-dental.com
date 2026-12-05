
 // スマートフォンのメニュー

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');

if (menu && links) {

    menu.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        menu.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            links.classList.remove('open');
            menu.setAttribute('aria-expanded', 'false');
        });
    });

}


// 院内写真のスライドショー（5秒ごと）

(() => {

    const slides = [
        ...document.querySelectorAll('.clinic-slider .clinic-slide')
    ];

    if (slides.length < 2) return;

    let current = 0;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');

    if (motion.matches) return;

    setInterval(() => {

        current = (current + 1) % slides.length;

        slides.forEach((slide, i) => {

            slide.classList.toggle('active', i === current);

            slide.setAttribute(
                'aria-hidden',
                String(i !== current)
            );

        });

    }, 5000);

})();
