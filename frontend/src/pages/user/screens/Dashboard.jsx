import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Card, CardContent, Grid, Typography, Stack, Chip, Avatar } from '@mui/material';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';

export default function Dashboard() {
  const { t } = useTranslation();

  const stats = [
    { label: 'Active users', value: '2.4k', icon: <GroupRoundedIcon />, accent: 'primary' },
    { label: 'Growth', value: '+18.2%', icon: <TrendingUpRoundedIcon />, accent: 'secondary' },
    { label: 'Protected', value: '99.9%', icon: <ShieldRoundedIcon />, accent: 'success' }
  ];

  return (
    <Box sx={{ py: 2 }}>
      <Card sx={{ p: { xs: 2, md: 3 }, borderRadius: 4, background: 'linear-gradient(135deg, rgba(79,70,229,0.95) 0%, rgba(6,182,212,0.92) 100%)', color: 'white' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
          <Box>
            <Chip label="Productivity pulse" sx={{ bgcolor: 'rgba(255,255,255,0.18)', color: 'white', mb: 1 }} />
            <Typography variant="h4" fontWeight={700}>{t('Welcome to Your Dashboard')}</Typography>
            <Typography variant="body1" sx={{ mt: 1, opacity: 0.9 }}>Monitor your teams, accounts, and user operations from one streamlined place.</Typography>
          </Box>
          <Avatar sx={{ width: 64, height: 64, bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}><TrendingUpRoundedIcon fontSize="large" /></Avatar>
        </Stack>
      </Card>

      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        {stats.map((item) => (
          <Grid item xs={12} md={4} key={item.label}>
            <Card sx={{ height: '100%', borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Avatar sx={{ bgcolor: `${item.accent}.main`, color: 'white' }}>{item.icon}</Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>{item.value}</Typography>
                    <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
