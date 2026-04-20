# Golf Charity Draw - Frontend Application

A modern, responsive full-stack frontend for a subscription-based web application where users can submit golf scores, participate in monthly draws, win prizes, and support charities.

## 🎯 Features

- **Modern UI/UX**: Clean, responsive design with Tailwind CSS
- **User Authentication**: Login and signup with JWT token storage
- **Dashboard**: User dashboard with score management and charity selection
- **Score Management**: Submit up to 5 scores with validation
- **Monthly Draws**: Participate in draws and view results
- **Charity Support**: Select and support your favorite charity
- **Admin Panel**: Comprehensive admin interface for managing users, charities, and draws
- **Mobile-First**: Fully responsive design for all devices

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Input.jsx
│   ├── LoadingSpinner.jsx
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── pages/              # Page components
│   ├── LandingPage.jsx
│   ├── LoginPage.jsx
│   ├── SignupPage.jsx
│   ├── Dashboard.jsx
│   ├── AdminPanel.jsx
│   └── DrawResults.jsx
├── layouts/            # Layout components
│   └── MainLayout.jsx
├── services/           # API services and mock data
│   ├── api.js
│   └── mockData.js
├── hooks/              # Custom React hooks
│   └── useAuth.jsx
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
cd golf-subscription-app
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔐 Demo Credentials

### Regular User
- Email: any valid email format
- Password: any password (6+ characters)

### Admin User
- Email: admin@example.com
- Password: any password (6+ characters)

## 🎨 Key Pages

### Landing Page
- Hero section with clear CTA
- How it works section
- Prizes showcase
- Charity impact information
- Pricing plans

### Dashboard
- Subscription status
- Score management (add/delete up to 5 scores)
- Charity selection
- Monthly draw participation info
- Impact statistics

### Admin Panel
- User management
- Charity management
- Run monthly draws
- View draw history
- Platform statistics

### Draw Results
- Current month winners
- Previous draw history
- Participant statistics
- Charity donations

## 🔌 API Integration

The application is set up with mock data for development. To connect to a real backend:

1. Update the `VITE_API_URL` in your `.env` file
2. Replace mock API calls in `src/services/api.js` with actual endpoints
3. Update the authentication logic in `src/hooks/useAuth.jsx`

### API Endpoints Structure

```javascript
// Auth
POST /api/auth/login
POST /api/auth/signup
GET  /api/auth/me

// Scores
GET    /api/scores
POST   /api/scores
DELETE /api/scores/:id

// Subscription
GET    /api/subscription
POST   /api/subscription
DELETE /api/subscription

// Charities
GET  /api/charities
POST /api/charities/select
GET  /api/charities/my

// Draw
GET  /api/draw/current
GET  /api/draw/history
POST /api/draw/run (Admin only)

// Admin
GET    /api/admin/users
PUT    /api/admin/users/:id
DELETE /api/admin/users/:id
GET    /api/admin/stats
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: { ... },
      secondary: { ... }
    }
  }
}
```

### Components
All reusable components are in `src/components/` and can be easily customized.

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔒 Protected Routes

Routes are protected using the `ProtectedRoute` component:
- `/dashboard` - Requires authentication
- `/admin` - Requires admin role

## 🌟 Features Highlights

- **Form Validation**: Client-side validation for all forms
- **Error Handling**: Proper error messages and loading states
- **Smooth Animations**: CSS animations for better UX
- **Token Management**: JWT tokens stored in localStorage
- **Role-Based Access**: Different views for users and admins

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@charitydraw.com

---

Built with ❤️ using React, Vite, and Tailwind CSS
