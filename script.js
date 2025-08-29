document.addEventListener('DOMContentLoaded', () => {
    // Typewriter effect
    function typewriter(element, text, speed = 150, callback) {
        let i = 0;
        element.innerHTML = ""; // Clear existing content
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        }
        type();
    }

    const heading = document.getElementById('typewriter-heading');
    const textToType = "Welcome to my Portfolio";

    // Hide cursor after typing is done
    typewriter(heading, textToType, 150, () => {
        heading.classList.add('typing-done');
    });


    const sections = document.querySelectorAll('section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    const tiltSections = document.querySelectorAll('section');

    tiltSections.forEach(section => {
        section.addEventListener('mousemove', (e) => {
            if (!section.classList.contains('visible')) return;

            const { width, height, left, top } = section.getBoundingClientRect();
            const x = e.clientX - left;
            const y = e.clientY - top;

            const centerX = width / 2;
            const centerY = height / 2;

            const rotateX = ((y - centerY) / centerY) * -8; // Max rotation
            const rotateY = ((x - centerX) / centerX) * 8;

            section.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        section.addEventListener('mouseleave', () => {
            section.style.transform = ''; // Revert to stylesheet's transform
        });
    });
});
