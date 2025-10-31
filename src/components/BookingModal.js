import React, { useState, useEffect } from 'react';
import { useBooking } from '../hooks/useBooking';

const BookingModal = () => {
  const { 
    isModalOpen, 
    bookingData, 
    closeModal, 
    updateBookingData, 
    submitBooking,
    showNotification 
  } = useBooking();
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isModalOpen]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!bookingData.pickup.trim()) {
      newErrors.pickup = 'Pickup location is required';
    }
    
    if (!bookingData.destination.trim()) {
      newErrors.destination = 'Destination is required';
    }
    
    if (!bookingData.date) {
      newErrors.date = 'Date is required';
    }
    
    if (!bookingData.time) {
      newErrors.time = 'Time is required';
    }
    
    if (!bookingData.passengers) {
      newErrors.passengers = 'Number of passengers is required';
    }
    
    if (!bookingData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(bookingData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Validate date is not in the past
    const selectedDateTime = new Date(`${bookingData.date}T${bookingData.time}`);
    const now = new Date();
    
    if (selectedDateTime < now) {
      newErrors.datetime = 'Please select a future date and time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      submitBooking(bookingData);
    } else {
      showNotification('Please fill in all required fields correctly', 'error');
    }
  };

  const handleInputChange = (field, value) => {
    updateBookingData(field, value);
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  if (!isModalOpen) return null;

  return (
    <div className="modal" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>Book Your Taxi</h2>
          <button 
            className="close-btn"
            onClick={closeModal}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
        
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="modal-pickup">Pickup Location *</label>
              <input
                type="text"
                id="modal-pickup"
                value={bookingData.pickup}
                onChange={(e) => handleInputChange('pickup', e.target.value)}
                placeholder="Enter pickup address"
                className={errors.pickup ? 'error' : ''}
              />
              {errors.pickup && <span className="error-message">{errors.pickup}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="modal-destination">Destination *</label>
              <input
                type="text"
                id="modal-destination"
                value={bookingData.destination}
                onChange={(e) => handleInputChange('destination', e.target.value)}
                placeholder="Enter destination"
                className={errors.destination ? 'error' : ''}
              />
              {errors.destination && <span className="error-message">{errors.destination}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="modal-date">Date *</label>
                <input
                  type="date"
                  id="modal-date"
                  value={bookingData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className={errors.date ? 'error' : ''}
                />
                {errors.date && <span className="error-message">{errors.date}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="modal-time">Time *</label>
                <input
                  type="time"
                  id="modal-time"
                  value={bookingData.time}
                  onChange={(e) => handleInputChange('time', e.target.value)}
                  className={errors.time ? 'error' : ''}
                />
                {errors.time && <span className="error-message">{errors.time}</span>}
              </div>
            </div>

            {errors.datetime && (
              <div className="error-message datetime-error">{errors.datetime}</div>
            )}

            <div className="form-group">
              <label htmlFor="modal-passengers">Number of Passengers *</label>
              <select
                id="modal-passengers"
                value={bookingData.passengers}
                onChange={(e) => handleInputChange('passengers', e.target.value)}
                className={errors.passengers ? 'error' : ''}
              >
                <option value="">Select passengers</option>
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
                <option value="5+">5+ Passengers</option>
              </select>
              {errors.passengers && <span className="error-message">{errors.passengers}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="modal-phone">Phone Number *</label>
              <input
                type="tel"
                id="modal-phone"
                value={bookingData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="Your phone number"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <button type="submit" className="submit-button">
              <i className="fas fa-check"></i>
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;