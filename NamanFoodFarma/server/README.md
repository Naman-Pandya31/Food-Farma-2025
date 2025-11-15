# FoodFarma Backend

Backend API for the FoodFarma platform - Direct Farm to Consumer E-commerce.

## Installation

```bash
cd server
npm install
```

## Configuration

1. Copy `.env.example` to `.env`
2. Update with your configuration values
3. Add your MongoDB Atlas connection string

## Running the Server

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Documentation

See `API.md` for detailed endpoint documentation.

## Project Structure

```
src/
├── config/       - Database and environment config
├── controllers/  - Request handlers
├── middleware/   - Custom middleware
├── models/       - MongoDB schemas
├── routes/       - API routes
├── services/     - Business logic
└── utils/        - Helper functions
```
