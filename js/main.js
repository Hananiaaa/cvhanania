document.addEventListener('DOMContentLoaded', () => {
    const animatedSections = document.querySelectorAll('.animated-fade-in');

    if (!animatedSections.length) return;

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null, // viewport
        threshold: 0.1, // 10% of the item must be visible
        rootMargin: '0px 0px -50px 0px' // trigger a little before it's fully in view
    });

    animatedSections.forEach(section => {
        observer.observe(section);
    });
});