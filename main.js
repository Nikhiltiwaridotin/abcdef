// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeTabs();
    initializeForms();
    initializeScrollEffects();
    initializeAnimations();
    initializeNotificationSystem();
    initializeAOS();
    initializeDonationSystem();
    initializeTransparencyDashboard();
});

// Initialize AOS Animations
function initializeAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }
}

// Navigation System
function initializeNavigation() {
    const hamburger = document.querySelector('.navbar-toggler');
    const navMenu = document.querySelector('.navbar-collapse');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('show');
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show');
            });
        });
    }

    // Navbar scroll effect
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Smooth scrolling for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Active navigation highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    });
}

// Tab System
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and target pane
            this.classList.add('active');
            const targetPane = document.querySelector(`.tab-pane[data-tab="${target}"]`);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
}

// Form Handling
function initializeForms() {
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Farmer Registration Form
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistrationForm);
    }

    // Farmer Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginForm);
    }

    // Application Tracking Form
    const trackingForm = document.getElementById('trackingForm');
    if (trackingForm) {
        trackingForm.addEventListener('submit', handleTrackingForm);
    }
}

// Contact Form Handler
async function handleContactForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const btnText = submitButton.querySelector('.btn-text');
    const btnLoader = submitButton.querySelector('.btn-loader');
    
    // Show loading state
    submitButton.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';
    
    try {
        const formData = new FormData(form);
        
        // If WordPress AJAX is available, use it
        if (typeof bharti_ajax !== 'undefined') {
            formData.append('action', 'contact_form');
            formData.append('nonce', bharti_ajax.nonce);
            
            const response = await fetch(bharti_ajax.ajax_url, {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (data.success) {
                showNotification('success', 'Message sent successfully! We will get back to you soon.');
                form.reset();
            } else {
                showNotification('error', data.data || 'Failed to send message. Please try again.');
            }
        } else {
            // Fallback for non-WordPress environment
            showNotification('success', 'Message sent successfully! We will get back to you soon.');
            form.reset();
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification('error', 'An error occurred. Please try again.');
    } finally {
        // Reset button state
        submitButton.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// Registration Form Handler
async function handleRegistrationForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        showNotification('success', 'Registration successful! Please check your email for verification.');
        form.reset();
    } catch (error) {
        showNotification('error', 'Registration failed. Please try again.');
    }
}

// Login Form Handler
async function handleLoginForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        showNotification('success', 'Login successful! Redirecting to dashboard...');
        form.reset();
        
        // Simulate redirect
        setTimeout(() => {
            window.location.href = '#farmer-portal';
        }, 2000);
    } catch (error) {
        showNotification('error', 'Login failed. Please check your credentials.');
    }
}

// Tracking Form Handler
async function handleTrackingForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const trackingResults = document.getElementById('trackingResults');
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Show tracking results
        if (trackingResults) {
            trackingResults.style.display = 'block';
            trackingResults.scrollIntoView({ behavior: 'smooth' });
        }
        
        showNotification('success', 'Application found! Check the details below.');
    } catch (error) {
        showNotification('error', 'Application not found. Please check your tracking number.');
    }
}

// Scroll Effects
function initializeScrollEffects() {
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.initiative-card, .disaster-card, .transparency-card, .portal-card');
    animateElements.forEach(el => observer.observe(el));
}

// Animation System
function initializeAnimations() {
    // Counter animations
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
}

// Counter Animation
function animateCounter(element, target) {
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        // Format number with commas
        const formattedNumber = Math.floor(current).toLocaleString();
        element.textContent = formattedNumber;
    }, 16);
}

// Notification System
function initializeNotificationSystem() {
    // Create notification container if it doesn't exist
    if (!document.getElementById('notificationContainer')) {
        const container = document.createElement('div');
        container.id = 'notificationContainer';
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
}

// Show Notification
function showNotification(type, message) {
    const container = document.getElementById('notificationContainer');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    notification.innerHTML = `
        <div class="notification-header">
            <span class="notification-title">${type.charAt(0).toUpperCase() + type.slice(1)}</span>
            <button class="notification-close">&times;</button>
        </div>
        <div class="notification-message">${message}</div>
    `;

    container.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('slide-out');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.classList.add('slide-out');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
}

// Donation System
function initializeDonationSystem() {
    const donationButtons = document.querySelectorAll('.donation-options button');
    const customAmountInput = document.getElementById('customAmount');
    const donateButton = document.querySelector('.donation-card .btn-primary');

    // Donation amount selection
    donationButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            donationButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Clear custom amount
            if (customAmountInput) {
                customAmountInput.value = '';
            }
        });
    });

    // Custom amount input
    if (customAmountInput) {
        customAmountInput.addEventListener('input', function() {
            if (this.value) {
                donationButtons.forEach(btn => btn.classList.remove('active'));
            }
        });
    }

    // Process donation
    if (donateButton) {
        donateButton.addEventListener('click', processDonation);
    }
}

// Process Donation
function processDonation() {
    const activeButton = document.querySelector('.donation-options button.active');
    const customAmount = document.getElementById('customAmount');
    
    let amount = 0;
    
    if (activeButton) {
        amount = parseInt(activeButton.getAttribute('data-amount'));
    } else if (customAmount && customAmount.value) {
        amount = parseInt(customAmount.value);
    }
    
    if (amount > 0) {
        showNotification('success', `Thank you for your donation of ₹${amount.toLocaleString()}! Redirecting to payment gateway...`);
        
        // Simulate payment gateway redirect
        setTimeout(() => {
            showNotification('info', 'Payment gateway integration would be implemented here.');
        }, 2000);
    } else {
        showNotification('warning', 'Please select a donation amount or enter a custom amount.');
    }
}

// Transparency Dashboard
function initializeTransparencyDashboard() {
    // Initialize counters with random values for demo
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        if (target > 0) {
            // Set initial value to 0
            counter.textContent = '0';
        }
    });
}

// Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        const errorElement = input.parentNode.querySelector('.error-message');
        
        if (!input.value.trim()) {
            showFieldError(input, 'This field is required');
            isValid = false;
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
            showFieldError(input, 'Please enter a valid email address');
            isValid = false;
        } else {
            clearFieldError(input);
        }
    });

    return isValid;
}

// Show Field Error
function showFieldError(input, message) {
    input.classList.add('error');
    const errorElement = input.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Clear Field Error
function clearFieldError(input) {
    input.classList.remove('error');
    const errorElement = input.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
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

// Initialize scroll effects with throttling
window.addEventListener('scroll', throttle(function() {
    // Any scroll-based effects can be added here
}, 16));

// Export functions for global access
window.bhartiKrishiFoundation = {
    showNotification,
    processDonation,
    validateForm
};