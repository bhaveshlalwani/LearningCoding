import { Router, Request, Response } from 'express';
import * as memberService from '../services/memberService';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(memberService.getAllMembers());
});

router.post('/', (req: Request, res: Response) => {
  const { name, color } = req.body;
  if (!name || typeof name !== 'string') {
    res.status(400).json({ error: 'name is required' });
    return;
  }
  const member = memberService.createMember(name.trim(), color);
  res.status(201).json(member);
});

router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const member = memberService.updateMember(id, req.body);
  if (!member) {
    res.status(404).json({ error: 'Member not found' });
    return;
  }
  res.json(member);
});

router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const deleted = memberService.deleteMember(id);
  if (!deleted) {
    res.status(404).json({ error: 'Member not found' });
    return;
  }
  res.json({ success: true });
});

export default router;
