import { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Box,
} from '@mui/material';
import { HexColorPicker } from 'react-colorful';
import { Member } from '../../types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; color: string }) => void;
  member?: Member | null;
}

export default function MemberForm({ open, onClose, onSubmit, member }: Props) {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#1976d2');

  useEffect(() => {
    if (member) {
      setName(member.name);
      setColor(member.color);
    } else {
      setName('');
      setColor('#1976d2');
    }
  }, [member, open]);

  const handleSubmit = () => {
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), color });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>{member ? 'Edit Member' : 'Add Member'}</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          label="Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
          <HexColorPicker color={color} onChange={setColor} />
        </Box>
        <Box
          sx={{
            mt: 1,
            height: 32,
            borderRadius: 1,
            bgcolor: color,
          }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={!name.trim()}>
          {member ? 'Save' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
