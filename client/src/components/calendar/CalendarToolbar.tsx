import { Box, Button, ButtonGroup, IconButton, Typography } from '@mui/material';
import { ChevronLeft, ChevronRight, Today } from '@mui/icons-material';
import { ToolbarProps, View } from 'react-big-calendar';

export default function CalendarToolbar({ label, onNavigate, onView, view }: ToolbarProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconButton onClick={() => onNavigate('PREV')} size="small">
          <ChevronLeft />
        </IconButton>
        <Button onClick={() => onNavigate('TODAY')} startIcon={<Today />} size="small">
          Today
        </Button>
        <IconButton onClick={() => onNavigate('NEXT')} size="small">
          <ChevronRight />
        </IconButton>
      </Box>

      <Typography variant="h6">{label}</Typography>

      <ButtonGroup size="small">
        <Button
          variant={view === 'month' ? 'contained' : 'outlined'}
          onClick={() => onView('month' as View)}
        >
          Month
        </Button>
        <Button
          variant={view === 'week' ? 'contained' : 'outlined'}
          onClick={() => onView('week' as View)}
        >
          Week
        </Button>
      </ButtonGroup>
    </Box>
  );
}
