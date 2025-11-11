# GroupBy Backend API

Backend API for GroupBy - Authentication Service built with Node.js, Express, and MongoDB.

## Prerequisites

- Node.js (>=14.0.0)
- npm (>=6.0.0)
- MongoDB (local installation or MongoDB Atlas account)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
   - Create a `.env` file in the root directory
   - Add the following variables:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/groupby
   JWT_SECRET=your-secret-key-here
   ```

## MongoDB Setup

You have two options for MongoDB:

### Option 1: MongoDB Atlas (Cloud - Recommended)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update your `.env` file:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/groupby?retryWrites=true&w=majority
   ```

### Option 2: Local MongoDB Installation

#### macOS (using Homebrew):
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Verify MongoDB is running
lsof -i :27017
```

#### Linux:
```bash
# Install MongoDB (Ubuntu/Debian)
sudo apt-get install -y mongodb

# Start MongoDB service
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

#### Windows:
1. Download MongoDB from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Install and follow the setup wizard
3. MongoDB will start automatically as a service

## Running the Application

### Development Mode:
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

## API Endpoints

### Health Check
- `GET /health` - Check API and database status

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/profile` - Get user profile (requires authentication)

## Troubleshooting

### MongoDB Connection Error

If you see `ECONNREFUSED 127.0.0.1:27017`:

1. **Check if MongoDB is running:**
   ```bash
   lsof -i :27017
   ```

2. **Start MongoDB (macOS):**
   ```bash
   brew services start mongodb-community
   ```

3. **Or use MongoDB Atlas:**
   - Sign up for free at MongoDB Atlas
   - Get your connection string
   - Update `MONGO_URI` in `.env` file

4. **Verify connection:**
   ```bash
   mongosh
   # or
   mongo
   ```

### Server starts but database operations fail

- Check the health endpoint: `GET /health`
- Verify MongoDB connection string in `.env`
- Check MongoDB logs for errors
- Ensure network connectivity (for MongoDB Atlas)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MONGO_URI` | MongoDB connection string | mongodb://localhost:27017/groupby |
| `MONGODB_URI` | Alternative MongoDB connection string | - |
| `JWT_SECRET` | Secret key for JWT tokens | - |

## Project Structure

```
harsh_backend/
├── middleware/
│   └── auth.js          # Authentication middleware
├── models/
│   └── User.js          # User model
├── routes/
│   └── auth.js          # Authentication routes
├── utils/
│   └── generateToken.js # JWT token generation
├── server.js            # Main server file
└── package.json         # Dependencies
```

## License

ISC

