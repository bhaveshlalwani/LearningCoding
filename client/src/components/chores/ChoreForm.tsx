import { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, FormControl, InputLabel, Select, MenuItem,
  FormControlLabel, Switch, Box, Chip, Typography,
  Checkbox, ListItemText, OutlinedInput, SelectChangeEvent,
} from '@mui/material';
import { Chore, CreateChoreBody, Member, RecurrenceType, RotationInterval } from '../../types';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const RECURRENCE_LABELS: Record<RecurrenceType, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  biweekly: 'Biweekly',
  monthly: 'Monthly',
  specific_days: 'Specific Days',
};

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateChoreBody) => void;
  chore?: Chore | null;
  members: Member[];
}

export default function ChoreForm({ open, onClose, onSubmit, chore, members }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [assignedMemberId, setAssignedMemberId] = useState<number>(0);
  const [recurrenceType, setRecurrenceType] = useState<RecurrenceType>('weekly');
  const [recurrenceDays, setRecurrenceDays] = useState<number[]>([1]);
  const [monthDay, setMonthDay] = useState(1);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [autoRotate, setAutoRotate] = useState(false);
  const [rotationMemberIds, setRotationMemberIds] = useState<number[]>([]);
  const [rotationInterval, setRotationInterval] = useState<RotationInterval>('weekly');

  useEffect(() => {
    if (chore) {
      setName(chore.name);
      setDescription(chore.description ?? '');
      setAssignedMemberId(chore.assignedMemberId ?? 0);
      setRecurrenceType(chore.recurrenceType);
      if (chore.recurrenceType === 'monthly') {
        setMonthDay(chore.recurrenceDays?.[0] ?? 1);
      } else {
        setRecurrenceDays(chore.recurrenceDays ?? [1]);
      }
      setStartDate(chore.startDate);
      setEndDate(chore.endDate ?? '');
      setAutoRotate(chore.autoRotate);
      setRotationMemberIds(chore.rotationMemberIds ?? []);
      setRotationInterval(chore.rotationInterval ?? 'weekly');
    } else {
      setName('');
      setDescription('');
      setAssignedMemberId(members[0]?.id ?? 0);
      setRecurrenceType('weekly');
      setRecurrenceDays([1]);
      setMonthDay(1);
      setStartDate(new Date().toISOString().split('T')[0]);
      setEndDate('');
      setAutoRotate(false);
      setRotationMemberIds([]);
      setRotationInterval('weekly');
    }
  }, [chore, open, members]);

  const needsDayOfWeek = ['weekly', 'biweekly', 'specific_days'].includes(recurrenceType);
  const needsMonthDay = recurrenceType === 'monthly';
  const isMultiDay = recurrenceType === 'specific_days';

  const handleDayToggle = (day: number) => {
    if (isMultiDay) {
      setRecurrenceDays(prev =>
        prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day].sort()
      );
    } else {
      setRecurrenceDays([day]);
    }
  };

  const handleRotationMembersChange = (e: SelectChangeEvent<number[]>) => {
    const val = e.target.value;
    setRotationMemberIds(typeof val === 'string' ? [] : val);
  };

  const handleSubmit = () => {
    if (!name.trim() || !assignedMemberId || !startDate) return;

    const data: CreateChoreBody = {
      name: name.trim(),
      description: description.trim() || undefined,
      assignedMemberId,
      recurrenceType,
      startDate,
      endDate: endDate || undefined,
      autoRotate,
    };

    if (needsDayOfWeek) {
      data.recurrenceDays = recurrenceDays;
    } else if (needsMonthDay) {
      data.recurrenceDays = [monthDay];
    }

    if (autoRotate && rotationMemberIds.length > 0) {
      data.rotationMemberIds = rotationMemberIds;
      data.rotationInterval = rotationInterval;
    }

    onSubmit(data);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{chore ? 'Edit Chore' : 'Add Chore'}</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          label="Chore Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <TextField
          label="Description (optional)"
          fullWidth
          margin="normal"
          value={description}
          onChange={e => setDescription(e.target.value)}
          multiline
          rows={2}
        />

        <FormControl fullWidth margin="normal">
          <InputLabel>Assigned To</InputLabel>
          <Select
            value={assignedMemberId}
            onChange={e => setAssignedMemberId(e.target.value as number)}
            label="Assigned To"
          >
            {members.map(m => (
              <MenuItem key={m.id} value={m.id}>{m.name}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth margin="normal">
          <InputLabel>Recurrence</InputLabel>
          <Select
            value={recurrenceType}
            onChange={e => setRecurrenceType(e.target.value as RecurrenceType)}
            label="Recurrence"
          >
            {Object.entries(RECURRENCE_LABELS).map(([key, label]) => (
              <MenuItem key={key} value={key}>{label}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {needsDayOfWeek && (
          <Box sx={{ mt: 1, mb: 1 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {isMultiDay ? 'Select days:' : 'Select day:'}
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
              {DAY_LABELS.map((label, idx) => (
                <Chip
                  key={idx}
                  label={label}
                  onClick={() => handleDayToggle(idx)}
                  color={recurrenceDays.includes(idx) ? 'primary' : 'default'}
                  variant={recurrenceDays.includes(idx) ? 'filled' : 'outlined'}
                />
              ))}
            </Box>
          </Box>
        )}

        {needsMonthDay && (
          <TextField
            label="Day of Month"
            type="number"
            fullWidth
            margin="normal"
            value={monthDay}
            onChange={e => setMonthDay(Math.min(31, Math.max(1, parseInt(e.target.value) || 1)))}
            inputProps={{ min: 1, max: 31 }}
          />
        )}

        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            label="Start Date"
            type="date"
            margin="normal"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ flex: 1 }}
          />
          <TextField
            label="End Date (optional)"
            type="date"
            margin="normal"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ flex: 1 }}
          />
        </Box>

        <FormControlLabel
          control={<Switch checked={autoRotate} onChange={e => setAutoRotate(e.target.checked)} />}
          label="Auto-rotate assignment"
          sx={{ mt: 1 }}
        />

        {autoRotate && (
          <>
            <FormControl fullWidth margin="normal">
              <InputLabel>Rotation Members</InputLabel>
              <Select
                multiple
                value={rotationMemberIds}
                onChange={handleRotationMembersChange}
                input={<OutlinedInput label="Rotation Members" />}
                renderValue={selected =>
                  selected.map(id => members.find(m => m.id === id)?.name ?? id).join(', ')
                }
              >
                {members.map(m => (
                  <MenuItem key={m.id} value={m.id}>
                    <Checkbox checked={rotationMemberIds.includes(m.id)} />
                    <ListItemText primary={m.name} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth margin="normal">
              <InputLabel>Rotate Every</InputLabel>
              <Select
                value={rotationInterval}
                onChange={e => setRotationInterval(e.target.value as RotationInterval)}
                label="Rotate Every"
              >
                <MenuItem value="daily">Day</MenuItem>
                <MenuItem value="weekly">Week</MenuItem>
                <MenuItem value="biweekly">Two Weeks</MenuItem>
                <MenuItem value="monthly">Month</MenuItem>
              </Select>
            </FormControl>
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!name.trim() || !assignedMemberId || !startDate}
        >
          {chore ? 'Save' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
