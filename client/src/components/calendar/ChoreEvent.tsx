import { Box, Typography } from '@mui/material';
import { EventProps } from 'react-big-calendar';

interface ChoreEventResource {
  memberName: string;
  memberColor: string;
}

export default function ChoreEvent({ event }: EventProps) {
  const resource = event.resource as ChoreEventResource;

  return (
    <Box
      sx={{
        bgcolor: resource.memberColor,
        color: '#fff',
        borderRadius: 0.5,
        px: 0.5,
        py: 0.25,
        fontSize: '0.75rem',
        lineHeight: 1.3,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}
    >
      <Typography variant="caption" sx={{ fontWeight: 500, color: 'inherit' }}>
        {event.title}
      </Typography>
      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', ml: 0.5 }}>
        {resource.memberName}
      </Typography>
    </Box>
  );
}
