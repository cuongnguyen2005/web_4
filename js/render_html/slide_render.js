const baseURL = "https://146.103.72.178:5002/siteadmin/upload/img/";

const sliders = [
    {
        images: [
            "1868956653945200642.avif",
            "1868956564050657282.avif",
            "1868956694995939330.avif",
            "1868956694995939330.avif"
        ],
        slideListId: "slide-list"
    },
    {
        images: [
            "1960591222036467713.avif",
            "1960591246672609282.avif",
            "1960591272610971650.avif",
            "1960591292596826114.avif",
            "1960591292596826114.avif",
            "1960591339174989826.avif"
        ],
        slideListId: "slide-list-2"
    }
];

sliders.forEach(({ images, slideListId }) => {
    const slideList = document.getElementById(slideListId);
    if (!slideList) return;

    const section = slideList.closest("section.slider");
    const dotsContainer = section.querySelector(".dots");

    slideList.innerHTML = images.map(fileName => {
        const src = baseURL + fileName;
        const altText = fileName.split('.')[0].replace(/\b\w/g, c => c.toUpperCase());
        return `
        <div class="slide-img">
          <img src="${src}" alt="${altText}">
        </div>
      `;
    }).join("");

    dotsContainer.innerHTML = images.map((_, idx) =>
        `<li${idx === 0 ? ' class="active"' : ''}></li>`
    ).join("");
});

