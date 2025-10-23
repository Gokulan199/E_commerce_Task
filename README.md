# E-Commerce Platform with Admin Simulation

A fully functional, **stunning modern e-commerce platform** built with React, Vite, Material-UI, JSON Server, and Firebase Authentication.

## ✨ Design Highlights

🎨 **Premium Material Design** - Custom purple-blue gradient theme with smooth animations  
📱 **Fully Responsive** - Perfect experience on mobile, tablet, and desktop  
🎭 **Modern UI Components** - Cards, Modals, Drawers, Steppers, and more  
🌈 **Beautiful Gradients** - Eye-catching color schemes throughout  
⚡ **Smooth Interactions** - Hover effects, transitions, and micro-animations  
🎯 **Intuitive Navigation** - Mobile drawer + desktop menu bar  
💎 **Product Quick View** - Modal with detailed product information  
📊 **Admin Statistics** - Visual dashboard with order metrics

## Features

### User Features
- 🔐 **Google OAuth Authentication** - Sign in with Google
- 🛍️ **Product Browsing** - View products with images, prices, and stock info
- 🔍 **Search & Filter** - Search by name, filter by category, sort by price/name/stock
- ❤️ **Wishlist** - Add products to wishlist for later
- 🛒 **Shopping Cart** - Add items to cart with quantity management
- 📦 **Order Management** - Place orders and track order history
- 📍 **Address Management** - Add, edit, and set default delivery addresses
- 💳 **Checkout Flow** - Select address and confirm orders (payment gateway skipped)

### Admin Features
- 👨‍💼 **Order Management** - View all orders from all users
- 📊 **Status Updates** - Update order status (On Process → Shipped → Delivered)
- 🔍 **Order Filtering** - Filter orders by status
- 📧 **User Details** - View user email and delivery information

### Technical Features
- **Modern Material Design** with custom theme
- **Responsive layouts** that work on all screen sizes
- **Smooth animations** and transitions
- **Product quick view** modal with detailed information
- **Mobile drawer** navigation
- Stock validation before checkout
- Automatic stock reduction on order confirmation
- Real-time updates across components
- Protected routes for authenticated users
- **Snackbar notifications** for user actions
- **Stepper component** in checkout flow
- **Statistics dashboard** for admin

## Tech Stack

- **Frontend**: React 19 + Vite
- **Backend**: JSON Server (Fake REST API)
- **Authentication**: Firebase Auth (Google OAuth)
- **UI Framework**: Material-UI (MUI) v5
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **State Management**: React Context API

## Project Structure

```
ecommerce-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Admin/
│   │   │   └── AdminPanel.jsx
│   │   ├── Auth/
│   │   │   ├── Login.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── Checkout/
│   │   │   └── CheckoutPage.jsx
│   │   ├── Dashboard/
│   │   │   ├── AddressManagement.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── OrderHistory.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   └── Wishlist.jsx
│   │   ├── Layout/
│   │   │   └── Navbar.jsx
│   │   └── Products/
│   │       ├── ProductCard.jsx
│   │       └── ProductList.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── services/
│   │   ├── api.js
│   │   └── firebase.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── db.json
├── package.json
├── tailwind.config.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Firebase account
- Google account for OAuth

### Step 1: Install Dependencies

The project already has all dependencies configured in package.json.

```bash
cd ecommerce-app
npm install
```

**Installed packages include:**
- Material-UI core components (@mui/material)
- MUI icons (@mui/icons-material)
- Emotion styling (@emotion/react, @emotion/styled)
- MUI DataGrid (@mui/x-data-grid)
- React Router DOM
- Axios for API calls
- Firebase for authentication
- JSON Server for backend

### Step 2: Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Google Authentication**:
   - Go to Authentication → Sign-in method
   - Enable Google provider
   - Add your email as authorized domain
4. Get your Firebase config:
   - Go to Project Settings → General
   - Scroll to "Your apps" section
   - Copy the Firebase configuration object

5. Update `src/services/firebase.js` with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### Step 3: Run the Application

You need to run two servers simultaneously:

**Terminal 1 - JSON Server (Backend)**
```bash
npm run server
```
This starts the JSON Server on `http://localhost:3001`

**Terminal 2 - React App (Frontend)**
```bash
npm run dev
```
This starts the Vite dev server on `http://localhost:5173`

### Step 4: Access the Application

1. Open your browser and go to `http://localhost:5173`
2. Click "Login" and sign in with your Google account
3. Start shopping!

## 🎨 Theme & Design System

The application uses a custom Material-UI theme with:

**Color Palette:**
- **Primary**: Blue (#2563eb) - Used for buttons, links, and main actions
- **Secondary**: Purple (#7c3aed) - Used for accents and special elements
- **Success**: Green (#10b981) - Order delivered, stock available
- **Warning**: Orange (#f59e0b) - Low stock, order in process
- **Error**: Red (#ef4444) - Out of stock, delete actions

**Typography:**
- Font Family: Inter (Google Fonts)
- Headings: Bold and modern
- Buttons: Medium weight, no text-transform

**Components:**
- Border Radius: 12px for cards, 10px for buttons
- Box Shadows: Subtle elevation with hover effects
- Transitions: Smooth 0.3s ease animations
- Gradient Backgrounds: Purple-blue gradients for hero sections

## User Guide

### For Customers

1. **Browse Products**
   - View all products on the home page
   - Use search bar to find specific products
   - Filter by category
   - Sort by price, name, or stock

2. **Shopping**
   - Click "Add to Cart" to add items
   - Click the heart icon to add to wishlist
   - Out-of-stock items are disabled

3. **Dashboard**
   - View and manage your wishlist
   - View and update your cart
   - See your order history with status
   - Manage delivery addresses

4. **Checkout**
   - Go to cart and click "Proceed to Checkout"
   - Select a delivery address
   - Review your order
   - Click "Confirm Order"

### For Admin

1. **Access Admin Panel**
   - To test admin features, you can modify the Navbar.jsx to always show the Admin link
   - Or check if user email matches a specific admin email

2. **Manage Orders**
   - View all orders from all customers
   - Update order status using the dropdown
   - Filter orders by status
   - View customer details and delivery addresses

## API Endpoints

The JSON Server provides the following endpoints:

```
GET    /products              - Get all products
GET    /products/:id          - Get product by ID
GET    /products?categoryId=1 - Filter products by category

GET    /categories            - Get all categories

GET    /users?id=userId       - Get user by ID
POST   /users                 - Create new user
PATCH  /users/:id             - Update user

GET    /carts?userId=xxx      - Get cart items for user
POST   /carts                 - Add item to cart
PATCH  /carts/:id             - Update cart item
DELETE /carts/:id             - Remove cart item

GET    /wishlists?userId=xxx  - Get wishlist for user
POST   /wishlists             - Add to wishlist
DELETE /wishlists/:id         - Remove from wishlist

GET    /orders                - Get all orders
GET    /orders?userId=xxx     - Get orders for user
POST   /orders                - Create new order
PATCH  /orders/:id            - Update order
```

## Key Features Implementation

### Stock Management
- Products with stock = 0 show "Out of Stock" badge
- Add to Cart and Wishlist buttons are disabled for out-of-stock items
- Stock is validated again during checkout
- Stock is automatically reduced when order is confirmed

### Order Status Flow
- New orders start with status "On Process"
- Admin can update to "Shipped"
- Admin can update to "Delivered"
- Status changes reflect immediately in user's order history

### Address Management
- Users can add multiple addresses
- One address can be set as default
- Default address is pre-selected during checkout
- Users must select an address before confirming order

### Cart Features
- Quantity can be increased/decreased
- Cannot exceed available stock
- Shows subtotal per item
- Shows total amount
- Items can be removed

### Wishlist Features
- View all wishlist items
- Remove items from wishlist
- Move items to cart (if in stock)
- Shows current stock status

## Development Notes

### Database (db.json)
The `db.json` file contains:
- 4 categories (Electronics, Clothing, Books, Home & Kitchen)
- 8 sample products with images from Unsplash
- Empty arrays for users, orders, wishlists, and carts (populated at runtime)

### Authentication Flow
1. User clicks "Login with Google"
2. Firebase handles Google OAuth
3. User data is stored in AuthContext
4. User record is created in JSON Server (if doesn't exist)
5. Navigation updates to show user profile

### Protected Routes
- Dashboard, Cart, Checkout, and Admin routes require authentication
- Unauthenticated users are redirected to login page

## Troubleshooting

### Firebase Auth Issues
- Make sure you've enabled Google provider in Firebase Console
- Check if your domain is authorized in Firebase settings
- Verify Firebase config values are correct

### JSON Server Issues
- Make sure port 3001 is not in use
- Check if db.json exists in the root directory
- Restart the server if changes aren't reflecting

### Styling Issues
- Run `npm run build` to check for Tailwind CSS issues
- Make sure `index.css` imports Tailwind directives

## Future Enhancements

- Product image carousel
- Category-wise product pages
- User profile editing
- Order cancellation (only for "On Process" status)
- Email notifications
- Pagination for product list
- Dark mode toggle
- Product reviews and ratings
- Payment gateway integration
- Invoice generation

## License

This project is created for educational purposes.

## Author

Built as a demonstration project for an e-commerce platform with admin features.














//quick start
# 🚀 Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js v18 or higher installed
- ✅ npm or yarn package manager
- ✅ A Google account for OAuth
- ✅ A Firebase account (free tier is fine)

## Step-by-Step Setup (5 minutes)

### 1️⃣ Install Dependencies (2 minutes)

```bash
cd ecommerce-app
npm install
```

**Wait for the installation to complete. This will install:**
- Material-UI and icons
- React Router
- Axios
- Firebase SDK
- JSON Server
- All other dependencies

### 2️⃣ Setup Firebase (2 minutes)

#### A. Create Firebase Project
1. Go to [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "ecommerce-app" (or any name)
4. Disable Google Analytics (optional)
5. Click "Create project"

#### B. Enable Google Authentication
1. In Firebase Console, go to **Authentication**
2. Click "Get started"
3. Click on "Google" under Sign-in providers
4. Toggle "Enable"
5. Select a support email
6. Click "Save"

#### C. Get Firebase Configuration
1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon (</>)
4. Register app with nickname: "ecommerce-web"
5. Copy the `firebaseConfig` object

#### D. Update Configuration File
Open `src/services/firebase.js` and replace the config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3️⃣ Start the Application (1 minute)

#### Terminal 1 - Start JSON Server (Backend)
```bash
npm run server
```

**Expected output:**
```
JSON Server started on http://localhost:3001
```

#### Terminal 2 - Start React App (Frontend)
```bash
npm run dev
```

**Expected output:**
```
VITE v7.x.x  ready in XXX ms
➜  Local:   http://localhost:5173/
```

### 4️⃣ Access the Application

Open your browser and go to: **http://localhost:5173**

## 🎉 First Time Usage

### Login
1. Click the **"Login"** button in the top right
2. You'll see a beautiful gradient login page
3. Click **"Continue with Google"**
4. Select your Google account
5. Allow permissions
6. You'll be redirected to the home page

### Explore Features
1. **Browse Products** - See the product grid with filters
2. **Add to Cart** - Click "Add to Cart" on any product
3. **Quick View** - Click the eye icon for product details
4. **Wishlist** - Click the heart icon to save for later
5. **Dashboard** - Check your wishlist, cart, and orders
6. **Checkout** - Complete a purchase with address selection

## 📱 Testing Different Views

### Desktop View
- Full navigation bar
- 4-column product grid
- Side-by-side cart and summary
- All features visible

### Tablet View (resize browser to ~768px)
- Responsive navigation
- 2-column product grid
- Adjusted layouts

### Mobile View (resize browser to ~375px)
- Hamburger menu (drawer)
- Single column layout
- Touch-optimized buttons
- Mobile-friendly forms

## 🎨 Visual Features to Check

### ✨ Animations
- Hover over product cards (lift effect)
- Hover over buttons (shadow increase)
- Page transitions (fade in)
- Drawer slide (mobile menu)

### 🎯 Interactive Elements
- Product quick view modal
- Filter chips (removable)
- Quantity controls (+ and -)
- Address selection (radio buttons)
- Status badges (colored)

### 📊 Data Display
- Product stock indicators
- Order status colors
- Price formatting
- Date formatting

## 🔧 Troubleshooting

### Port Already in Use
If port 5173 or 3001 is already in use:

**For Vite (port 5173):**
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill
```

**For JSON Server (port 3001):**
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3001 | xargs kill
```

### Firebase Auth Not Working
1. Check if you copied the config correctly
2. Ensure Google provider is enabled in Firebase Console
3. Check browser console for errors
4. Try incognito mode (to avoid cache issues)

### Products Not Loading
1. Make sure JSON Server is running (Terminal 1)
2. Check `http://localhost:3001/products` in browser
3. Verify db.json file exists in root directory

### Styling Issues
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R)
3. Check console for CSS errors
4. Verify Inter font is loading (check Network tab)

## 📊 Test Data

The application comes with sample data in `db.json`:

**Categories:**
- Electronics (4 products)
- Clothing (2 products)
- Books (1 product)
- Home & Kitchen (1 product)

**Product Features:**
- Mix of in-stock and out-of-stock items
- Various price ranges (₹599 - ₹4999)
- Real product images from Unsplash

## 🎯 Testing Workflow

### 1. User Flow Test
```
1. Login with Google
2. Browse products
3. Add 2-3 items to cart
4. Add 1-2 items to wishlist
5. Go to cart
6. Update quantities
7. Proceed to checkout
8. Add an address
9. Confirm order
10. Check order history
```

### 2. Admin Flow Test (Optional)
```
1. Go to Admin panel (if your email matches the check in Navbar.jsx)
2. View all orders
3. Update order status
4. Filter by status
```

To enable admin access, update `src/components/Layout/Navbar.jsx`:
```javascript
// Change this line:
{user.email === 'admin@example.com' && (

// To use your email:
{user.email === 'your-email@gmail.com' && (
```

## 🎨 Customization Quick Tips

### Change Theme Colors
Edit `src/theme.js`:
```javascript
palette: {
  primary: {
    main: '#2563eb', // Change this
  },
}
```

### Add More Products
Edit `db.json`:
```json
{
  "id": 9,
  "name": "New Product",
  "categoryId": 1,
  "price": 999,
  "stock": 10,
  "image": "https://images.unsplash.com/...",
  "description": "Product description"
}
```

### Change Logo Text
Edit `src/components/Layout/Navbar.jsx`:
```javascript
<Typography variant="h6">
  E-Shop  // Change this
</Typography>
```

## 📚 Next Steps

After everything is working:

1. **Customize** - Update colors, fonts, and content
2. **Add Features** - Product reviews, ratings, search history
3. **Deploy** - Use Vercel, Netlify, or Firebase Hosting
4. **Optimize** - Add image optimization, caching
5. **Extend** - Add payment gateway, email notifications

## 🆘 Getting Help

If you encounter issues:

1. **Check console** - Open browser DevTools (F12)
2. **Check terminal** - Look for error messages
3. **Read error messages** - They usually point to the issue
4. **Check documentation**:
   - [MUI Docs](https://mui.com/material-ui/getting-started/)
   - [Firebase Docs](https://firebase.google.com/docs)
   - [React Router Docs](https://reactrouter.com/)

## 🎉 Success Indicators

You know everything is working when you see:

✅ Beautiful gradient navbar with your profile picture  
✅ Product grid with cards that lift on hover  
✅ Filters work and show active chips  
✅ Can add items to cart and wishlist  
✅ Cart shows items with quantity controls  
✅ Can proceed to checkout  
✅ Can add and select addresses  
✅ Order appears in order history  
✅ Admin panel shows statistics (if enabled)  

## 🚀 Performance

For optimal performance:
- Use Chrome or Firefox (latest version)
- Ensure stable internet connection (for Firebase auth)
- Close unnecessary browser tabs
- First load may be slow (fonts, images loading)

---

**Enjoy your modern e-commerce platform! 🎉🛍️**
