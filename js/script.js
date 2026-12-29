// Custom JavaScript for Joseph Bradley's Portfolio
// Additional interactive features can be added later.

const featuredProjectCarousel = document.getElementById('featuredProjectCarousel');
const featuredProjectHint = document.querySelector('.featured-carousel-hint');

if (featuredProjectCarousel && featuredProjectHint) {
    featuredProjectCarousel.addEventListener('slid.bs.carousel', (event) => {
        featuredProjectHint.textContent = `Featured projects · ${event.to + 1} of 2`;
    });
}
