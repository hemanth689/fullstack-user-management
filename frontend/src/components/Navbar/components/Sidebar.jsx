import React from 'react';
import {
  Box, Divider, List, ListItem, ListItemButton, ListItemText, Typography, Stack, Chip
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const navItems = [
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Profile', path: '/profile' },
  { name: 'InfiniteUsers', path: '/users1' },
  { name: 'MUIUsers', path: '/users2' },
  { name: 'CustomPaginatedUsers', path: '/users3' },
  { name: 'DraggableUsers', path: '/users4' },
];

export default function Sidebar({ handleDrawerToggle }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  return (
    <Box sx={{ width: 260, p: 2 }} onClick={handleDrawerToggle}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Box>
          <Typography variant="subtitle2" color="text.secondary">Workspace</Typography>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Operations Hub</Typography>
        </Box>
        <Chip label="Live" color="primary" size="small" />
      </Stack>
      <Divider sx={{ mb: 2 }} />
      <List disablePadding>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItem key={item.name} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 2,
                  backgroundColor: active ? 'rgba(79, 70, 229, 0.12)' : 'transparent',
                  color: active ? 'primary.main' : 'text.primary',
                  '&:hover': { backgroundColor: active ? 'rgba(79, 70, 229, 0.16)' : 'rgba(148, 163, 184, 0.12)' },
                }}
              >
                <ListItemText primary={t(item.name)} sx={{ '& .MuiListItemText-primary': { fontWeight: active ? 700 : 500 } }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}
