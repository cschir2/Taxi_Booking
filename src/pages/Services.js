import React from 'react';
import { useBooking } from '../hooks/useBooking';

const Services = () => {
  const { openModal } = useBooking();

  const services = [
    {
      title: 'City Rides',
      price: 'Starting from $8',
      icon: 'fas fa-car',
      features: [
        'Point-to-point transportation',
        'Real-time tracking',
        'Multiple payment options',
        'Professional drivers',
        'Clean, comfortable vehicles'
      ],
      featured: true
    },
    {
      title: 'Airport Transfer',
      price: 'Starting from $25',
      icon: 'fas fa-plane',
      features: [
        'Flight monitoring',
        'Meet & greet service',
        'Luggage assistance',
        '24/7 availability',
        'Fixed pricing'
      ],
      featured: true
    },
    {
      title: 'Corporate Travel',
      price: 'Custom Pricing',
      icon: 'fas fa-briefcase',
      features: [
        'Executive vehicles',
        'Monthly billing',
        'Priority booking',
        'Dedicated account manager',
        'Expense reporting'
      ],
      featured: false
    },
    {
      title: 'Long Distance',
      price: 'Per Mile Rate',
      icon: 'fas fa-route',
      features: [
        'Inter-city travel',
        'Comfortable seating',
        'Rest stops included',
        'Experienced drivers',
        'Competitive rates'
      ],
      featured: false
    },
    {
      title: 'Special Events',
      price: 'Custom Packages',
      icon: 'fas fa-glass-cheers',
      features: [
        'Weddings & parties',
        'Group transportation',
        'Luxury vehicles available',
        'Event coordination',
        'Special occasion rates'
      ],
      featured: false
    },
    {
      title: 'Medical Transport',
      price: 'Special Rates',
      icon: 'fas fa-plus-circle',
      features: [
        'Hospital appointments',
        'Wheelchair accessible',
        'Trained drivers',
        'Insurance billing',
        'Gentle handling'
      ],
      featured: false
    }
  ];

  const vehicles = [
    {
      type: 'Economy',
      capacity: 'Up to 4 passengers',
      price: 'Starting $8',
      icon: 'fas fa-car',
      features: ['Air conditioning', 'GPS tracking', 'Clean interior', 'Fuel efficient']
    },
    {
      type: 'Comfort',
      capacity: 'Up to 4 passengers',
      price: 'Starting $12',
      icon: 'fas fa-car-side',
      features: ['Premium interior', 'Extra legroom', 'Phone chargers', 'Quiet ride']
    },
    {
      type: 'SUV/Van',
      capacity: 'Up to 7 passengers',
      price: 'Starting $18',
      icon: 'fas fa-shuttle-van',
      features: ['Spacious interior', 'Large luggage space', 'Group travel', 'High seating']
    },
    {
      type: 'Luxury',
      capacity: 'Up to 4 passengers',
      price: 'Starting $35',
      icon: 'fas fa-gem',
      features: ['Premium vehicles', 'Leather seats', 'Professional chauffeur', 'Complimentary water'],
      premium: true
    }
  ];

  const serviceAreas = [
    {
      title: 'City Center',
      areas: ['Downtown Business District', 'Financial Quarter', 'Shopping Centers', 'Entertainment District']
    },
    {
      title: 'Residential Areas',
      areas: ['North Suburbs', 'South Neighborhoods', 'East Residential', 'West Communities']
    },
    {
      title: 'Special Locations',
      areas: ['Airport Terminals', 'Train Stations', 'Hotels & Resorts', 'University Campuses']
    }
  ];

  const pricingCards = [
    {
      title: 'Standard Rates',
      items: ['Base fare: $3.50', 'Per mile: $2.25', 'Wait time: $0.35/min', 'No surge pricing']
    },
    {
      title: 'Airport Transfers',
      items: ['Fixed rates available', 'No extra fees', 'Meet & greet included', 'Flight monitoring free']
    },
    {
      title: 'Corporate Accounts',
      items: ['Volume discounts', 'Monthly billing', 'Detailed reporting', 'Priority service']
    }
  ];

  return (
    <div className="services-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive transportation solutions for all your needs</p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview">
        <div className="container">
          <div className="overview-content">
            <h2>Transportation Solutions for Every Journey</h2>
            <p>
              Whether you need a quick ride across town, a reliable airport transfer, or corporate 
              transportation, Book A Taxi offers a complete range of services designed to meet your 
              specific needs. Our professional drivers and modern fleet ensure comfort, safety, and 
              punctuality for every trip.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="main-services">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className={`service-card ${service.featured ? 'featured' : ''}`}>
                <div className="service-icon">
                  <i className={service.icon}></i>
                </div>
                <h3>{service.title}</h3>
                <p className="service-price">{service.price}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  className={`service-button ${!service.featured ? 'secondary' : ''}`}
                  onClick={openModal}
                >
                  {service.featured ? 'Book Now' : 'Get Quote'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Fleet Section */}
      <section className="fleet-section">
        <div className="container">
          <h2>Our Vehicle Fleet</h2>
          <p className="fleet-intro">
            Choose from our diverse fleet of well-maintained vehicles to suit your specific needs
          </p>
          
          <div className="fleet-grid">
            {vehicles.map((vehicle, index) => (
              <div key={index} className={`vehicle-card ${vehicle.premium ? 'premium' : ''}`}>
                <div className="vehicle-image">
                  <i className={vehicle.icon}></i>
                </div>
                <h3>{vehicle.type}</h3>
                <p className="vehicle-capacity">{vehicle.capacity}</p>
                <ul className="vehicle-features">
                  {vehicle.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
                <p className="vehicle-price">{vehicle.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="service-areas">
        <div className="container">
          <h2>Service Areas</h2>
          <div className="areas-content">
            <div className="areas-text">
              <h3>We Cover the Entire Metropolitan Area</h3>
              <p>
                Our extensive service network covers all major areas within the city and surrounding 
                suburbs. Whether you're in the downtown core, residential neighborhoods, or business 
                districts, we're ready to serve you.
              </p>
              
              <div className="areas-list">
                {serviceAreas.map((area, index) => (
                  <div key={index} className="area-column">
                    <h4>{area.title}</h4>
                    <ul>
                      {area.areas.map((location, idx) => (
                        <li key={idx}>{location}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="areas-map">
              <div className="map-placeholder">
                <i className="fas fa-map-marked-alt"></i>
                <p>Service Coverage Map</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Information */}
      <section className="pricing-info">
        <div className="container">
          <h2>Transparent Pricing</h2>
          <div className="pricing-grid">
            {pricingCards.map((card, index) => (
              <div key={index} className="pricing-card">
                <h3>{card.title}</h3>
                <ul>
                  {card.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="pricing-note">
            All prices include taxes. Additional fees may apply for tolls or special requests.
          </p>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Book Your Ride?</h2>
          <p>Choose the service that best fits your needs and experience the difference</p>
          <div className="cta-buttons">
            <button className="cta-button primary" onClick={openModal}>
              <i className="fas fa-taxi"></i>
              Book Now
            </button>
            <a href="tel:+15551234567" className="cta-button secondary">
              <i className="fas fa-phone"></i>
              Get Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;