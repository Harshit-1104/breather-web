document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for fade-in animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once faded in to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
    
    // Close modal when clicking outside of it
    const modal = document.querySelector('.privacy-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('privacy-modal')) {
                window.location.hash = '#';
            }
        });
    }
});
