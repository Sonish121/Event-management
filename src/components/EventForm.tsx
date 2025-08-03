import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { TextField, Button, Box, Typography } from '@mui/material';
import { Event } from '../types';

interface EventFormProps {
  initialValues?: Partial<Event>;
  onSubmit: (data: Omit<Event, 'id'>) => void;
  onCancel?: () => void;
  isEditing?: boolean;
  existingEvents: Event[];
}

const EventForm: React.FC<EventFormProps> = ({
  initialValues = {},
  onSubmit,
  onCancel,
  isEditing = false,
  existingEvents,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setError,
  } = useForm<Omit<Event, 'id'>>({
    defaultValues: {
      title: initialValues.title || '',
      description: initialValues.description || '',
      venue: initialValues.venue || '',
      date: initialValues.date || '',
    },
  });

  const watchVenue = watch('venue');
  const watchDate = watch('date');

  const checkCollision = (venue: string, date: string) => {
    return existingEvents.some(
      (evt) => evt.venue === venue && evt.date === date && (!isEditing || evt.id !== (initialValues as Event).id)
    );
  };

  const onFormSubmit: SubmitHandler<Omit<Event, 'id'>> = (data) => {
    if (checkCollision(data.venue, data.date)) {
      setError('venue', { type: 'manual', message: 'Venue and date collide with an existing event.' });
      setError('date', { type: 'manual', message: 'Venue and date collide with an existing event.' });
      return;
    }
    onSubmit(data);
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onFormSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
      <Typography variant="h6" mb={1}>{isEditing ? 'Edit Event' : 'Add Event'}</Typography>
      <TextField
        label="Title"
        {...register('title', { required: 'Title is required' })}
        error={!!errors.title}
        helperText={errors.title?.message ? String(errors.title.message) : ''}
        fullWidth
      />
      <TextField
        label="Description"
        {...register('description', { required: 'Description is required' })}
        error={!!errors.description}
        helperText={errors.description?.message ? String(errors.description.message) : ''}
        fullWidth
      />
      <TextField
        label="Venue"
        {...register('venue', { required: 'Venue is required' })}
        error={!!errors.venue}
        helperText={errors.venue?.message ? String(errors.venue.message) : ''}
        fullWidth
      />
      <TextField
        label="Date"
        type="date"
        {...register('date', { required: 'Date is required' })}
        error={!!errors.date}
        helperText={errors.date?.message ? String(errors.date.message) : ''}
        InputLabelProps={{ shrink: true }}
        fullWidth
      />
      <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
        <Button type="submit" variant="contained" color="primary">
          {isEditing ? 'Update' : 'Add'}
        </Button>
        {onCancel && (
          <Button variant="outlined" color="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default EventForm;
