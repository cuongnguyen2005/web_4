document.addEventListener('DOMContentLoaded', function () {
    const sliders = document.querySelectorAll('.slider');

    sliders.forEach((slider) => {
        const list = slider.querySelector('.slide-list');
        const slides = slider.querySelectorAll('.slide-img');
        const dots = slider.querySelectorAll('.dots li');
        const slideCount = slides.length;
        let activeIndex = 0;
        let autoTimer;

        function reloadSlider() {
            const slideWidth = slider.offsetWidth;
            list.style.left = -(slideWidth * activeIndex) + 'px';

            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === activeIndex);
            });
        }

        function autoSlide() {
            activeIndex = (activeIndex + 1) % slideCount;
            reloadSlider();
            autoTimer = setTimeout(autoSlide, 4000);
        }

        autoTimer = setTimeout(autoSlide, 4000);
        reloadSlider();

        // Recalculate on window resize
        window.addEventListener('resize', reloadSlider);
    });
});
