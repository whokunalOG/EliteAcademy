/* ============================================
   ELITE ACADEMY - INTERACTIVE FEATURES
   Premium Coaching Institute Website
   ============================================ */

'use strict';

/* ============================================
   GLOBAL VARIABLES & DOM ELEMENTS
   ============================================ */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');
const admissionForm = document.getElementById('admissionForm');

/* ============================================
   NAVBAR FUNCTIONALITY
   ============================================ */

// Sticky Navbar on Scroll
function handleNavbarScroll() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Close mobile menu when clicking on nav link
function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
}

// Active nav link on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Smooth scroll for navigation links
function smoothScroll(e) {
    const href = this.getAttribute('href');
    
    if (href.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(href);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            closeMobileMenu();
        }
    }
}

/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const revealPoint = 100;
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

/* ============================================
   ANIMATED COUNTERS
   ============================================ */
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .counter-number');
    const speed = 200; // Animation speed
    
    counters.forEach(counter => {
        // Only animate if not already animated
        if (counter.classList.contains('counted')) return;
        
        const updateCount = () => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const current = parseFloat(counter.innerText);
            const increment = target / speed;
            
            if (current < target) {
                const newValue = current + increment;
                // Handle decimal values
                if (target % 1 !== 0) {
                    counter.innerText = newValue.toFixed(1);
                } else {
                    counter.innerText = Math.ceil(newValue);
                }
                setTimeout(updateCount, 1);
            } else {
                // Ensure final value matches target exactly
                if (target % 1 !== 0) {
                    counter.innerText = target.toFixed(1);
                } else {
                    counter.innerText = target;
                }
                counter.classList.add('counted');
            }
        };
        
        // Check if element is in viewport before animating
        const rect = counter.getBoundingClientRect();
        const isInViewport = rect.top >= 0 && rect.top <= window.innerHeight;
        
        if (isInViewport && !counter.classList.contains('counted')) {
            updateCount();
        }
    });
}

/* ============================================
   BACK TO TOP BUTTON
   ============================================ */
function handleBackToTop() {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/* ============================================
   FORM VALIDATION & SUBMISSION
   ============================================ */
function validatePhone(phone) {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
}

function validateName(name) {
    return name.trim().length >= 3;
}

function showError(inputId, message) {
    const errorElement = document.getElementById(`${inputId}Error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearError(inputId) {
    const errorElement = document.getElementById(`${inputId}Error`);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

function validateForm(formData) {
    let isValid = true;
    
    // Clear all previous errors
    ['name', 'phone', 'class', 'course'].forEach(id => clearError(id));
    
    // Validate name
    if (!validateName(formData.studentName)) {
        showError('name', 'Please enter a valid name (minimum 3 characters)');
        isValid = false;
    }
    
    // Validate phone
    if (!validatePhone(formData.phone)) {
        showError('phone', 'Please enter a valid 10-digit Indian mobile number');
        isValid = false;
    }
    
    // Validate class selection
    if (!formData.class) {
        showError('class', 'Please select your current class');
        isValid = false;
    }
    
    // Validate course selection
    if (!formData.course) {
        showError('course', 'Please select a course');
        isValid = false;
    }
    
    return isValid;
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        studentName: document.getElementById('studentName').value,
        phone: document.getElementById('phone').value,
        class: document.getElementById('class').value,
        course: document.getElementById('course').value,
        message: document.getElementById('message').value || 'No additional message'
    };
    
    // Validate form
    if (!validateForm(formData)) {
        return;
    }
    
    // Construct WhatsApp message
    const whatsappMessage = `
*New Demo Class Inquiry - Elite Academy*

📚 *Student Details:*
👤 Name: ${formData.studentName}
📱 Phone: ${formData.phone}
🎓 Current Class: ${formData.class}
📖 Interested Course: ${formData.course}

💬 *Message:*
${formData.message}

---
Sent from Elite Academy Website
    `.trim();
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // WhatsApp number (replace with actual number)
    const whatsappNumber = '919876543210';
    
    // Construct WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Show success message
    showSuccessMessage();
    
    // Open WhatsApp
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
        
        // Reset form
        admissionForm.reset();
    }, 1500);
}

function showSuccessMessage() {
    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success-message';
    successDiv.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <p>Thank you! Redirecting to WhatsApp...</p>
    `;
    
    // Style the success message
    successDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 2rem 3rem;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(16, 185, 129, 0.4);
        z-index: 10000;
        text-align: center;
        animation: successFadeIn 0.3s ease;
    `;
    
    // Add to document
    document.body.appendChild(successDiv);
    
    // Remove after 2 seconds
    setTimeout(() => {
        successDiv.style.animation = 'successFadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(successDiv);
        }, 300);
    }, 2000);
}

// Add success animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes successFadeIn {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes successFadeOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
    
    .form-success-message i {
        font-size: 3rem;
        margin-bottom: 1rem;
    }
    
    .form-success-message p {
        font-size: 1.125rem;
        font-weight: 600;
        margin: 0;
        color: white;
    }
`;
document.head.appendChild(style);

/* ============================================
   REAL-TIME FORM VALIDATION
   ============================================ */
function setupRealTimeValidation() {
    const studentNameInput = document.getElementById('studentName');
    const phoneInput = document.getElementById('phone');
    const classSelect = document.getElementById('class');
    const courseSelect = document.getElementById('course');
    
    // Name validation
    studentNameInput.addEventListener('blur', function() {
        if (this.value && !validateName(this.value)) {
            showError('name', 'Please enter a valid name (minimum 3 characters)');
        } else {
            clearError('name');
        }
    });
    
    studentNameInput.addEventListener('input', function() {
        if (this.value && validateName(this.value)) {
            clearError('name');
        }
    });
    
    // Phone validation
    phoneInput.addEventListener('blur', function() {
        if (this.value && !validatePhone(this.value)) {
            showError('phone', 'Please enter a valid 10-digit Indian mobile number');
        } else {
            clearError('phone');
        }
    });
    
    phoneInput.addEventListener('input', function() {
        // Remove non-numeric characters
        this.value = this.value.replace(/\D/g, '');
        
        // Limit to 10 digits
        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }
        
        if (this.value && validatePhone(this.value)) {
            clearError('phone');
        }
    });
    
    // Class selection validation
    classSelect.addEventListener('change', function() {
        if (this.value) {
            clearError('class');
        }
    });
    
    // Course selection validation
    courseSelect.addEventListener('change', function() {
        if (this.value) {
            clearError('course');
        }
    });
}

/* ============================================
   INTERSECTION OBSERVER FOR ANIMATIONS
   ============================================ */
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger counter animation for counter elements
                if (entry.target.classList.contains('results-counter') || 
                    entry.target.closest('.hero-stats')) {
                    animateCounters();
                }
            }
        });
    }, observerOptions);
    
    // Observe all reveal elements
    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });
    
    // Observe counter sections
    document.querySelectorAll('.results-counter, .hero-stats').forEach(element => {
        observer.observe(element);
    });
}

/* ============================================
   LAZY LOADING IMAGES
   ============================================ */
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Trigger load
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

/* ============================================
   SCROLL PERFORMANCE OPTIMIZATION
   ============================================ */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimized scroll handler
const handleScroll = throttle(() => {
    handleNavbarScroll();
    handleBackToTop();
    updateActiveNavLink();
    revealOnScroll();
}, 100);

/* ============================================
   PROGRAM CARD INTERACTIONS
   ============================================ */
function setupProgramCards() {
    const programCards = document.querySelectorAll('.program-card');
    
    programCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

/* ============================================
   TOPPER CARD INTERACTIONS
   ============================================ */
function setupTopperCards() {
    const topperCards = document.querySelectorAll('.topper-card');
    
    topperCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const badge = this.querySelector('.topper-rank-badge');
            if (badge) {
                badge.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const badge = this.querySelector('.topper-rank-badge');
            if (badge) {
                badge.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

/* ============================================
   FACULTY CARD INTERACTIONS
   ============================================ */
function setupFacultyCards() {
    const facultyCards = document.querySelectorAll('.faculty-card');
    
    facultyCards.forEach(card => {
        const overlay = card.querySelector('.faculty-overlay');
        
        if (overlay) {
            card.addEventListener('mouseenter', function() {
                overlay.style.opacity = '1';
            });
            
            card.addEventListener('mouseleave', function() {
                overlay.style.opacity = '0';
            });
        }
    });
}

/* ============================================
   TESTIMONIAL CARD INTERACTIONS
   ============================================ */
function setupTestimonialCards() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const quote = this.querySelector('.testimonial-quote');
            if (quote) {
                quote.style.transform = 'rotate(10deg) scale(1.2)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const quote = this.querySelector('.testimonial-quote');
            if (quote) {
                quote.style.transform = 'rotate(0deg) scale(1)';
            }
        });
    });
}

/* ============================================
   PAGE LOAD ANIMATIONS
   ============================================ */
function initializePageAnimations() {
    // Trigger initial animations
    setTimeout(() => {
        revealOnScroll();
    }, 100);
    
    // Animate hero elements
    const heroElements = document.querySelectorAll('.fade-in-up');
    heroElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
        }, index * 200);
    });
}

/* ============================================
   KEYBOARD ACCESSIBILITY
   ============================================ */
function setupKeyboardAccessibility() {
    // Allow Enter key to submit form
    const formInputs = admissionForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.tagName !== 'TEXTAREA') {
                e.preventDefault();
                admissionForm.requestSubmit();
            }
        });
    });
    
    // ESC key to close mobile menu
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

/* ============================================
   PREVENT ANIMATION ON PAGE LOAD
   ============================================ */
function preventInitialAnimations() {
    document.body.classList.add('preload');
    
    setTimeout(() => {
        document.body.classList.remove('preload');
    }, 100);
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

// Get current year for copyright
function updateCopyrightYear() {
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = `© ${currentYear} Elite Academy. All rights reserved.`;
    }
}

// Detect mobile device
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Add mobile class to body
function detectMobileDevice() {
    if (isMobileDevice()) {
        document.body.classList.add('mobile-device');
    }
}

/* ============================================
   INITIALIZATION
   ============================================ */
function init() {
    // Prevent animation flash on load
    preventInitialAnimations();
    
    // Detect mobile device
    detectMobileDevice();
    
    // Set up event listeners
    window.addEventListener('scroll', handleScroll);
    hamburger.addEventListener('click', toggleMobileMenu);
    backToTop.addEventListener('click', scrollToTop);
    admissionForm.addEventListener('submit', handleFormSubmit);
    
    // Navigation link event listeners
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });
    
    // Set up form validation
    setupRealTimeValidation();
    
    // Set up Intersection Observer
    setupIntersectionObserver();
    
    // Set up lazy loading
    setupLazyLoading();
    
    // Set up card interactions
    setupProgramCards();
    setupTopperCards();
    setupFacultyCards();
    setupTestimonialCards();
    
    // Set up keyboard accessibility
    setupKeyboardAccessibility();
    
    // Initialize page animations
    initializePageAnimations();
    
    // Update copyright year
    updateCopyrightYear();
    
    // Initial calls
    handleNavbarScroll();
    handleBackToTop();
    updateActiveNavLink();
    
    console.log('✨ Elite Academy website initialized successfully!');
}

/* ============================================
   RUN ON DOM CONTENT LOADED
   ============================================ */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

/* ============================================
   PERFORMANCE MONITORING (Optional)
   ============================================ */
if ('performance' in window) {
    window.addEventListener('load', () => {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page load time: ${pageLoadTime}ms`);
    });
}

/* ============================================
   ERROR HANDLING
   ============================================ */
window.addEventListener('error', (e) => {
    console.error('Error occurred:', e.error);
});

/* ============================================
   EXPORT FOR TESTING (if needed)
   ============================================ */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validatePhone,
        validateName,
        validateForm
    };
}
