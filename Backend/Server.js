import dns from 'dns';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import mongoose from 'mongoose';

// Fix for MongoDB SRV lookup failure on IPv6 networks (Jio/Reliance)
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
import { Server } from 'socket.io';
import roomRoutes from './routes/roomRoutes.js';
import { socketHandler } from './socket.js';

dotenv.config();
const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI?.trim();

if (!mongoUri) {
  console.error('MONGO_URI is required to start StreamSync.');
  process.exit(1);
}

const allowedOrigin = [
  'https://streamsyncc.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174',
];

const io = new Server(server, {
  cors: {
    origin: allowedOrigin,
    methods: ['GET', 'POST']
  }
});

socketHandler(io);

app.use(cors({
  origin: allowedOrigin,
  methods: ['GET', 'POST', 'DELETE'],
  credentials: true
}));

app.use(express.json());

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'The room database is unavailable. Try again shortly.' });
  }
  next();
}

app.get('/healthz', requireDatabase, (req, res) => res.sendStatus(200));
app.use('/rooms', requireDatabase, roomRoutes);

mongoose.connect(mongoUri)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => res.send('Welcome to StreamSync Backend'));

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
