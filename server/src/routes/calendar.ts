import { Router, Request, Response } from 'express';
import { getCalendarEvents } from '../services/calendarService';

const router = Router();

router.get('/events', (req: Request, res: Response) => {
  const { start, end } = req.query;
  if (!start || !end || typeof start !== 'string' || typeof end !== 'string') {
    res.status(400).json({ error: 'start and end query params are required (YYYY-MM-DD)' });
    return;
  }
  res.json(getCalendarEvents(start, end));
});

export default router;
