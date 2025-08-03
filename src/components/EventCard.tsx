import React from 'react';
import { Card, CardContent, Typography, CardActions, IconButton, Chip, Box, Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import EventIcon from '@mui/icons-material/Event';
import PlaceIcon from '@mui/icons-material/Place';
import { Event } from '../types';
import { format, isBefore } from 'date-fns';

interface EventCardProps {
  event: Event;
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onEdit, onDelete }) => {
  const isPast = isBefore(new Date(event.date), new Date());
  return (
    <Card
      sx={{
        borderLeft: 4,
        borderColor: isPast ? 'grey.400' : 'primary.main',
        boxShadow: 3,
        mb: 2,
        minWidth: 275,
        bgcolor: '#2d2a4a', // deep indigo for dark mode
        position: 'relative',
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" mb={1} gap={1}>
          <EventIcon color={isPast ? 'disabled' : 'primary'} />
          <Typography variant="h6" fontWeight={600} sx={{ color: '#ffe082' }}>
            {event.title}
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#b39ddb' }} mb={1}>
          {event.description}
        </Typography>
        <Box display="flex" gap={1} alignItems="center" mb={1}>
          <Chip
            icon={<PlaceIcon sx={{ color: '#90caf9' }} />}
            label={event.venue}
            sx={{ bgcolor: '#3949ab', color: '#fff' }}
            size="small"
          />
          <Chip
            label={format(new Date(event.date), 'yyyy-MM-dd')}
            sx={{ bgcolor: '#8e24aa', color: '#fff' }}
            size="small"
          />
        </Box>
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Tooltip title="Edit">
          <IconButton onClick={() => onEdit(event)} color="primary">
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton onClick={() => onDelete(event.id)} color="error">
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
};

export default EventCard;
