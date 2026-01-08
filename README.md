StripeShop 🛒

A Full-Stack E-commerce Application

StripeShop is a full-stack e-commerce application built using React and Node.js.
This project was created purely for learning purposes — to understand how real-world e-commerce platforms work under the hood, from authentication to cart handling and payment processing.



Why I Built This

I wanted to move beyond tutorials and actually build something end-to-end.

StripeShop helped me understand:

How frontend and backend communicate in real projects

How authentication works using JWT

How carts and orders are handled in e-commerce systems

How payment gateways like Stripe are integrated

How to structure a scalable backend

This is not meant to be a production-ready store, but a solid learning project.

Tech Stack
Frontend

React 19 (with Vite for fast builds)

Tailwind CSS v4 for styling

React Router v7 for navigation

Axios for API requests

React Icons

Backend

Node.js + Express

MongoDB with Mongoose

JWT for authentication

bcryptjs for password hashing

Stripe SDK for payment integration

Project Structure
DarshanEcommerce/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
└── README.md


Backend follows a controller–route–model pattern to keep things clean and readable.

Getting Started
Prerequisites

Make sure you have:

Node.js (v18+)

MongoDB (local or Atlas)

npm or yarn

Installation
1. Clone the repository
git clone https://github.com/yourusername/DarshanEcommerce.git
cd DarshanEcommerce

2. Backend setup
cd backend
npm install


Create a .env file inside the backend folder:

MONGO_URL=mongodb://localhost:27017/darshan_ecommerce
JWT_SECRET=your_long_random_secret_key
STRIPE_SECRET_KEY=sk_test_your_stripe_key
PORT=5000

3. Frontend setup
cd ../frontend
npm install

Running the Application

You’ll need two terminals.

Terminal 1 – Backend

cd backend
npm run dev


Runs on http://localhost:5000

Terminal 2 – Frontend

cd frontend
npm run dev


Runs on http://localhost:5173

Adding Sample Products

To quickly populate the database with demo products:

curl -X POST http://localhost:5000/api/products/sample-products


You can also do this via Postman or Thunder Client.

API Endpoints
Authentication
Method	Endpoint	Description
POST	/api/users/register	Register a new user
POST	/api/users/login	Login user
GET	/api/users/:userId	Get user details
Products
Method	Endpoint	Description
GET	/api/products/get-all-products	Get all products
POST	/api/products/sample-products	Seed sample products
POST	/api/products/:productId	Get single product

Supports:

Pagination

Search

Sorting (price, name, date)

Cart
Method	Endpoint	Description
POST	/api/cart/add	Add item to cart
GET	/api/cart/:userId	Get user cart
DELETE	/api/cart/remove	Remove item
Orders
Method	Endpoint	Description
POST	/api/order/create	Create order
GET	/api/order/:orderId	Get order by ID
GET	/api/order/user/:userId	Get user orders
Payments
Method	Endpoint	Description
POST	/api/payment/create-payment-intent	Create Stripe payment intent
GET	/api/payment/status/:orderId	Check payment status
Features

User authentication using JWT

Product listing with search and pagination

Persistent shopping cart per user

Order creation and tracking

Stripe payment intent integration

Fully responsive UI (mobile + desktop)

Environment Variables
Backend
MONGO_URL=
JWT_SECRET=
STRIPE_SECRET_KEY=
PORT=

Known Issues / Future Improvements

This is a learning project, so there’s room to grow:

Add proper form validation

Forgot password functionality

Order history UI

Complete Stripe checkout redirect

Product categories & filters

Wishlist feature

Admin dashboard

Testing (unit + integration)

TypeScript migration

What I Learned From This Project

How JWT authentication works end-to-end

Designing REST APIs properly

Managing global state using React Context

MongoDB relationships with populate()

Stripe payment flow using Payment Intents

Structuring a real-world MERN project

This project helped me connect a lot of concepts that were previously just theory.