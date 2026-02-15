import { Router, Request, Response } from 'express';
import * as choreService from '../services/choreService';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(choreService.getAllChores());
});

router.post('/', (req: Request, res: Response) => {
  const { name, recurrenceType, startDate, assignedMemberId } = req.body;
  if (!name || !recurrenceType || !startDate) {
    res.status(400).json({ error: 'name, recurrenceType, and startDate are required' });
    return;
  }
  if (assignedMemberId == null) {
    res.status(400).json({ error: 'assignedMemberId is required' });
    return;
  }
  const chore = choreService.createChore(req.body);
  res.status(201).json(chore);
});

router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const chore = choreService.updateChore(id, req.body);
  if (!chore) {
    res.status(404).json({ error: 'Chore not found' });
    return;
  }
  res.json(chore);
});

router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const deleted = choreService.deleteChore(id);
  if (!deleted) {
    res.status(404).json({ error: 'Chore not found' });
    return;
  }
  res.json({ success: true });
});

export default router;
