import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import {
  AppBar, Box, CssBaseline, Drawer, IconButton,
  Toolbar, Typography, Button, Stack, Chip
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DropDown from './components/DropDown';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Sidebar from './components/Sidebar';
import GroupsIcon from "@mui/icons-material/Groups";
import Tooltip from "@mui/material/Tooltip";
import Divider from "@mui/material/Divider";

const drawerWidth = 260;

export default function Layout() {
  const { t } = useTranslation();
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("token");
  const location = useLocation();
  const publicRoutes = ['/login', '/register', '/'];
  const isPublicRoute = publicRoutes.includes(location.pathname);

  const handleDrawerToggle = () => {
    setOpen(!open);
  };

  return (
    <Box sx={{
      display: 'flex', minHeight: '100vh',
      background: "linear-gradient(180deg,#f8fafc 0%,#eef2ff 45%,#ffffff 100%)"
    }}>
      <CssBaseline />

      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: "rgba(255,255,255,.82)",
          boxShadow: "0 8px 30px rgba(15,23,42,.08)",
          color: 'text.primary',
          backdropFilter: 'blur(18px)',
          borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 72, md: 80 }, px: { xs: 2, md: 3 } }}>
          {!isPublicRoute && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{
                mr: 2,
                borderRadius: 3,
                border: "1px solid rgba(148,163,184,.22)",
                transition: ".25s",

                "&:hover": {
                  background: "#eef2ff",
                  transform: "scale(1.04)",
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              flexGrow: 1,
            }}
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: 3,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg,#4f46e5,#06b6d4)",
                color: "#fff",
                boxShadow: "0 8px 25px rgba(79,70,229,.35)",
              }}
            >
              <GroupsIcon fontSize="medium" />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: {
                    xs: "1rem",
                    md: "1.2rem",
                  },
                }}
              >
                User Operations Hub
              </Typography>

              <Typography
                sx={{
                  color: "text.secondary",
                  fontSize: ".75rem",
                  display: {
                    xs: "none",
                    md: "block",
                  },
                }}
              >
                Secure • Fast • Scalable
              </Typography>
            </Box>
          </Box>
          {isAuthenticated ? (
            <Stack direction="row" spacing={1} alignItems="center">
              <Chip
                label="Admin"
                color="primary"
                size="small"
                sx={{
                  fontWeight: 700,
                  borderRadius: 2
                }}
              />
              <DropDown />
            </Stack>
          ) : (
            <Stack direction="row" spacing={1}>
              <Button
                variant={location.pathname === '/' ? 'contained' : 'text'}
                color={location.pathname === '/' ? 'primary' : 'inherit'}
                onClick={() => navigate('/')}
              >
                {t('Home')}
              </Button>
              <Button
                variant={location.pathname === '/register' ? 'contained' : 'text'}
                color={location.pathname === '/register' ? 'primary' : 'inherit'}
                onClick={() => navigate('/register')}
              >
                {t('Register')}
              </Button>
              <Button
                variant={location.pathname === '/login' ? 'contained' : 'text'}
                color={location.pathname === '/login' ? 'primary' : 'inherit'}
                onClick={() => navigate('/login')}
              >
                {t('Login')}
              </Button>
            </Stack>
          )}
        </Toolbar>
      </AppBar>

      {!isPublicRoute && (
        <Drawer
          variant="temporary"
          anchor="left"
          open={open}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box', background: "#fff",
              boxShadow: "8px 0 24px rgba(15,23,42,.08)",
              borderRight: '1px solid rgba(148, 163, 184, 0.25)',
            },
          }}
        >
          <Sidebar handleDrawerToggle={handleDrawerToggle} />
        </Drawer>
      )}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 3 },
          transition: 'margin 0.3s ease',
          background: 'transparent',
        }}
      >
        <Toolbar />
        <Box sx={{ maxWidth: 1400, mx: 'auto', width: '100%' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
