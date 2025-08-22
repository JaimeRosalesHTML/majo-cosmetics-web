# Majo Cosmetics - E-commerce Website

A fully functional e-commerce website for Majo Cosmetics built with Next.js 14 App Router and Tailwind CSS.

## 🎨 Features

### Core Functionality
- **Product Catalog**: Browse products by category with search and filtering
- **Product Details**: Detailed product pages with tabs for description, ingredients, and usage
- **Shopping Cart**: Persistent cart with Zustand state management
- **Responsive Design**: Mobile-first design that works on all devices
- **Search**: Client-side search across product names, categories, and tags

### User Experience
- **Modern UI**: Clean, cute design with brand colors and smooth animations
- **Accessibility**: Proper ARIA labels, focus styles, and semantic HTML
- **Performance**: Optimized images and fast loading times
- **Mobile Menu**: Slide-in navigation for mobile devices

### E-commerce Features
- **Category Filtering**: Filter products by category (Skincare, Makeup, Fragrance, Accessories)
- **Price Filtering**: Range slider for price filtering
- **Stock Management**: Real-time stock indicators and warnings
- **Related Products**: Product recommendations on detail pages
- **Cart Management**: Add, remove, and update quantities

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd majo-cosmetics
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
majo-cosmetics/
├── app/
│   ├── (site)/
│   │   ├── layout.js          # Site layout with navbar and footer
│   │   └── page.js            # Home page
│   ├── products/
│   │   ├── page.js            # Product listing page
│   │   └── [slug]/
│   │       └── page.js        # Product detail page
│   ├── cart/
│   │   └── page.js            # Shopping cart page
│   ├── about/
│   │   └── page.js            # About page
│   ├── contact/
│   │   └── page.js            # Contact page
│   ├── globals.css            # Global styles and Tailwind imports
│   └── layout.js              # Root layout
├── components/
│   ├── Navbar.js              # Navigation component
│   ├── Footer.js              # Footer component
│   ├── SearchBar.js           # Search functionality
│   ├── CategoryPills.js       # Category filter pills
│   ├── ProductCard.js         # Product card component
│   ├── ProductGrid.js         # Product grid layout
│   ├── Breadcrumbs.js         # Navigation breadcrumbs
│   ├── AddToCartButton.js     # Add to cart functionality
│   ├── MiniCart.js            # Cart popover
│   └── StoreInfo.js           # Store information component
├── lib/
│   ├── products.js            # Product data and helper functions
│   └── cart-store.js          # Zustand cart state management
├── public/                    # Static assets
└── styles/                    # Additional styles
```

## 🎨 Design System

### Brand Colors
- **Primary**: `#C86A82` (Rose/Mauve)
- **Primary Dark**: `#A94D67`
- **Accent**: `#F4B6C3` (Light Pink)
- **Background**: `#FFF1F6` (Very Light Pink)
- **Text**: `#4A3B41` (Dark Brown)

### Typography
- **Headings**: Quicksand (Bold, Semi-bold)
- **Body**: Inter (Regular, Medium)
- **Display**: Poppins (for special elements)

### Components
- Rounded corners (border-radius: 1rem)
- Soft shadows and hover effects
- Consistent spacing and padding
- Responsive grid layouts

## 🛍️ E-commerce Features

### Product Management
- 12 sample products across 4 categories
- Product images from Unsplash
- Detailed product information (description, ingredients, usage)
- Stock management and availability indicators
- Rating and review system

### Shopping Cart
- Persistent cart state with localStorage
- Add/remove items with quantity controls
- Cart total calculation with tax and shipping
- Mini cart popover from navbar
- Full cart page with order summary

### Search & Filtering
- Real-time search across product data
- Category-based filtering
- Price range filtering
- Search results page

## 🛠️ Technologies Used

- **Next.js 14**: React framework with App Router
- **Tailwind CSS**: Utility-first CSS framework
- **Zustand**: Lightweight state management
- **Lucide React**: Icon library
- **Next/Image**: Optimized image component

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Environment Variables
No environment variables required for this demo. The project uses mock data and client-side functionality.

## 🎯 Future Enhancements

- User authentication and accounts
- Payment processing integration
- Admin dashboard for product management
- Wishlist functionality
- Product reviews and ratings
- Email notifications
- Advanced filtering and sorting
- Internationalization (i18n)
- PWA capabilities

## 📄 License

This project is created for demonstration purposes. All product images are from Unsplash and used for educational purposes.

## 🤝 Contributing

This is a demo project, but suggestions and improvements are welcome!

---

**Majo Cosmetics** - Glow with Majo ✨

