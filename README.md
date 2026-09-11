# ☕ Coffee Shop Website Application

A full-stack web application for a coffee shop where users can login, browse products, place orders, and check in for different types of coffee production.

## Features

✅ **User Authentication**
- User registration and login
- JWT token-based authentication
- Password hashing with bcryptjs

✅ **Coffee Products**
- Browse different coffee types (Espresso, Latte, Cappuccino, Cold Brew, etc.)
- Filter products by category
- Detailed product information with pricing

✅ **Order Management**
- Add products to shopping cart
- Place orders with custom notes
- View order history
- Track order status (pending, confirmed, in_preparation, ready, completed, cancelled)
- View detailed order information with items

✅ **Check-In System**
- Record arrivals at the coffee shop
- Check-in for order pickups
- Mark orders as completed
- View check-in history
- Associate check-ins with orders
- Track check-in statistics

## Technology Stack

**Backend:**
- Node.js with Express.js
- PostgreSQL database
- JWT authentication
- bcryptjs for password hashing
- Express Validator for input validation

**Frontend:**
- React.js
- React Router for navigation
- Axios for API calls
- CSS3 for styling

## Project Structure

```
coffee-shop-app/
├── server/                 # Backend application
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Authentication middleware
│   ├── routes/            # API routes
│   ├── db.js              # Database connection
│   ├── server.js          # Express server
│   ├── schema.sql         # Database schema
│   ├── .env.example       # Environment variables template
│   └── package.json       # Server dependencies
│
├── client/                # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main App component
│   │   ├── App.css        # Global styles
│   │   └── index.js       # Entry point
│   ├── public/            # Static files
│   └── package.json       # Client dependencies
│
└── package.json          # Root package.json with workspaces
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- PostgreSQL database
- Git

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database credentials:
   ```env
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=coffee_shop
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRE=7d
   CLIENT_URL=http://localhost:3000
   ```

4. **Create database:**
   ```bash
   createdb coffee_shop
   ```

5. **Run database schema:**
   ```bash
   psql -U postgres -d coffee_shop -f schema.sql
   ```

### Frontend Setup

1. **In a new terminal, navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```
   App will open at `http://localhost:3000`

### Run Both Frontend and Backend

**Option 1: Separate terminals**
- Terminal 1: `cd server && npm run dev`
- Terminal 2: `cd client && npm start`

**Option 2: Concurrent (from root)**
```bash
npm run install-all
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders` - Get user's orders (protected)
- `GET /api/orders/:orderId` - Get order details (protected)
- `PATCH /api/orders/:orderId/status` - Update order status (protected)

### Check-Ins
- `POST /api/check-ins` - Record check-in (protected)
- `GET /api/check-ins` - Get check-in history (protected)
- `GET /api/check-ins/order/:orderId` - Get check-ins for order (protected)
- `GET /api/check-ins/stats/summary` - Get check-in statistics (protected)

## Database Schema

### Users Table
- `id` - Primary key
- `email` - User email (unique)
- `password` - Hashed password
- `first_name`, `last_name` - User name
- `phone` - Phone number
- Timestamps: `created_at`, `updated_at`

### Coffee Products Table
- `id` - Primary key
- `name`, `description` - Product info
- `price`, `category` - Pricing and categorization
- `available` - Availability status

### Orders Table
- `id` - Primary key
- `user_id` - Reference to user
- `total_price`, `status` - Order info
- `notes` - Special instructions
- Timestamps for tracking

### Order Items Table
- Item details with quantity and customization

### Check-Ins Table
- Track user arrivals, pickups, and completion
- Link to orders and users

## Usage

### User Flow

1. **Register/Login** - Create account or log in
2. **Browse Products** - View and filter coffee products by category
3. **Place Order** - Add items to cart, add notes, and submit order
4. **View Orders** - See order history and detailed order information
5. **Check In** - Record arrivals, pickups, and completion
6. **View History** - Review check-in history and statistics

## Troubleshooting

**Database Connection Error**
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Run: `psql -U postgres -c "\\l"`

**Port Already in Use**
- Change `PORT` in `.env` file
- Or kill existing process on that port

**Authentication Issues**
- Clear browser localStorage
- Re-login with valid credentials

**CORS Errors**
- Ensure `CLIENT_URL` in `.env` matches frontend URL
- Default: `http://localhost:3000`

## Future Enhancements

- Payment integration (Stripe/PayPal)
- Real-time order notifications
- Admin dashboard
- Order scheduling
- User ratings and reviews
- Mobile app
- Email notifications
- Loyalty program

## License

MIT License - Open source project

---

**Happy Coffee Shopping! ☕**