// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Get elements
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;
    const navbar = document.querySelector('.navbar');
    const forgiveBtn = document.getElementById('forgiveBtn');
    const needTimeBtn = document.getElementById('needTimeBtn');
    const responseMessage = document.getElementById('responseMessage');
    const submitExpectation = document.getElementById('submitExpectation');
    const expectationInput = document.getElementById('expectationInput');
    const expectationResponse = document.getElementById('expectationResponse');

    // Anniversary counter
    function updateCounter() {
        const startDate = new Date('2025-09-07'); // Replace with your actual date
        const today = new Date();
        
        const diffTime = Math.abs(today - startDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const months = Math.floor(diffDays / 30);
        const days = diffDays % 30;
        
        document.getElementById('months').textContent = months;
        document.getElementById('days').textContent = days;
    }
    
    updateCounter();

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        const icon = hamburger.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when nav link clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                body.classList.remove('menu-open');
                
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }

            // Smooth scroll
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu.classList.contains('active')) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                body.classList.remove('menu-open');
                
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });

    // Navbar scroll effect
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar
        if (currentScroll > lastScroll && currentScroll > 300) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
            
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });

    // Forgiveness buttons
    if (forgiveBtn) {
        forgiveBtn.addEventListener('click', function() {
            responseMessage.textContent = 'Thanks so much Baby. 🤍';
        });
    }

    if (needTimeBtn) {
        needTimeBtn.addEventListener('click', function() {
            responseMessage.textContent = 'I understand. I\'ll use this time to become better for you. 🩵';
        });
    }

    // Expectation input
    if (submitExpectation) {
        submitExpectation.addEventListener('click', function() {
            const expectation = expectationInput.value.trim();
            
            if (expectation) {
                expectationResponse.textContent = `I hear you, Mama. I'll work on: "${expectation}" 🤍🩵`;
                expectationInput.value = '';
                
                // Save to localStorage (optional)
                const expectations = JSON.parse(localStorage.getItem('expectations') || '[]');
                expectations.push(expectation);
                localStorage.setItem('expectations', JSON.stringify(expectations));
            } else {
                expectationResponse.textContent = 'Tell me anything, Mama. I\'m listening.';
            }
        });
        
        // Allow Enter key
        expectationInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                submitExpectation.click();
            }
        });
    }

    // Add floating hearts on scroll (optional)
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = Math.random() > 0.5 ? '🤍' : '🩵';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        heart.style.opacity = '0.3';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = `floatUp ${Math.random() * 3 + 2}s linear`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
    
    // Uncomment to enable floating hearts
    // setInterval(createHeart, 500);
});

// Add float animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);