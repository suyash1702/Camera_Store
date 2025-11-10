# Camera Store E-Commerce Site

A modern, responsive e-commerce website for a camera store built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Mega Menu Navigation** - Hover-activated dropdown menus with smooth animations
- **Hero Banner** - Eye-catching hero section with header, tagline, and CTA button
- **Product Categories** - Three main product categories with hover effects
- **Featured Products** - Four featured products displayed in a grid layout
- **SEO Section** - Content section with header, 175 words of text, and image
- **Promo Banner** - Promotional banner section for special offers
- **Footer** - Comprehensive footer with links, social media icons, and newsletter subscription

## Tech Stack

- **Frontend**: React 18, CSS3
- **Backend**: Node.js, Express
- **Database**: MongoDB (Mongoose)
- **Styling**: Custom CSS with modern design patterns

## Installation

### Prerequisites

- Node.js (v14 or higher) - [Download here](https://nodejs.org/)
- MongoDB (local or cloud instance) - [Download here](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud option)
- npm (comes with Node.js) or yarn

### Installing Node.js (if not already installed)

**For Windows:**
1. Visit [nodejs.org](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the setup wizard
4. Make sure to check "Add to PATH" during installation
5. Restart your terminal/PowerShell after installation
6. Verify installation by running:
   ```powershell
   node --version
   npm --version
   ```

**Note:** If Node.js is installed but `npm` is not recognized, you may need to:
- Restart your terminal/PowerShell
- Restart your computer
- Check that Node.js is added to your system PATH

### Setup Instructions

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install backend dependencies:**
   ```bash
   npm run install-server
   ```

3. **Install frontend dependencies:**
   ```bash
   npm run install-client
   ```

   Or install all at once:
   ```bash
   npm run install-all
   ```

4. **Configure environment variables:**
   
   Create a `.env` file in the `backend` directory (already included with default values):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/camera-store
   NODE_ENV=development
   ```

5. **Start MongoDB:**
   
   Make sure MongoDB is running on your system. If using a local instance:
   ```bash
   mongod
   ```

6. **Run the application:**
   
   To run both frontend and backend concurrently:
   ```bash
   npm run dev
   ```
   
   Or run them separately:
   ```bash
   # Terminal 1 - Backend
   npm run server
   
   # Terminal 2 - Frontend
   npm run client
   ```

7. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Project Structure

```
camera-store-ecommerce/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── public/
│   │   └── index.html    # HTML template
│   ├── src/
│   │   ├── components/   # React components
│   │   │   ├── Header.js
│   │   │   ├── Hero.js
│   │   │   ├── Categories.js
│   │   │   ├── FeaturedProducts.js
│   │   │   ├── SEOSection.js
│   │   │   ├── PromoBanner.js
│   │   │   └── Footer.js
│   │   ├── App.js        # Main app component
│   │   └── index.js      # React entry point
│   └── package.json      # Frontend dependencies
├── package.json          # Root package.json
└── README.md            # This file
```

## Design Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive Design**: Fully responsive across all device sizes
- **Hover Effects**: Interactive elements with smooth transitions
- **Color Scheme**: Professional blue and purple gradient theme
- **Typography**: Inter font family for modern readability

## API Endpoints

- `GET /api/health` - Server health check
- `GET /api/products` - Get all products
- `GET /api/categories` - Get all categories

## Notes

- Logo uses a placeholder emoji/text combination
- Images use Unsplash placeholder URLs
- Text content uses Lorem Ipsum for filler content
- All components are fully functional and ready for backend integration

## Future Enhancements

- User authentication
- Shopping cart functionality
- Product detail pages
- Payment integration
- Admin dashboard
- Product search and filtering

## License

ISC

