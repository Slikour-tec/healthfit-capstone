const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');
const { Server } = require('socket.io');
const morgan = require('morgan');
const mongoSanitize = require('mongo-sanitize');

const authRouter = require('./routes/auth');
const entryRouter = require('./routes/entries');
const errorHandler = require('./middleware/errorHandler');

require('dotenv').config();

const app = express();
app.use(helmet());
app.use(express.json());
app.use((req,res,next) => {
  req.body = mongoSanitize(req.body);
  next();
});
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(morgan('dev'));

app.use('/api/auth', authRouter);
app.use('/api/entries', entryRouter);

app.use(errorHandler);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CLIENT_URL || '*' } });

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);
  socket.on('join:user', (userId) => {
    socket.join(`user:${userId}`);
  });
});

app.set('io', io);

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/healthfit';

if (process.env.NODE_ENV !== 'test') {
  mongoose.connect(MONGODB_URI)
    .then(()=> {
      console.log('Connected to MongoDB');
      server.listen(PORT, ()=> console.log('Server listening on', PORT));
    })
    .catch(err => {
      console.error('DB connect error', err);
      process.exit(1);
    });
} else {
  mongoose.connect(MONGODB_URI).then(()=> console.log('Connected to MongoDB (test)'));
}

module.exports = { app, server, io };
