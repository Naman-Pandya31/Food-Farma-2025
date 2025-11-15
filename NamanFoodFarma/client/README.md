# FoodFarma Frontend

Frontend for the FoodFarma platform - Direct Farm to Consumer E-commerce.

## Installation

```bash
cd client
npm install
```

## Configuration

1. Copy `.env.example` to `.env`
2. Update with your configuration values
3. Ensure backend is running on http://localhost:5000

## Running the Application

### Development
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
```

## Project Structure

```
src/
├── api/           - API calls configuration
├── assets/        - Images, fonts, icons
├── components/    - Reusable components
├── context/       - Context API providers
├── hooks/         - Custom React hooks
├── pages/         - Page-level components
├── redux/         - Redux slices
├── routes/        - Route configurations
├── styles/        - Global styles
├── utils/         - Helper functions
├── App.js
└── index.js
```

## User Roles

- **Consumer**: Browse products, create orders, track shipments
- **Farmer**: Manage products, view orders, update status
- **Admin**: Approve products, manage users, view statistics
