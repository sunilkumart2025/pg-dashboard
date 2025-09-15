# PG Management Dashboard

A full-stack web application for managing Paying Guest (PG) accommodations with separate dashboards for tenants and administrators.

## Features

### Tenant Features
- User registration and authentication
- Personal dashboard with room details
- View monthly bills (rent + electricity)
- Online payment integration with Razorpay
- Payment history and receipt downloads
- Submit and track complaints
- Receive notifications for rent due, payments, and announcements

### Admin Features
- Manage tenants (add, edit, delete, assign rooms)
- Room management (view occupancy, assign tenants)
- Automatic monthly bill generation
- Payment tracking and overdue management
- Complaint handling system
- Expense recording and tracking
- Income vs expense analytics
- Export reports to PDF/Excel

## Tech Stack

### Frontend
- React.js
- TailwindCSS for styling
- React Router for navigation
- Axios for API calls

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- Razorpay for payments
- PDFKit for PDF generation
- XLSX for Excel exports

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd pg-dashboard
   ```

2. Install dependencies:
   ```bash
   npm run install-all
   ```

3. Set up environment variables:

   Create `.env` file in backend directory:
   ```
   MONGO_URI=mongodb://localhost:27017/pg-dashboard
   JWT_SECRET=your-jwt-secret
   RAZORPAY_KEY_ID=your-razorpay-key-id
   RAZORPAY_KEY_SECRET=your-razorpay-key-secret
   PORT=5000
   ```

4. Seed the database:
   ```bash
   npm run seed
   ```

5. Start the application:
   ```bash
   npm start
   ```

   This will start both frontend (port 3000) and backend (port 5000).

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (admin only)

### Bills
- `GET /api/bills` - Get user bills
- `GET /api/bills/all` - Get all bills (admin only)
- `POST /api/bills/generate` - Generate monthly bills (admin only)

### Payments
- `GET /api/payments` - Get user payments
- `POST /api/payments` - Create payment
- `GET /api/payments/all` - Get all payments (admin only)

### Complaints
- `GET /api/complaints` - Get user complaints
- `POST /api/complaints` - Create complaint
- `PUT /api/complaints/:id` - Update complaint status (admin only)

### Rooms
- `GET /api/rooms` - Get all rooms (admin only)
- `POST /api/rooms` - Create room (admin only)

### Reports
- `GET /api/reports/income-expense` - Get income/expense report (admin only)
- `GET /api/reports/export/pdf` - Export report as PDF
- `GET /api/reports/export/excel` - Export report as Excel

## Project Structure

```
pg-dashboard/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   ├── utils/
│   ├── config/
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
├── package.json
└── README.md
```

## Deployment

### Backend (Render/Heroku)
1. Set environment variables in your hosting platform
2. Deploy the backend folder

### Frontend (Vercel)
1. Build the frontend: `npm run build`
2. Deploy the `build` folder to Vercel
3. Set `REACT_APP_API_URL` to your backend URL

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License
