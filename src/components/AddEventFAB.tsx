import React from 'react';
import { Fab, Tooltip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

interface AddEventFABProps {
  onClick: () => void;
}

const AddEventFAB: React.FC<AddEventFABProps> = ({ onClick }) => (
  <Tooltip title="Add Event">
    <Fab
      color="primary"
      aria-label="add"
      onClick={onClick}
      sx={{
        position: 'fixed',
        bottom: 32,
        right: 32,
        zIndex: 1200,
        boxShadow: 4,
      }}
    >
      <AddIcon />
    </Fab>
  </Tooltip>
);

export default AddEventFAB;
