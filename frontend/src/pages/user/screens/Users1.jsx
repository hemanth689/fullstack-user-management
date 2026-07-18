import React, { useMemo, useState, useEffect } from 'react';
import UsersTable from '../../../components/Table/index.jsx';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers } from '../../../redux/users/user.thunk.js';
import { Backdrop, Box, Card, CardContent, CircularProgress, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import DownloadUsers from '../../../components/Table/components/DownloadUsers.jsx';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

export default function Users() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState('');
  const [displayCount, setDisplayCount] = useState(10);

  const { users, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setDisplayCount(10);
  };

  const filteredUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return users;
    return users.filter((user) => user.username.toLowerCase().includes(term));
  }, [users, searchTerm]);

  const visibleUsers = useMemo(() => filteredUsers.slice(0, displayCount), [filteredUsers, displayCount]);

  const fetchMoreData = () => {
    if (displayCount < filteredUsers.length) {
      setDisplayCount((prev) => Math.min(prev + 10, filteredUsers.length));
    }
  };

  if (error) {
    return <Typography color="error" textAlign="center">{t('Error fetching users')}: {error}</Typography>;
  }

  return (
    <>
      <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <Card sx={{ mb: 2, borderRadius: 4, border: '1px solid rgba(148, 163, 184, 0.2)' }}>
        <CardContent>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ xs: 'stretch', md: 'center' }}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">Infinite scroll workspace</Typography>
              <Typography variant="h5" fontWeight={700}>{t('Registered Users')}</Typography>
            </Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems="center">
              <TextField
                size="small"
                placeholder={t('search by username...')}
                value={searchTerm}
                onChange={handleSearch}
                sx={{ minWidth: { xs: '100%', sm: 280 } }}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon color="action" /></InputAdornment> }}
              />
              <DownloadUsers />
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <InfiniteScroll
        dataLength={visibleUsers.length}
        next={fetchMoreData}
        hasMore={visibleUsers.length < filteredUsers.length}
        loader={<Typography textAlign="center" sx={{ py: 2 }}>{t('Loading more users...')}</Typography>}
        endMessage={filteredUsers.length > 0 && <Typography textAlign="center" sx={{ py: 2 }}><b>{t('No more users to display.')}</b></Typography>}
      >
        <UsersTable users={visibleUsers} />
      </InfiniteScroll>

      {filteredUsers.length === 0 && !loading && (
        <Typography textAlign="center" sx={{ py: 3, color: 'text.secondary' }}>
          {t('No users found.')}
        </Typography>
      )}
    </>
  );
}
