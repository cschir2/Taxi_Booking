# Book A Taxi - React Application

A modern, responsive taxi booking application built with React.js featuring a complete user interface for booking rides, viewing services, and contacting the company.

## 🚀 Features

### Core Functionality
- **Responsive Design**: Mobile-first approach that works on all devices
- **React Router**: Client-side routing for seamless navigation
- **Context API**: State management for booking functionality
- **Form Validation**: Real-time validation for all forms
- **Modal System**: Interactive booking modal with form handling

### Pages & Components
- **Home Page**: Hero section, quick booking form, and features showcase
- **About Page**: Company information, team profiles, and statistics
- **Services Page**: Detailed service offerings, vehicle fleet, and pricing
- **Contact Page**: Contact forms, FAQ section, and company information
- **Header**: Navigation with mobile menu and booking button
- **Footer**: Links, contact info, and social media
- **Booking Modal**: Complete booking form with validation

## 🛠️ Technology Stack

- **React** 18.2.0 - UI library
- **React Router DOM** 6.8.0 - Client-side routing
- **React Scripts** 5.0.1 - Build tools and development server
- **Font Awesome** 6.4.0 - Icons
- **CSS3** - Modern styling with Flexbox and Grid

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation component
│   ├── Footer.js          # Footer component
│   └── BookingModal.js    # Booking modal with form
├── pages/
│   ├── Home.js           # Homepage component
│   ├── About.js          # About page component
│   ├── Services.js       # Services page component
│   └── Contact.js        # Contact page component
├── hooks/
│   └── useBooking.js     # Booking context and state management
├── styles/
│   ├── index.css         # Base styles and utilities
│   └── App.css          # Component styles
├── App.js               # Main app component with routing
└── index.js             # App entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

### Available Scripts

- `npm start` - Starts the development server
- `npm run build` - Creates a production build
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App (irreversible)

## 🎨 Features Overview

### Booking System
- **Quick Booking Form**: Fast booking from the homepage
- **Detailed Booking Modal**: Complete booking with phone number
- **Form Validation**: Real-time validation with error messages
- **Date/Time Validation**: Prevents booking in the past

### User Experience
- **Responsive Navigation**: Mobile hamburger menu
- **Smooth Animations**: Hover effects and transitions
- **Loading States**: Visual feedback for user actions
- **Notification System**: Success and error messages
- **Accessibility**: Keyboard navigation and screen reader support

### Design System
- **Color Scheme**: Orange (#f39c12) primary, blue (#2c3e50) secondary
- **Typography**: Modern, readable fonts
- **Grid Layouts**: Responsive CSS Grid and Flexbox
- **Icons**: Font Awesome icon library
- **Shadows & Effects**: Modern card-based design

## 🔧 Customization

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add the route in `App.js`
3. Update navigation links in `Header.js`

### Modifying Styles
- Global styles: Edit `src/styles/index.css`
- Component styles: Edit `src/styles/App.css`
- Responsive breakpoints: Already configured for mobile, tablet, desktop

### Adding Features
- State management: Extend `useBooking.js` context
- New components: Add to `src/components/`
- Form validation: Extend existing validation patterns

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🧪 Testing

Run tests with:
```bash
npm test
```

## 🏗️ Building for Production

Create a production build:
```bash
npm run build
```

This creates an optimized build in the `build/` folder ready for deployment.

## 🚀 Deployment

The app can be deployed to:
- **Netlify**: Connect your GitHub repo for automatic deployments
- **Vercel**: Deploy with zero configuration
- **GitHub Pages**: Use `npm run build` and deploy the build folder
- **Any static hosting**: Upload the build folder contents

### Example Netlify Deployment
1. Build the project: `npm run build`
2. Upload the `build/` folder to Netlify
3. Configure redirects for React Router (create `_redirects` file)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -m 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions:
- Create an issue on GitHub
- Email: info@bookatasi.com
- Phone: +1 (555) 123-4567

## 🔄 Future Enhancements

Potential features to add:
- User authentication and profiles
- Real-time booking tracking
- Payment integration
- Driver ratings and reviews
- Push notifications
- Progressive Web App (PWA) features
- Backend API integration
- Map integration for route planning

---

**Book A Taxi** - Your reliable transportation partner! 🚕