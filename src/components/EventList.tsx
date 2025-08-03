import React from 'react';
import { Typography, Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import { Event } from '../types';
import EventCard from './EventCard';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';

interface EventListProps {
  events: Event[];
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
}

const EventList: React.FC<EventListProps> = ({ events, onEdit, onDelete }) => {
  if (events.length === 0) {
    return (
      <Box textAlign="center" py={5}>
        <EventAvailableIcon color="disabled" sx={{ fontSize: 60, mb: 2 }} />
        <Typography variant="h6" color="text.secondary">No events yet. Click the + button to add your first event!</Typography>
      </Box>
    );
  }
  return (
    <Grid container spacing={2}>
      {events.map(event => (
        <Box key={event.id} sx={{ width: { xs: '100%', sm: '50%' }, px: 1, mb: 2 }}>
          <EventCard event={event} onEdit={onEdit} onDelete={onDelete} />
        </Box>
      ))}
    </Grid>
  );
};

export default EventList;
