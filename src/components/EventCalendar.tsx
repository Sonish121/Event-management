import React, { useMemo, useState } from 'react';
import { Box, Typography, Badge, Paper, List, ListItem, ListItemText, Chip, IconButton } from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, PickersDay, DateCalendar } from '@mui/x-date-pickers';
import { Event } from '../types';
import { format } from 'date-fns';

// Calendar with event badges and event list for selected day
interface EventCalendarProps {
  events: Event[];
  onEdit?: (event: Event) => void;
  onDelete?: (id: string) => void;
}

const EventCalendar: React.FC<EventCalendarProps> = ({ events, onEdit, onDelete }) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  // Group events by date string
  const eventsByDate = useMemo(() => {
    const map: Record<string, Event[]> = {};
    events.forEach(evt => {
      const dateStr = format(new Date(evt.date), 'yyyy-MM-dd');
      if (!map[dateStr]) map[dateStr] = [];
      map[dateStr].push(evt);
    });
    return map;
  }, [events]);

  // Custom day with badge
  const CustomDay = (props: any) => {
    const dateStr = format(props.day, 'yyyy-MM-dd');
    const hasEvents = !!eventsByDate[dateStr];
    return (
      <Badge overlap="circular" color={hasEvents ? 'primary' : 'default'} variant={hasEvents ? 'dot' : undefined}>
        <PickersDay {...props} />
      </Badge>
    );
  };

  // Events for selected date
  const selectedEvents = selectedDate ? eventsByDate[format(selectedDate, 'yyyy-MM-dd')] || [] : [];

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={3} alignItems="flex-start">
        <DateCalendar
          value={selectedDate}
          onChange={setSelectedDate}
          showDaysOutsideCurrentMonth
          slots={{ day: CustomDay }}
        />
        <Paper elevation={2} sx={{ flex: 1, p: 2, minWidth: 260, bgcolor: '#2d2a4a' }}>
          <Typography variant="h6" mb={2} sx={{ color: '#ffe082' }}>
            Events on {selectedDate ? format(selectedDate, 'yyyy-MM-dd') : ''}
          </Typography>
          {selectedEvents.length === 0 ? (
            <Typography variant="body2" color="text.secondary">No events for this day.</Typography>
          ) : (
            <List>
              {selectedEvents.map(evt => (
                <ListItem key={evt.id} alignItems="flex-start"
                  secondaryAction={
                    <Box>
                      {onEdit && (
                        <IconButton edge="end" aria-label="edit" color="primary" onClick={() => onEdit(evt)}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1976d2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19.5 3 21l1.5-4L16.5 3.5z"/></svg>
                        </IconButton>
                      )}
                      {onDelete && (
                        <IconButton edge="end" aria-label="delete" color="error" onClick={() => onDelete(evt.id)}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d32f2f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                        </IconButton>
                      )}
                    </Box>
                  }
                >
                  <ListItemText
                    primary={
                      <>
                        <Typography fontWeight={600} sx={{ color: '#ffe082' }}>{evt.title}</Typography>
                        <br />
                        <span>
                          <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', mt: 0.5 }}>
                            <Chip
                              icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="#90caf9" style={{ marginRight: 4 }}><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>}
                              label={evt.venue}
                              sx={{ bgcolor: '#3949ab', color: '#fff', ml: 1 }}
                              size="small"
                            />
                          </Box>
                        </span>
                      </>
                    }
                    secondary={<span style={{ color: '#b39ddb' }}>{evt.description}</span>}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </Paper>
      </Box>
    </LocalizationProvider>
  );
};

export default EventCalendar;
