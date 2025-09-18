function adjustMainPadding() {
    const header = document.querySelector('.header');
    const footer = document.querySelector('.footer');
    const main = document.querySelector('.container');

    const headerHeight = header.offsetHeight;
    const footerHeight = footer.offsetHeight;

    main.style.paddingTop = headerHeight + 'px';
    main.style.paddingBottom = footerHeight + 'px';
}

window.addEventListener('load', adjustMainPadding);
window.addEventListener('resize', adjustMainPadding);