const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const mongoURI = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!mongoURI) {
  console.error('❌ Error: MONGO_URI is not defined in environment variables');
  console.error('   → Please set MONGO_URI in your .env file');
  process.exit(1);
}

// MongoDB connection options
const mongooseOptions = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
};

mongoose.connect(mongoURI, mongooseOptions)
.then(() => {
  console.log('✓ MongoDB connected successfully');
})
.catch((err) => {
  console.error('✗ MongoDB connection error:', err.message);
  console.error('   → Server will not start until MongoDB is connected');
  if (err.message.includes('authentication failed')) {
    console.error('   → Check your username and password in MONGO_URI');
  } else if (err.message.includes('ENOTFOUND')) {
    console.error('   → Check your cluster URL and network connection');
  } else if (err.message.includes('IP')) {
    console.error('   → Add your IP address to MongoDB Atlas IP Whitelist');
  }
  // Don't exit - let it retry or show the error
});

app.use('/api/auth', require('./routes/auth'));

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'GroupBy API is running' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

const startServer = () => {
  const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`❌ Error: Port ${PORT} is already in use`);
      console.error(`   → Another process is using port ${PORT}`);
      console.error(`   → Kill the process: lsof -ti:${PORT} | xargs kill -9`);
      console.error(`   → Or change the PORT in your .env file`);
      process.exit(1);
    } else {
      console.error('❌ Server error:', err.message);
      process.exit(1);
    }
  });
};

mongoose.connection.once('open', () => {
  startServer();
});

module.exports = app;