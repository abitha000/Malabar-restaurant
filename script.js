document.addEventListener('DOMContentLoaded', () => {

    // 1. Dynamic Year for Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle Icon
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when a link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // 4. Scroll Reveal Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once mostly visible if you only want it to animate once
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Select all elements with animation classes
    const animElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right');
    animElements.forEach(el => observer.observe(el));

    // 5. WhatsApp Booking Form Logic
    const bookingForm = document.getElementById('waBookingForm');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Gather inputs
            const name = document.getElementById('name').value.trim();
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;
            const requests = document.getElementById('requests').value.trim();

            if (!name || !date || !time) {
                alert("Please fill in all required fields.");
                return;
            }

            // Construct WhatsApp Message
            const targetPhone = "919442690391"; // Reformatting provided num 9442690391 with country code (assuming India)

            let message = `*Malarbar Restaurant - New Table Booking Request*%0A%0A`;
            message += `*Name:* ${name}%0A`;
            message += `*Date:* ${date}%0A`;
            message += `*Time:* ${time}%0A`;
            message += `*Guests:* ${guests}%0A`;

            if (requests) {
                message += `*Special Requests:* ${requests}%0A`;
            }

            // Create URL and open
            const waUrl = `https://wa.me/${targetPhone}?text=${message}`;

            // Redirect user or open in new tab
            window.open(waUrl, '_blank');

            // Optional: reset form after submission
            bookingForm.reset();
        });
    }
});
