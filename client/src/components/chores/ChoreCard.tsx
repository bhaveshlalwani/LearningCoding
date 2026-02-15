import {
  Card, CardContent, Typography, IconButton, Box, Chip, Avatar,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { Chore, Member } from '../../types';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const RECURRENCE_LABELS: Record<string, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  biweekly: 'Biweekly',
  monthly: 'Monthly',
  specific_days: 'Specific Days',
};

function formatSchedule(chore: Chore): string {
  const base = RECURRENCE_LABELS[chore.recurrenceType] ?? chore.recurrenceType;
  if (chore.recurrenceType === 'daily') return base;
  if (chore.recurrenceType === 'monthly' && chore.recurrenceDays?.length) {
    return `${base} on the ${chore.recurrenceDays[0]}${ordinalSuffix(chore.recurrenceDays[0])}`;
  }
  if (chore.recurrenceDays?.length) {
    const dayNames = chore.recurrenceDays.map(d => DAY_LABELS[d]).join(', ');
    return `${base} (${dayNames})`;
  }
  return base;
}

function ordinalSuffix(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

interface Props {
  chore: Chore;
  members: Member[];
  onEdit: () => void;
  onDelete: () => void;
}

export default function ChoreCard({ chore, members, onEdit, onDelete }: Props) {
  const assignedMember = members.find(m => m.id === chore.assignedMemberId);

  return (
    <Card sx={{ mb: 1 }}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', py: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" fontWeight={500}>{chore.name}</Typography>
          <Typography variant="body2" color="text.secondary">{formatSchedule(chore)}</Typography>
          {chore.description && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {chore.description}
            </Typography>
          )}
        </Box>
        {assignedMember && (
          <Chip
            avatar={<Avatar sx={{ bgcolor: assignedMember.color }}>{assignedMember.name[0]}</Avatar>}
            label={assignedMember.name}
            size="small"
            sx={{ mr: 1 }}
          />
        )}
        {chore.autoRotate && (
          <Chip label="Rotating" size="small" color="secondary" variant="outlined" sx={{ mr: 1 }} />
        )}
        <IconButton size="small" onClick={onEdit}><Edit fontSize="small" /></IconButton>
        <IconButton size="small" onClick={onDelete}><Delete fontSize="small" /></IconButton>
      </CardContent>
    </Card>
  );
}
