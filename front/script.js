document.addEventListener('DOMContentLoaded', () => {
    // Scroll-triggered entrance animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve after animating to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const professionalCards = document.querySelectorAll('.professional-card');
    professionalCards.forEach(card => {
        observer.observe(card);
    });
});
