import React from 'react';
import { Drawer, List, ListItemButton, ListItemText, Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const drawerWidth = 240;

const Sidebar: React.FC = () => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
        },
      }}
    >
      <Box sx={{ padding: 2 }}>
        <Typography variant="h5" gutterBottom>
          Dashboard
        </Typography>
      </Box>
      <List>
        {['Quizzes', 'Announcements', 'Profile'].map((text) => (
          <ListItemButton
            key={text}
            component={Link}
            to={`/${text.toLowerCase()}`}
            sx={{
              '&:hover': {
                backgroundColor: 'black',
                color: 'white',
              },
            }}
          >
            <ListItemText primary={text} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
