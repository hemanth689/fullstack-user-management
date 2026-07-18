import React, { useMemo, useState, useEffect } from 'react';
import UsersTable from '../../../components/Table/index.jsx';
import Pagination from '../../../components/common/components/Pagination.jsx';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers } from '../../../redux/users/user.thunk.js';
import { useTranslation } from 'react-i18next';
import { Backdrop, Box, Card, CardContent, CircularProgress, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

export default function Users() {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(3);
    const dispatch = useDispatch();
    const { users, loading, error } = useSelector((state) => state.users);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setPage(0);
    };

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    const filteredUsers = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();
        if (!term) return users;
        return users.filter((user) => user.username.toLowerCase().includes(term));
    }, [users, searchTerm]);

    const paginatedUsers = useMemo(() => {
        const start = page * rowsPerPage;
        return filteredUsers.slice(start, start + rowsPerPage);
    }, [filteredUsers, page, rowsPerPage]);

    const handleChangePage = (_, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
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
                            <Typography variant="subtitle2" color="text.secondary">Paginated workspace</Typography>
                            <Typography variant="h5" fontWeight={700}>{t('Registered Users')}</Typography>
                        </Box>
                        <TextField
                            size="small"
                            placeholder={t('search by username...')}
                            value={searchTerm}
                            onChange={handleSearch}
                            sx={{ minWidth: { xs: '100%', sm: 280 } }}
                            InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon color="action" /></InputAdornment> }}
                        />
                    </Stack>
                </CardContent>
            </Card>

            <UsersTable users={paginatedUsers} />
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                <Pagination
                    count={filteredUsers.length}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Box>
        </>
    );
}
