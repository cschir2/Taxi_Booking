import React, { useState } from 'react';
import { useBooking } from '../hooks/useBooking';

const Home = () => {
  const { openModal, showNotification } = useBooking();
  const [quickBookingData, setQuickBookingData] = useState({
    pickup: '',
    destination: '',
    date: new Date().toISOString().split('T')[0],
    time: (() => {
      const now = new Date();
      now.setMinutes(now.getMinutes() + 30);
      return now.toTimeString().slice(0, 5);
    })(),
    passengers: ''
  });

  const handleQuickBookingSubmit = (e) => {
    e.preventDefault();
    
    const requiredFields = ['pickup', 'destination', 'date', 'time', 'passengers'];
    const missingFields = requiredFields.filter(field => !quickBookingData[field]);
    
    if (missingFields.length > 0) {
      showNotification('Please fill in all required fields', 'error');
      return;
    }

    // Validate date is not in the past
    const selectedDateTime = new Date(`${quickBookingData.date}T${quickBookingData.time}`);
    const now = new Date();
    
    if (selectedDateTime < now) {
      showNotification('Please select a future date and time', 'error');
      return;
    }

    showNotification(`
      Quick booking search completed!
      
      Details:
      • Pickup: ${quickBookingData.pickup}
      • Destination: ${quickBookingData.destination}
      • Date: ${new Date(quickBookingData.date).toLocaleDateString()}
      • Time: ${quickBookingData.time}
      • Passengers: ${quickBookingData.passengers}
      
      Please click "Book Now" to complete your reservation.
    `, 'success');
  };

  const handleInputChange = (field, value) => {
    setQuickBookingData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1>Book Your Taxi Instantly</h1>
            <p>Fast, reliable, and comfortable rides at your fingertips. Available 24/7 in your city.</p>
            <button className="cta-button" onClick={openModal}>
              <i className="fas fa-car"></i>
              Book Now
            </button>
          </div>
          <div className="hero-image">
            <i className="fas fa-taxi hero-icon"></i>
          </div>
        </div>
      </section>

      {/* Quick Booking Form */}
      <section className="quick-booking">
        <div className="container">
          <h2>Quick Booking</h2>
          <form className="booking-form" onSubmit={handleQuickBookingSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="pickup-location">Pickup Location</label>
                <input 
                  type="text" 
                  id="pickup-location" 
                  value={quickBookingData.pickup}
                  onChange={(e) => handleInputChange('pickup', e.target.value)}
                  placeholder="Enter pickup address" 
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="destination">Destination</label>
                <input 
                  type="text" 
                  id="destination" 
                  value={quickBookingData.destination}
                  onChange={(e) => handleInputChange('destination', e.target.value)}
                  placeholder="Enter destination" 
                  required 
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="pickup-date">Pickup Date</label>
                <input 
                  type="date" 
                  id="pickup-date" 
                  value={quickBookingData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="pickup-time">Pickup Time</label>
                <input 
                  type="time" 
                  id="pickup-time" 
                  value={quickBookingData.time}
                  onChange={(e) => handleInputChange('time', e.target.value)}
                  required 
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="passengers">Number of Passengers</label>
                <select 
                  id="passengers" 
                  value={quickBookingData.passengers}
                  onChange={(e) => handleInputChange('passengers', e.target.value)}
                  required
                >
                  <option value="">Select passengers</option>
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4 Passengers</option>
                  <option value="5+">5+ Passengers</option>
                </select>
              </div>
              <div className="form-group">
                <button type="submit" className="submit-button">
                  <i className="fas fa-search"></i>
                  Find Taxi
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Why Choose Book A Taxi?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <i className="fas fa-clock"></i>
              <h3>24/7 Service</h3>
              <p>Available round the clock for all your transportation needs</p>
            </div>
            <div className="feature-card">
              <i className="fas fa-shield-alt"></i>
              <h3>Safe & Secure</h3>
              <p>Licensed drivers and GPS tracking for your safety</p>
            </div>
            <div className="feature-card">
              <i className="fas fa-dollar-sign"></i>
              <h3>Affordable Rates</h3>
              <p>Competitive pricing with no hidden charges</p>
            </div>
            <div className="feature-card">
              <i className="fas fa-mobile-alt"></i>
              <h3>Easy Booking</h3>
              <p>Book instantly through our website or mobile app</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Book Your Ride?</h2>
          <p>Join thousands of satisfied customers who trust us for their daily commute</p>
          <div className="cta-buttons">
            <button className="cta-button primary" onClick={openModal}>
              <i className="fas fa-taxi"></i>
              Book Now
            </button>
            <a href="tel:+15551234567" className="cta-button secondary">
              <i className="fas fa-phone"></i>
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;