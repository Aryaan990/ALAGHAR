// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('/')) return; // skip Flask routes
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    });
});

// Simple fade-in animation when page loads
window.addEventListener('load', () => {
    document.body.style.opacity = 0;
    document.body.style.transition = 'opacity 1s';
    setTimeout(() => document.body.style.opacity = 1, 200);
});
