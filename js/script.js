// Book A Taxi - JavaScript Functionality

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupMobileMenu();
    setupBookingModal();
    setupForms();
    setupDateTimeDefaults();
    setupScrollEffects();
    setupAnimations();
}

// Mobile Menu Functionality
function setupMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileMenu.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
    }
}

// Booking Modal Functionality
function setupBookingModal() {
    const modal = document.getElementById('bookingModal');
    const modalForm = document.getElementById('bookingModalForm');
    
    if (modal && modalForm) {
        // Setup modal form submission
        modalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleBookingSubmission(this);
        });
    }
}

// Open Booking Modal
function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Set default date and time
        setDefaultDateTime();
        
        // Focus on first input
        const firstInput = modal.querySelector('input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
}

// Close Booking Modal
function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Reset form
        const form = document.getElementById('bookingModalForm');
        if (form) {
            form.reset();
        }
    }
}

// Setup Forms
function setupForms() {
    // Quick Booking Form
    const quickBookingForm = document.getElementById('quickBookingForm');
    if (quickBookingForm) {
        quickBookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleQuickBooking(this);
        });
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmission(this);
        });
    }
    
    // Add input validation
    setupInputValidation();
}

// Setup Input Validation
function setupInputValidation() {
    const inputs = document.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });
        
        input.addEventListener('input', function() {
            clearValidationError(this);
        });
    });
}

// Validate Input
function validateInput(input) {
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    if (input.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    } else if (input.type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
    } else if (input.type === 'tel' && value && !isValidPhone(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
    }
    
    if (!isValid) {
        showValidationError(input, errorMessage);
    } else {
        clearValidationError(input);
    }
    
    return isValid;
}

// Show Validation Error
function showValidationError(input, message) {
    clearValidationError(input);
    
    input.style.borderColor = '#e74c3c';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'validation-error';
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '5px';
    errorDiv.textContent = message;
    
    input.parentNode.appendChild(errorDiv);
}

// Clear Validation Error
function clearValidationError(input) {
    input.style.borderColor = '#e0e0e0';
    
    const errorDiv = input.parentNode.querySelector('.validation-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Validation Helper Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Setup Date and Time Defaults
function setupDateTimeDefaults() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const timeInputs = document.querySelectorAll('input[type="time"]');
    
    // Set default date to today
    dateInputs.forEach(input => {
        if (!input.value) {
            const today = new Date().toISOString().split('T')[0];
            input.value = today;
        }
        
        // Set minimum date to today
        input.min = new Date().toISOString().split('T')[0];
    });
    
    // Set default time to current time + 30 minutes
    timeInputs.forEach(input => {
        if (!input.value) {
            const now = new Date();
            now.setMinutes(now.getMinutes() + 30);
            const timeString = now.toTimeString().slice(0, 5);
            input.value = timeString;
        }
    });
}

// Set Default Date and Time for Modal
function setDefaultDateTime() {
    const modalDate = document.getElementById('modal-date');
    const modalTime = document.getElementById('modal-time');
    
    if (modalDate) {
        const today = new Date().toISOString().split('T')[0];
        modalDate.value = today;
        modalDate.min = today;
    }
    
    if (modalTime) {
        const now = new Date();
        now.setMinutes(now.getMinutes() + 30);
        const timeString = now.toTimeString().slice(0, 5);
        modalTime.value = timeString;
    }
}

// Handle Quick Booking
function handleQuickBooking(form) {
    const formData = new FormData(form);
    const bookingData = {
        pickup: formData.get('pickup-location'),
        destination: formData.get('destination'),
        date: formData.get('pickup-date'),
        time: formData.get('pickup-time'),
        passengers: formData.get('passengers')
    };
    
    if (validateBookingData(bookingData)) {
        showBookingConfirmation(bookingData);
    }
}

// Handle Booking Modal Submission
function handleBookingSubmission(form) {
    const formData = new FormData(form);
    const bookingData = {
        pickup: formData.get('pickup'),
        destination: formData.get('destination'),
        date: formData.get('date'),
        time: formData.get('time'),
        passengers: formData.get('passengers'),
        phone: formData.get('phone')
    };
    
    if (validateBookingData(bookingData)) {
        showBookingConfirmation(bookingData);
        closeBookingModal();
    }
}

// Validate Booking Data
function validateBookingData(data) {
    const requiredFields = ['pickup', 'destination', 'date', 'time', 'passengers'];
    
    for (let field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            showNotification('Please fill in all required fields', 'error');
            return false;
        }
    }
    
    // Validate date is not in the past
    const selectedDate = new Date(data.date + 'T' + data.time);
    const now = new Date();
    
    if (selectedDate < now) {
        showNotification('Please select a future date and time', 'error');
        return false;
    }
    
    return true;
}

// Show Booking Confirmation
function showBookingConfirmation(bookingData) {
    const message = `
        Booking request submitted successfully!
        
        Details:
        • Pickup: ${bookingData.pickup}
        • Destination: ${bookingData.destination}
        • Date: ${formatDate(bookingData.date)}
        • Time: ${bookingData.time}
        • Passengers: ${bookingData.passengers}
        ${bookingData.phone ? `• Phone: ${bookingData.phone}` : ''}
        
        You will receive a confirmation call within 5 minutes.
    `;
    
    showNotification(message, 'success');
    
    // In a real application, you would send this data to your backend
    console.log('Booking Data:', bookingData);
}

// Handle Contact Form Submission
function handleContactFormSubmission(form) {
    const formData = new FormData(form);
    const contactData = {
        firstName: formData.get('first-name'),
        lastName: formData.get('last-name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        newsletter: formData.get('newsletter')
    };
    
    if (validateContactData(contactData)) {
        showContactConfirmation(contactData);
        form.reset();
    }
}

// Validate Contact Data
function validateContactData(data) {
    const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message'];
    
    for (let field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            showNotification('Please fill in all required fields', 'error');
            return false;
        }
    }
    
    if (!isValidEmail(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    return true;
}

// Show Contact Confirmation
function showContactConfirmation(contactData) {
    const message = `
        Thank you for contacting us, ${contactData.firstName}!
        
        We have received your message regarding: ${contactData.subject}
        
        We will respond to your inquiry within 24 hours at ${contactData.email}.
    `;
    
    showNotification(message, 'success');
    
    // In a real application, you would send this data to your backend
    console.log('Contact Data:', contactData);
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 3000;
        max-width: 400px;
        white-space: pre-line;
        font-size: 0.9rem;
        line-height: 1.4;
        animation: slideInRight 0.3s ease-out;
    `;
    
    notification.textContent = message;
    
    // Add close button
    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 15px;
        font-size: 20px;
        cursor: pointer;
        line-height: 1;
    `;
    closeBtn.onclick = () => notification.remove();
    notification.appendChild(closeBtn);
    
    document.body.appendChild(notification);
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 8000);
}

// Setup Scroll Effects
function setupScrollEffects() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Header background on scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            } else {
                header.style.background = '#fff';
                header.style.backdropFilter = 'none';
            }
        }
    });
}

// Setup Animations
function setupAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.feature-card, .service-card, .team-member, .mv-card, .reason-card, .vehicle-card, .contact-card, .faq-item'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Utility Functions
function formatDate(dateString) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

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

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeBookingModal();
    }
});

// Handle escape key for modal
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeBookingModal();
    }
});

// Add CSS animations
const animationCSS = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

// Inject animation CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = animationCSS;
document.head.appendChild(styleSheet);

// Export functions for global use (if needed)
window.openBookingModal = openBookingModal;
window.closeBookingModal = closeBookingModal;