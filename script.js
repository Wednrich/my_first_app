// ===============================
// Smooth Scroll for Navigation
// ===============================
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        const targetID = event.target.getAttribute('href');
        const section = document.querySelector(targetID);

        if (section) {
            window.scrollTo({
                top: section.offsetTop - 60,
                behavior: 'smooth'
            });
        }
    });
});


// ===============================
// Fade-in Animation on Scroll
// ===============================
const revealElements = document.querySelectorAll('.section-title, .property-card, .about, .contact-form');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
        const boxTop = el.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            el.classList.add('show');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();


// ===============================
// Basic contact form handler
// ===============================
const form = document.querySelector('.contact-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    alert("Message sent! (Demo only — form not connected)");
    form.reset();
});
