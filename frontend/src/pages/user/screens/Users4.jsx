import React, { useMemo, useState, useEffect } from 'react';
import UsersTable from '../../../components/Table/components/DragUsers';
import useFetchUsers from '../hooks/useFetchUsers';
import { useTranslation } from 'react-i18next';
import { DndContext, closestCenter } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Box, Button, Card, CardContent, CircularProgress, InputAdornment, Stack, TextField, Typography } from "@mui/material";
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

export default function Users() {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');
    const [displayCount, setDisplayCount] = useState(10);
    const { users: fetchedUsers, loading } = useFetchUsers(import.meta.env.VITE_API_URL);
    const [users, setUsers] = useState([]);
    const [loadingMore, setLoadingMore] = useState(false);

    useEffect(() => {
        setUsers(fetchedUsers);
    }, [fetchedUsers]);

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

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (!over) return;
        if (active.id !== over.id) {
            const oldIndex = users.findIndex((user) => user.id === active.id);
            const newIndex = users.findIndex((user) => user.id === over.id);
            setUsers((prev) => arrayMove(prev, oldIndex, newIndex));
        }
    };

    const handleLoadMore = () => {
        if (displayCount < filteredUsers.length) {
            setLoadingMore(true);
            setTimeout(() => {
                setDisplayCount((prev) => Math.min(prev + 10, filteredUsers.length));
                setLoadingMore(false);
            }, 500);
        }
    };

    return (
        <>
            <Card sx={{ mb: 2, borderRadius: 4, border: '1px solid rgba(148, 163, 184, 0.2)' }}>
                <CardContent>
                    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ xs: 'stretch', md: 'center' }}>
                        <Box>
                            <Typography variant="subtitle2" color="text.secondary">Drag-and-drop workspace</Typography>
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

            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={visibleUsers.map((user) => user.id)} strategy={verticalListSortingStrategy}>
                    <UsersTable users={visibleUsers} />
                </SortableContext>
            </DndContext>

            {displayCount < filteredUsers.length && (
                <Box sx={{ textAlign: 'center', my: 3 }}>
                    {loadingMore ? (
                        <CircularProgress size={30} />
                    ) : (
                        <Button variant="contained" onClick={handleLoadMore}>
                            {t('Load More')}
                        </Button>
                    )}
                </Box>
            )}

            {filteredUsers.length === 0 && (
                <Typography textAlign="center" sx={{ py: 3, color: 'text.secondary' }}>
                    {t('No users found.')}
                </Typography>
            )}
        </>
    );
}
