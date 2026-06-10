import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './src/routes/auth.js';
import medicineRoutes from './src/routes/medicines.js';
//import { seedDatabase } from './src/seed/seed.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/medicines', medicineRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on('error', (error) => {
  console.error('Server startup error:', error);
});

/*if (process.env.NODE_ENV !== 'production') {
  seedDatabase().catch((error) => {
    console.error('Seed startup error:', error);
  });
}*/