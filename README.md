# 🛒 E-Commerce Product Explorer & Cart Management App

A modern, fully-featured e-commerce application built with **React** that provides a seamless shopping experience with product browsing, filtering, searching, wishlist management, and checkout functionality.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Features in Detail](#features-in-detail)
- [Architecture](#architecture)
- [API Integration](#api-integration)
- [Contributing](#contributing)

---

## ✨ Features

### Core Features
- ✅ **Product Listing** - Browse products in a responsive grid layout
- ✅ **Advanced Search** - Search products with debounce optimization
- ✅ **Category Filtering** - Filter products by categories
- ✅ **Price Range Filtering** - Filter by price ranges ($0-100, $100-500, $500-1000, $1000+)
- ✅ **Sorting** - Sort by price (low-high, high-low), rating, and newest
- ✅ **Product Details** - Detailed product information with image carousel
- ✅ **Shopping Cart** - Add/remove items, update quantities, view summary
- ✅ **Wishlist** - Save favorite products for later
- ✅ **Checkout** - Form validation with order summary
- ✅ **Responsive Design** - Mobile, tablet, and desktop support

### Bonus Features
- 🎯 **Recently Viewed Products** - Track and display recently viewed items
- ⭐ **Rating Filter** - Filter by product ratings
- 🎁 **Featured Badge** - Highlight high-rated products
- 📦 **Stock Status** - Display product availability
- 🚚 **Free Shipping Alert** - Notification for free shipping threshold
- 🔄 **Related Products** - Show similar products on details page
- 💬 **Customer Reviews** - Display product reviews and ratings
- 📍 **Breadcrumb Navigation** - Easy navigation hierarchy
- 💾 **localStorage Persistence** - Cart and wishlist persistence

---

## 🛠️ Tech Stack

- **React 18.2.0** - UI framework
- **React Router DOM 6.8.0** - Routing
- **Axios 1.3.2** - HTTP client for API calls
- **React Hook Form 7.43.0** - Form management
- **Yup 1.0.2** - Form validation schema
- **Framer Motion 10.0.0** - UI animations
- **React Icons 4.7.1** - Icon library
- **React Toastify 9.1.1** - Toast notifications
- **Swiper 9.0.0** - Touch carousel
- **UUID 9.0.0** - Unique ID generation

---

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/amannarang04/ecommerce-website.git
   cd ecommerce-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`

### Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
src/
├── components/              # Reusable components
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   ├── ProductGrid.jsx
│   ├── SearchBar.jsx
│   ├── Filters.jsx
│   ├── CategoryTabs.jsx
│   ├── SortDropdown.jsx
│   ├── RatingFilter.jsx
│   ├── CartItem.jsx
│   ├── Breadcrumbs.jsx
│   ├── ProductImageCarousel.jsx
│   ├── ProductReviews.jsx
│   ├── QuickViewModal.jsx
│   ├── RelatedProducts.jsx
│   └── RecentProducts.jsx
│
├── pages/                   # Page components
│   ├── Home.jsx            # Landing page
│   ├── Products.jsx        # Products listing with filters
│   ├── ProductDetails.jsx  # Single product details
│   ├── Cart.jsx            # Shopping cart
│   ├── Wishlist.jsx        # Saved items
│   └── Checkout.jsx        # Order checkout
│
├── context/                # Global state management
│   └── CartContext.jsx     # Cart, wishlist, recent products
│
├── hooks/                  # Custom React hooks
│   ├── useCart.js          # Cart operations
│   ├── useWishlist.js      # Wishlist operations
│   ├── useProducts.js      # Product fetching
│   └── useDebounce.js      # Debounce utility
│
├── services/               # API integration
│   └── api.js              # Axios instance and API calls
│
├── styles/                 # CSS files
│   ├── globals.css         # Global styles
│   └── *.css               # Component-specific styles
│
├── utils/                  # Utility functions
│   └── helpers.js          # Helper functions
│
├── App.jsx                 # Root component
├── App.css                 # App styles
└── index.js                # React DOM render
```

---

## 🚀 Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode at `http://localhost:3000`

### Build
```bash
npm run build
```
Builds the app for production

### Test
```bash
npm test
```
Launches the test runner

### Eject
```bash
npm run eject
```
Ejects from Create React App (irreversible)

---

## 🎯 Features in Detail

### 1. Product Listing
- Display products in a 3-column desktop, 2-column tablet, 1-column mobile grid
- Each card shows: image, title, price, rating, category, add to cart button
- Skeleton loaders during data loading

### 2. Search & Filters
- **Debounced Search** - Optimized search with 300ms debounce
- **Category Filter** - Filter by category (electronics, clothing, jewelry, home)
- **Price Range Filter** - 4 predefined price ranges
- **Rating Filter** - Filter by minimum rating (1-5 stars)

### 3. Sorting
- Price: Low to High / High to Low
- Rating: Highest rated first
- Newest: Most recently added

### 4. Product Details
- Full product information with large image gallery
- Carousel with thumbnail navigation
- Stock availability status
- Quantity selector
- Add to cart with multiple quantity option
- Add to wishlist functionality
- Related products section
- Customer reviews

### 5. Shopping Cart
- Add/remove items
- Update quantities
- Calculate subtotal, tax (10%), and total
- Free shipping threshold notification ($100+)
- Clear cart option
- Proceed to checkout

### 6. Wishlist
- Save products for later
- View all wishlist items
- Quick add to cart from wishlist
- Remove from wishlist

### 7. Checkout
- Form validation with Yup schema
- Billing information collection
- Payment details input (card, expiry, CVV)
- Order summary display
- Order confirmation with auto-redirect

### 8. Additional Features
- **Recently Viewed Products** - Auto-tracked on product details page
- **Featured Badge** - For products with 4.5+ rating
- **Stock Status** - Out of stock overlay on unavailable items
- **Toast Notifications** - User feedback for actions
- **localStorage Persistence** - Cart and wishlist data saved

---

## 🏗️ Architecture

### State Management
- **Context API** with CartContext for global state
- Hooks-based component architecture
- Custom hooks for reusable logic

### API Integration
- **Fake Store API** (https://fakestoreapi.com)
- Axios with timeout handling
- Error handling and loading states

### Routing
- React Router DOM v6
- Lazy loading ready
- Clean route hierarchy

---

## 🌐 API Integration

### Base URL
```
https://fakestoreapi.com
```

### Endpoints Used
- `GET /products` - All products
- `GET /products/:id` - Single product
- `GET /products/categories` - All categories
- `GET /products/category/:category` - Products by category

---

## 📱 Responsive Design

- **Desktop** (>1024px): 3-column grid, full sidebar filters
- **Tablet** (768px-1024px): 2-column grid, collapsible filters
- **Mobile** (<768px): 1-column grid, stacked layout

---

## 🚦 Performance Optimizations

✅ Debounced search (300ms delay)
✅ Lazy loading with skeleton loaders
✅ Optimized re-renders with useCallback
✅ localStorage for cart persistence
✅ Smooth CSS animations
✅ Code splitting ready

---

## 🔐 Security Considerations

- Form validation with Yup schema
- No sensitive data in localStorage
- HTTPS ready for production
- Input sanitization on forms

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Steps to contribute:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 Support

For support, email support@example.com or create an issue in the repository.

---

**Built with ❤️ by the Development Team**#   e c o m - w e b  
 