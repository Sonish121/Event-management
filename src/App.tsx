import React, { useState, useEffect } from 'react';
import { Container, Box, Paper, Snackbar, Alert, AppBar, Toolbar, Typography, ButtonGroup, Button, Slide, Dialog, DialogTitle, DialogContent, IconButton, useMediaQuery } from '@mui/material';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { Event } from './types';
import { EventForm, EventList, AddEventFAB, EventCalendar } from './components';
import ViewListIcon from '@mui/icons-material/ViewList';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import './App.css';

const LOCAL_KEY = 'event_management_events';

function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState<{open: boolean, message: string, severity: 'success' | 'error'}>({open: false, message: '', severity: 'success'});
  const [calendarView, setCalendarView] = useState(false);
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const [mode, setMode] = useState<'light' | 'dark'>(prefersDarkMode ? 'dark' : 'light');

  const theme = React.useMemo(
    () => createTheme({
      palette: {
        mode,
        primary: { main: '#1976d2' },
        secondary: { main: '#9c27b0' },
      },
      components: {
        MuiPaper: {
          styleOverrides: {
            root: { transition: 'background 0.3s, color 0.3s' }
          }
        }
      }
    }),
    [mode]
  );

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_KEY);
    if (stored) setEvents(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(events));
  }, [events]);

  const openAddDialog = () => {
    setEditingEvent(null);
    setDialogOpen(true);
  };
  const openEditDialog = (event: Event) => {
    setEditingEvent(event);
    setDialogOpen(true);
  };
  const closeDialog = () => {
    setEditingEvent(null);
    setDialogOpen(false);
  };

  const handleAdd = (data: Omit<Event, 'id'>) => {
    setEvents(prev => [...prev, { id: Date.now().toString(), title: data.title, description: data.description, venue: data.venue, date: data.date }]);
    setSnackbar({open: true, message: 'Event added!', severity: 'success'});
    setDialogOpen(false);
  };
  const handleUpdate = (data: Omit<Event, 'id'>) => {
    if (!editingEvent) return;
    setEvents(prev => prev.map(evt => evt.id === editingEvent.id ? { ...evt, ...data } : evt));
    setEditingEvent(null);
    setSnackbar({open: true, message: 'Event updated!', severity: 'success'});
    setDialogOpen(false);
  };
  const handleDelete = (id: string) => {
    setEvents(prev => prev.filter(evt => evt.id !== id));
    setSnackbar({open: true, message: 'Event deleted!', severity: 'success'});
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" color="primary" enableColorOnDark>
        <Toolbar>
          <Typography variant="h5" fontWeight={700} sx={{ flexGrow: 1 }}>
            Event Management Dashboard
          </Typography>
          <IconButton color="inherit" onClick={() => setMode(mode === 'light' ? 'dark' : 'light')} sx={{ ml: 1 }}>
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box mb={3} display="flex" flexDirection={{ xs: 'column', sm: 'row' }} alignItems={{ sm: 'center' }} justifyContent="space-between">
          <Typography variant="h6" color="text.secondary" mb={{ xs: 2, sm: 0 }}>
            Welcome! Manage your organization's events below. Add, edit, or remove events as needed.
          </Typography>
          <ButtonGroup variant="outlined" color="primary" sx={{ boxShadow: 1 }}>
            <Button
              variant={calendarView ? 'outlined' : 'contained'}
              startIcon={<ViewListIcon />}
              onClick={() => setCalendarView(false)}
            >
              Grid
            </Button>
            <Button
              variant={calendarView ? 'contained' : 'outlined'}
              startIcon={<CalendarMonthIcon />}
              onClick={() => setCalendarView(true)}
            >
              Calendar
            </Button>
          </ButtonGroup>
        </Box>
        <Paper elevation={3} sx={{ p: { xs: 1, sm: 3 }, minHeight: 320, transition: 'box-shadow 0.3s' }}>
          <Slide direction="up" in={!calendarView} mountOnEnter unmountOnExit>
            <div>
              <EventList events={events} onEdit={openEditDialog} onDelete={handleDelete} />
            </div>
          </Slide>
          <Slide direction="up" in={calendarView} mountOnEnter unmountOnExit>
            <div>
              <EventCalendar events={events} onEdit={openEditDialog} onDelete={handleDelete} />
            </div>
          </Slide>
        </Paper>
        <AddEventFAB onClick={openAddDialog} />
        <Dialog open={dialogOpen} onClose={closeDialog} maxWidth="sm" fullWidth>
          <DialogTitle>{editingEvent ? 'Edit Event' : 'Add Event'}</DialogTitle>
          <DialogContent>
            <EventForm
              initialValues={editingEvent || {}}
              onSubmit={editingEvent ? handleUpdate : handleAdd}
              onCancel={closeDialog}
              isEditing={!!editingEvent}
              existingEvents={events}
            />
          </DialogContent>
        </Dialog>
        <Snackbar
          open={snackbar.open}
          autoHideDuration={2500}
          onClose={() => setSnackbar(s => ({ ...s, open: false }))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </ThemeProvider>
  );
}

export default App;
