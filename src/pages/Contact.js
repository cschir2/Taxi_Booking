import React, { useState } from 'react';
import { useBooking } from '../hooks/useBooking';

const Contact = () => {
  const { openModal, showNotification } = useBooking();
  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    newsletter: false
  });
  const [errors, setErrors] = useState({});

  const contactCards = [
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      content: [
        { label: 'Booking Hotline:', value: '+1 (555) 123-4567' },
        { label: 'Customer Service:', value: '+1 (555) 123-4568' }
      ],
      availability: 'Available 24/7'
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      content: [
        { label: 'General Inquiries:', value: 'info@bookatasi.com' },
        { label: 'Support:', value: 'support@bookatasi.com' }
      ],
      availability: 'Response within 2 hours'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Address',
      content: [
        { label: 'Head Office:', value: '123 Transportation Street' },
        { label: '', value: 'City, State 12345' },
        { label: '', value: 'United States' }
      ],
      availability: 'Mon-Fri: 9AM-6PM'
    },
    {
      icon: 'fas fa-clock',
      title: 'Business Hours',
      content: [
        { label: 'Taxi Service:', value: '24/7 - Every day' },
        { label: 'Office Hours:', value: 'Monday - Friday: 9AM - 6PM' },
        { label: '', value: 'Saturday: 10AM - 4PM' },
        { label: '', value: 'Sunday: Closed' }
      ],
      availability: ''
    }
  ];

  const faqItems = [
    {
      question: 'How do I book a taxi?',
      answer: 'You can book a taxi through our website, mobile app, or by calling our hotline at +1 (555) 123-4567. Online booking is available 24/7.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept cash, all major credit cards, debit cards, and mobile payment methods like Apple Pay and Google Pay.'
    },
    {
      question: 'Can I cancel my booking?',
      answer: 'Yes, you can cancel your booking up to 10 minutes before the scheduled pickup time without any charges.'
    },
    {
      question: 'Do you provide airport transfers?',
      answer: 'Yes, we offer dedicated airport transfer services with flight monitoring and meet & greet options.'
    },
    {
      question: 'Are your vehicles insured?',
      answer: 'All our vehicles are fully insured and regularly inspected for safety. Our drivers are licensed and background-checked.'
    },
    {
      question: 'Do you offer corporate accounts?',
      answer: 'Yes, we provide corporate accounts with monthly billing, volume discounts, and dedicated account management.'
    }
  ];

  const handleInputChange = (field, value) => {
    setContactForm(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!contactForm.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!contactForm.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!contactForm.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!contactForm.subject) {
      newErrors.subject = 'Subject is required';
    }

    if (!contactForm.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // In a real application, you would send this data to your backend
      console.log('Contact form submitted:', contactForm);

      showNotification(`
        Thank you for contacting us, ${contactForm.firstName}!
        
        We have received your message regarding: ${contactForm.subject}
        
        We will respond to your inquiry within 24 hours at ${contactForm.email}.
      `, 'success');

      // Reset form
      setContactForm({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        newsletter: false
      });
    } else {
      showNotification('Please fill in all required fields correctly', 'error');
    }
  };

  return (
    <div className="contact-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with us - we're here to help 24/7</p>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactCards.map((card, index) => (
              <div key={index} className="contact-card">
                <div className="contact-icon">
                  <i className={card.icon}></i>
                </div>
                <h3>{card.title}</h3>
                {card.content.map((item, idx) => (
                  <p key={idx}>
                    {item.label && <strong>{item.label}</strong>}
                    {item.value}
                  </p>
                ))}
                {card.availability && (
                  <p className="availability">{card.availability}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-form-wrapper">
              <h2>Send Us a Message</h2>
              <p>
                Have a question, complaint, or suggestion? We'd love to hear from you. Fill out the 
                form below and we'll get back to you as soon as possible.
              </p>
              
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="first-name">First Name *</label>
                    <input 
                      type="text" 
                      id="first-name" 
                      value={contactForm.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className={errors.firstName ? 'error' : ''}
                    />
                    {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="last-name">Last Name *</label>
                    <input 
                      type="text" 
                      id="last-name" 
                      value={contactForm.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className={errors.lastName ? 'error' : ''}
                    />
                    {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input 
                      type="email" 
                      id="email" 
                      value={contactForm.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      value={contactForm.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select 
                    id="subject" 
                    value={contactForm.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className={errors.subject ? 'error' : ''}
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="booking">Booking Issue</option>
                    <option value="complaint">Complaint</option>
                    <option value="compliment">Compliment</option>
                    <option value="corporate">Corporate Services</option>
                    <option value="lost-found">Lost & Found</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && <span className="error-message">{errors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea 
                    id="message" 
                    rows="6" 
                    value={contactForm.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Please describe your inquiry in detail..."
                    className={errors.message ? 'error' : ''}
                  />
                  {errors.message && <span className="error-message">{errors.message}</span>}
                </div>

                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={contactForm.newsletter}
                      onChange={(e) => handleInputChange('newsletter', e.target.checked)}
                    />
                    <span className="checkmark"></span>
                    Subscribe to our newsletter for updates and special offers
                  </label>
                </div>

                <button type="submit" className="submit-button">
                  <i className="fas fa-paper-plane"></i>
                  Send Message
                </button>
              </form>
            </div>

            <div className="contact-sidebar">
              <div className="sidebar-card">
                <h3>Quick Booking</h3>
                <p>Need a taxi right now? Use our quick booking service.</p>
                <button className="sidebar-button" onClick={openModal}>
                  <i className="fas fa-taxi"></i>
                  Book Now
                </button>
              </div>

              <div className="sidebar-card">
                <h3>Emergency Contact</h3>
                <p>For urgent matters or emergencies during your ride.</p>
                <a href="tel:+15551234567" className="sidebar-button emergency">
                  <i className="fas fa-exclamation-triangle"></i>
                  Emergency: (555) 123-4567
                </a>
              </div>

              <div className="sidebar-card">
                <h3>Corporate Accounts</h3>
                <p>Interested in setting up a corporate account?</p>
                <a href="mailto:corporate@bookatasi.com" className="sidebar-button">
                  <i className="fas fa-briefcase"></i>
                  Corporate Inquiries
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            {faqItems.map((item, index) => (
              <div key={index} className="faq-item">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2>Find Us</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <i className="fas fa-map"></i>
              <h3>Interactive Map</h3>
              <p>123 Transportation Street<br />City, State 12345</p>
              <div className="map-buttons">
                <button className="map-button">
                  <i className="fas fa-directions"></i>
                  Get Directions
                </button>
                <button className="map-button">
                  <i className="fas fa-street-view"></i>
                  Street View
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Book your next ride or contact us for any questions you may have</p>
          <div className="cta-buttons">
            <button className="cta-button primary" onClick={openModal}>
              <i className="fas fa-taxi"></i>
              Book Your Ride
            </button>
            <a href="tel:+15551234567" className="cta-button secondary">
              <i className="fas fa-phone"></i>
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;