import express from 'express';
import cors from 'cors';
import path from 'path';
import memberRoutes from './routes/members';
import choreRoutes from './routes/chores';
import calendarRoutes from './routes/calendar';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/members', memberRoutes);
app.use('/api/chores', choreRoutes);
app.use('/api/calendar', calendarRoutes);

// Serve client in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../../client/dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, '../../client/dist/index.html'));
  });
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
