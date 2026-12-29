// Custom JavaScript for Joseph Bradley's Portfolio
// Additional interactive features can be added later.

const featuredProjectCarousel = document.getElementById('featuredProjectCarousel');
const featuredProjectHint = document.querySelector('.featured-carousel-hint');

if (featuredProjectCarousel && featuredProjectHint) {
    featuredProjectCarousel.addEventListener('slid.bs.carousel', (event) => {
        featuredProjectHint.textContent = `Featured projects · ${event.to + 1} of 2`;
    });
}

const travaShowcaseCarousel = document.getElementById('travaShowcaseCarousel');
const travaScreenshotCount = document.querySelector('.trava-screenshot-count');

if (travaShowcaseCarousel && travaScreenshotCount) {
    travaShowcaseCarousel.addEventListener('slid.bs.carousel', (event) => {
        travaScreenshotCount.textContent = `Screen ${event.to + 1} of 8`;
    });
}
