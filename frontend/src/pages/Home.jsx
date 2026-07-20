import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import FlashOnOutlinedIcon from '@mui/icons-material/FlashOnOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import './Home.css';

function FeatureCard({ icon, title, subtitle }) {
  return (
    <Card elevation={0} className="feature-card">
      <Stack spacing={2}>
        <Box className="feature-card-icon">{icon}</Box>
        <Box>
          <Typography variant="h6" className="feature-card-title">
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" className="feature-card-copy">
            {subtitle}
          </Typography>
        </Box>
      </Stack>
    </Card>
  );
}

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const featuresRef = React.useRef(null);
  const isAuthenticated = Boolean(localStorage.getItem('token'));

  const handleGetStarted = () => {
    navigate(isAuthenticated ? '/dashboard' : '/login');
  };

  const handleWatchDemo = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Box className="home-page">
      <Container maxWidth="xl" justifyContent="center">
        <Grid container spacing={6} alignItems="center" justifyContent="center" className="home-hero-grid">
          <Grid item xs={12} md={6}>
            <Stack spacing={3}>
              <Box className="home-hero-badge">
                <RocketLaunchIcon className="home-hero-badge-icon" />
                <Typography variant="body2" className="home-hero-badge-text">
                  User Operations Hub
                </Typography>
              </Box>

              <Box>
                <Typography className="home-hero-title">
                  Manage Users Effortlessly
                </Typography>
                <Typography className="home-hero-copy">
                  Modern secure scalable platform to manage users with authentication, dashboards, CRUD operations and analytics.
                </Typography>
              </Box>

              <Stack direction="row" spacing={2} className="home-cta-group">
                <Button
                  variant="contained"
                  size="large"
                  className="home-cta-primary"
                  startIcon={<RocketLaunchIcon />}
                  onClick={handleGetStarted}
                >
                  Get Started
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  className="home-cta-secondary"
                  startIcon={<PlayCircleFilledWhiteIcon />}
                  onClick={handleWatchDemo}
                >
                  Watch Demo
                </Button>
              </Stack>
            </Stack>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card elevation={0} className="home-dashboard-card home-dashboard-fullcard">
              <Stack spacing={2.5}>
                <Box className="home-dashboard-header">
                  <Typography variant="subtitle2" className="home-dashboard-label">
                    Dashboard overview
                  </Typography>
                  <Box className="home-dashboard-chip" />
                </Box>

                <Box className="home-dashboard-stat">
                  <Box className="home-dashboard-stat-figure">
                    <VerifiedUserOutlinedIcon className="home-dashboard-icon" />
                  </Box>
                  <Box>
                    <Typography variant="h5" className="home-dashboard-value">
                      9.8K active users
                    </Typography>
                    <Typography variant="body2" className="home-dashboard-copy">
                      Secure accounts and fast onboarding.
                    </Typography>
                  </Box>
                </Box>

                <Box className="home-dashboard-smallcards">
                  <Box className="home-dashboard-smallcard">
                    <Typography variant="subtitle2" className="home-dashboard-smalllabel">
                      User retention
                    </Typography>
                    <Typography variant="h6" className="home-dashboard-smallvalue">
                      92%
                    </Typography>
                  </Box>
                  <Box className="home-dashboard-smallcard">
                    <Typography variant="subtitle2" className="home-dashboard-smalllabel">
                      Tasks completed
                    </Typography>
                    <Typography variant="h6" className="home-dashboard-smallvalue">
                      124
                    </Typography>
                  </Box>
                </Box>

                <Box className="home-dashboard-footer">
                  {['Users', 'Analytics', 'Reports'].map((label) => (
                    <Box key={label} className="home-dashboard-footer-item">
                      <Typography variant="subtitle2" className="home-dashboard-footer-label">
                        {label}
                      </Typography>
                      <Typography variant="h6" className="home-dashboard-footer-value">
                        {label === 'Users' ? '4.9k' : label === 'Analytics' ? '98%' : '13'}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Stack>
            </Card>
          </Grid>
        </Grid>

        <Box ref={featuresRef} sx={{ mt: 4 }}>
          <Typography variant="subtitle1" className="features-section-heading">
            Explore the core platform capabilities
          </Typography>
          <Grid container spacing={3} className="feature-grid">
            <Grid item xs={12} sm={6} md={3}>
              <FeatureCard icon={<ShieldOutlinedIcon />} title="Secure" subtitle="Enterprise grade security for your data." />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FeatureCard icon={<FlashOnOutlinedIcon />} title="Fast" subtitle="Lightning speeds for managing users." />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FeatureCard icon={<BarChartOutlinedIcon />} title="Scalable" subtitle="Grow with confidence as your business expands." />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FeatureCard icon={<VerifiedUserOutlinedIcon />} title="Reliable" subtitle="95.9% uptime with dependable operations." />
            </Grid>
          </Grid>
        </Box>

        <Box className="home-footer-panel">
          <Grid
            container
            // spacing={3}
            className="home-footer-grid"
            justifyContent="space-around"
          >
            <Grid item xs={12} sm={4}>
              <Box className="home-footer-column">
                <Typography className="home-footer-title">
                  Project Features
                </Typography>

                <Box className="home-footer-list">
                  <Typography className="home-footer-text">
                    Authentication and role-based access
                  </Typography>
                  <Typography className="home-footer-text">
                    Dashboard with real-time insights
                  </Typography>
                  <Typography className="home-footer-text">
                    Complete CRUD user management
                  </Typography>
                  <Typography className="home-footer-text">
                    Secure JWT authentication
                  </Typography>
                  <Typography className="home-footer-text">
                    Infinite scrolling & pagination
                  </Typography>
                  <Typography className="home-footer-text">
                    Responsive modern UI
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box className="home-footer-column">
                <Typography className="home-footer-title">
                  Technologies Used
                </Typography>

                <Box className="home-footer-list">
                  <Typography className="home-footer-text">
                    React.js & Material UI
                  </Typography>
                  <Typography className="home-footer-text">
                    Redux Toolkit & React Router
                  </Typography>
                  <Typography className="home-footer-text">
                    Node.js & Express.js
                  </Typography>
                  <Typography className="home-footer-text">
                    Sequelize ORM & PostgreSQL
                  </Typography>
                  <Typography className="home-footer-text">
                    REST APIs & JWT Security
                  </Typography>
                  <Typography className="home-footer-text">
                    Git & GitHub Workflow
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box className="home-footer-column">
                <Typography className="home-footer-title">
                  About this Project
                </Typography>

                <Box className="home-footer-list">
                  <Typography className="home-footer-text">
                    Modern full-stack user management platform.
                  </Typography>
                  <Typography className="home-footer-text">
                    Designed with scalable architecture.
                  </Typography>
                  <Typography className="home-footer-text">
                    Production-ready authentication system.
                  </Typography>
                  <Typography className="home-footer-text">
                    Interactive dashboards and analytics.
                  </Typography>
                  <Typography className="home-footer-text">
                    Clean reusable React components.
                  </Typography>
                  <Typography className="home-footer-text">
                    Optimized for performance and usability.
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
