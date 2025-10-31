import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingData, setBookingData] = useState({
    pickup: '',
    destination: '',
    date: '',
    time: '',
    passengers: '',
    phone: ''
  });

  const openModal = () => {
    setIsModalOpen(true);
    // Set default date and time
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    now.setMinutes(now.getMinutes() + 30);
    const timeString = now.toTimeString().slice(0, 5);
    
    setBookingData(prev => ({
      ...prev,
      date: today,
      time: timeString
    }));
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setBookingData({
      pickup: '',
      destination: '',
      date: '',
      time: '',
      passengers: '',
      phone: ''
    });
  };

  const updateBookingData = (field, value) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const submitBooking = (data) => {
    // In a real application, you would send this data to your backend
    console.log('Booking submitted:', data);
    
    // Show success notification
    showNotification(`
      Booking request submitted successfully!
      
      Details:
      • Pickup: ${data.pickup}
      • Destination: ${data.destination}
      • Date: ${formatDate(data.date)}
      • Time: ${data.time}
      • Passengers: ${data.passengers}
      ${data.phone ? `• Phone: ${data.phone}` : ''}
      
      You will receive a confirmation call within 5 minutes.
    `, 'success');
    
    closeModal();
  };

  const showNotification = (message, type = 'info') => {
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
  };

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const value = {
    isModalOpen,
    bookingData,
    openModal,
    closeModal,
    updateBookingData,
    submitBooking,
    showNotification
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};