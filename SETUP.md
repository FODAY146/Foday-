# Quick Start Guide

This guide will help you get the Coffee Shop Website application up and running in less than 10 minutes.

## Prerequisites

Before starting, make sure you have installed:
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **PostgreSQL** - [Download](https://www.postgresql.org/download/)
- **Git** (optional) - [Download](https://git-scm.com/)

## Step-by-Step Setup

### Step 1: Setup Database

```bash
# Start PostgreSQL (if not already running)
# Windows: Use pgAdmin or start service
# macOS: brew services start postgresql
# Linux: sudo service postgresql start

# Create the coffee_shop database
createdb coffee_shop

# Navigate to server directory
cd server

# Run the database schema
psql -U postgres -d coffee_shop -f schema.sql

# Seed sample products (optional)
npm install
node seed.js
```

### Step 2: Start Backend Server

```bash
# From the server directory
npm install
npm run dev
```

You should see:
```
Coffee Shop Server is running on port 5000
```

### Step 3: Start Frontend Application (New Terminal)

```bash
# From the root directory, navigate to client
cd client

# Install dependencies
npm install

# Start the React app
npm start
```

The app will automatically open at `http://localhost:3000`

## Test the Application

1. **Register a New Account**
   - Go to the Register page
   - Fill in your details
   - Click Register

2. **Browse Coffee Products**
   - See all available coffee products
   - Use category filters to browse by type

3. **Place an Order**
   - Click "Add to Cart" on products
   - Adjust quantities
   - Add optional notes
   - Click "Place Order"

4. **View Orders**
   - Click "My Orders" in the navbar
   - See your order history and status

5. **Check In**
   - Click "Check In" in the navbar
   - Select check-in type
   - Record your visit

## Common Issues & Solutions

### Issue: "Cannot connect to database"
**Solution:**
- Make sure PostgreSQL is running
- Check your database credentials in `server/.env`
- Verify the database exists: `psql -U postgres -l`

### Issue: "Port 5000 is already in use"
**Solution:**
- Change the PORT in `server/.env` to another port (e.g., 5001)
- Or kill the process using the port

### Issue: "npm modules missing"
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: "Blank page in React app"
**Solution:**
- Make sure the backend server is running on port 5000
- Clear browser cache: Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
- Open browser DevTools (F12) and check console for errors

## Environment Variables

Create `server/.env` with these variables:

```env
# Database
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=coffee_shop

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d

# Client
CLIENT_URL=http://localhost:3000
```

## File Structure Reference

```
coffee-shop-app/
├── server/
│   ├── controllers/        # Business logic
│   ├── middleware/         # Auth middleware
│   ├── routes/            # API routes
│   ├── db.js              # Database connection
│   ├── server.js          # Main server file
│   ├── schema.sql         # Database setup
│   └── seed.js            # Sample data
│
├── client/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   └── App.js         # Main app
│   └── public/            # Static files
│
└── README.md              # Full documentation
```

## API Testing

Use a tool like **Postman** or **Insomnia** to test API endpoints:

**Register User:**
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123",
  "first_name": "John",
  "last_name": "Doe"
}
```

**Login:**
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

**Get Products:**
```
GET http://localhost:5000/api/products
```

## Next Steps

Once everything is working:

1. Explore the codebase
2. Try different user scenarios
3. Make sample orders and check-ins
4. Customize the app with your own branding
5. Consider deploying to production

## Production Deployment

When ready to deploy:

1. **Backend:** Deploy Node.js server to a cloud provider (Heroku, AWS, DigitalOcean)
2. **Frontend:** Build and deploy React app to CDN or hosting (Vercel, Netlify)
3. **Database:** Use managed PostgreSQL service (AWS RDS, Heroku Postgres)
4. **Security:** Update JWT_SECRET and use HTTPS only
5. **Environment:** Create separate `.env` files for production

## Support

For issues or questions:
1. Check the main README.md
2. Review error messages in browser console (F12)
3. Check server terminal for error logs
4. Verify all prerequisites are installed

---

**You're all set! Enjoy building your coffee shop app! ☕**
