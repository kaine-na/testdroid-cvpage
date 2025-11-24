// Initialize AOS Animation
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Sticky Navbar
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Typing Text Animation
const textElement = document.querySelector('.typing-text');
const textToType = textElement.innerText;
textElement.innerText = '';

let i = 0;
const typeSpeed = 100;

function typeWriter() {
    if (i < textToType.length) {
        textElement.innerHTML += textToType.charAt(i);
        i++;
        setTimeout(typeWriter, typeSpeed);
    }
}

// Start typing animation when page loads
window.addEventListener('load', typeWriter);

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href').includes(current)) {
            li.classList.add('active');
        }
    });
});

// Form Handling
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic validation (already handled by 'required' attribute mostly, but adding visual feedback)
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    const btn = contactForm.querySelector('button');
    const originalBtnText = btn.innerHTML;
    
    // Simulate loading
    btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
    btn.disabled = true;
    
    setTimeout(() => {
        // Simulate success
        btn.innerHTML = originalBtnText;
        btn.disabled = false;
        
        formFeedback.innerHTML = '<span class="success-msg"><i class="fas fa-check-circle"></i> Message sent successfully! I will get back to you soon.</span>';
        contactForm.reset();
        
        // Clear feedback after 5 seconds
        setTimeout(() => {
            formFeedback.innerHTML = '';
        }, 5000);
        
    }, 1500);
});
