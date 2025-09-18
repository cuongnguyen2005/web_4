document.addEventListener("DOMContentLoaded", () => {
    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    const msElements = document.querySelectorAll(".ms");

    function updateRandomValues() {
        msElements.forEach(el => {
            const randomValue = getRandomInt(10, 30);
            el.textContent = randomValue + "ms";
        });
    }

    updateRandomValues();

    setInterval(updateRandomValues, 5000);
});
