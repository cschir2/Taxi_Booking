import React from 'react';
import { useBooking } from '../hooks/useBooking';

const About = () => {
  const { openModal } = useBooking();

  const teamMembers = [
    {
      name: 'John Anderson',
      position: 'CEO & Founder',
      description: 'With over 15 years in transportation and logistics, John leads our company with a vision for innovation and customer excellence.',
      icon: 'fas fa-user-tie'
    },
    {
      name: 'Sarah Mitchell',
      position: 'Head of Operations',
      description: 'Sarah ensures our daily operations run smoothly and our drivers provide the best possible service to our customers.',
      icon: 'fas fa-user-friends'
    },
    {
      name: 'Mike Chen',
      position: 'CTO',
      description: 'Mike oversees our technology infrastructure, ensuring our platform is reliable, secure, and user-friendly.',
      icon: 'fas fa-laptop-code'
    },
    {
      name: 'Lisa Rodriguez',
      position: 'Customer Relations Manager',
      description: 'Lisa leads our customer service team, ensuring every customer interaction exceeds expectations.',
      icon: 'fas fa-handshake'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Happy Customers' },
    { number: '100+', label: 'Professional Drivers' },
    { number: '24/7', label: 'Service Availability' },
    { number: '99.9%', label: 'On-Time Performance' }
  ];

  const reasons = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Safety First',
      description: 'All our drivers undergo thorough background checks and regular safety training. Our vehicles are regularly inspected and maintained.'
    },
    {
      icon: 'fas fa-clock',
      title: 'Reliable Service',
      description: 'We pride ourselves on punctuality and reliability. Our advanced dispatch system ensures minimal wait times.'
    },
    {
      icon: 'fas fa-dollar-sign',
      title: 'Transparent Pricing',
      description: 'No hidden fees or surge pricing. Our upfront pricing model ensures you know exactly what you\'ll pay.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Easy Booking',
      description: 'Book through our website, mobile app, or phone. Multiple payment options for your convenience.'
    },
    {
      icon: 'fas fa-headset',
      title: '24/7 Support',
      description: 'Our customer support team is available round the clock to assist you with any queries or concerns.'
    },
    {
      icon: 'fas fa-leaf',
      title: 'Eco-Friendly',
      description: 'We\'re committed to reducing our carbon footprint with hybrid and electric vehicles in our fleet.'
    }
  ];

  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>About Book A Taxi</h1>
          <p>Your trusted transportation partner since 2020</p>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2020, Book A Taxi has been revolutionizing urban transportation with our 
                commitment to reliability, safety, and customer satisfaction. What started as a small 
                local service has grown into a comprehensive transportation solution serving thousands 
                of customers daily.
              </p>
              
              <p>
                We understand that transportation is more than just getting from point A to point B. 
                It's about providing peace of mind, comfort, and reliability when you need it most. 
                Whether you're heading to an important business meeting, catching a flight, or simply 
                need a safe ride home, we're here for you.
              </p>

              <div className="stats">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <h3>{stat.number}</h3>
                    <p>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <i className="fas fa-users"></i>
                <p>Our Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision">
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card">
              <div className="mv-icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide safe, reliable, and affordable transportation services that connect 
                people to their destinations while contributing to a more sustainable urban 
                mobility ecosystem.
              </p>
            </div>
            <div className="mv-card">
              <div className="mv-icon">
                <i className="fas fa-eye"></i>
              </div>
              <h3>Our Vision</h3>
              <p>
                To become the leading transportation platform that makes urban mobility accessible, 
                efficient, and enjoyable for everyone, while setting new standards for customer 
                service excellence.
              </p>
            </div>
            <div className="mv-card">
              <div className="mv-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>Our Values</h3>
              <p>
                Safety first, customer satisfaction, integrity in all dealings, environmental 
                responsibility, and continuous innovation to improve our services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="container">
          <h2>Meet Our Leadership Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-image">
                  <i className={member.icon}></i>
                </div>
                <h3>{member.name}</h3>
                <p className="position">{member.position}</p>
                <p>{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose Book A Taxi?</h2>
          <div className="reasons-grid">
            {reasons.map((reason, index) => (
              <div key={index} className="reason-card">
                <i className={reason.icon}></i>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Experience the Difference?</h2>
          <p>Join thousands of satisfied customers who trust Book A Taxi for their transportation needs</p>
          <div className="cta-buttons">
            <button className="cta-button primary" onClick={openModal}>
              <i className="fas fa-taxi"></i>
              Book Your Ride
            </button>
            <a href="tel:+15551234567" className="cta-button secondary">
              <i className="fas fa-phone"></i>
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;