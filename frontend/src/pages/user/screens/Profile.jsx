import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser, updateUser, uploadProfilePic } from "../../../redux/users/user.thunk";
import '../styles/profile.css';
import { Avatar, Box, Button, Card, CardContent, Chip, Divider, Grid, IconButton, Paper, Stack, Typography } from '@mui/material';
import UserDialog from '../../../components/Table/components/UserDialog';
import { toast } from "react-toastify";
import EditIcon from '@mui/icons-material/Edit';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneAndroidRoundedIcon from '@mui/icons-material/PhoneAndroidRounded';

const API_URL = import.meta.env.VITE_API_URL;

export default function Profile() {
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({ username: "", email: "", phoneNo: "" });
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.users);
  const [selectedFile, setSelectedFile] = useState(null);
  const [editPicMode, setEditPicMode] = useState(false);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  const handleEdit = (user) => {
    setFormData({ username: user.username, email: user.email, phoneNo: user.phoneNo || "" });
    setOpenDialog(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    const resultAction = await dispatch(updateUser({ email: formData.email, username: formData.username, phoneNo: formData.phoneNo }));

    if (updateUser.fulfilled.match(resultAction)) {
      toast.success("User updated successfully!");
      setOpenDialog(false);
      dispatch(fetchCurrentUser());
    } else {
      toast.error(resultAction.payload || "Failed to update user");
    }
  };

  if (loading) {
    return <Box sx={{ py: 4, textAlign: 'center' }}>Loading profile...</Box>;
  }

  if (error) {
    return <Box sx={{ py: 4, textAlign: 'center', color: 'error.main' }}>Error loading profile: {error}</Box>;
  }

  if (!user) {
    return <Box sx={{ py: 4, textAlign: 'center' }}>No user data available.</Box>;
  }

  const avatarUrl = user.profilePic ? `${API_URL}/${user.profilePic}` : `https://randomuser.me/api/portraits/lego/${user.id % 10}.jpg`;

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select an image file");
      return;
    }

    const resultAction = await dispatch(uploadProfilePic({ userId: user.id, file: selectedFile }));

    if (uploadProfilePic.fulfilled.match(resultAction)) {
      toast.success("Profile picture updated!");
      dispatch(fetchCurrentUser());
      setSelectedFile(null);
      setEditPicMode(false);
    } else {
      toast.error(resultAction.payload || "Upload failed");
    }
  };

  return (
    <Box sx={{ py: { xs: 1, md: 2 } }}>
      <Card sx={{ borderRadius: 4, overflow: 'hidden', background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(238,242,255,0.95) 100%)', border: '1px solid rgba(148, 163, 184, 0.2)' }}>
        <Box sx={{ background: 'linear-gradient(135deg, #4f46e5 0%, #0f766e 100%)', p: { xs: 3, md: 4 }, color: 'white' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems={{ xs: 'flex-start', md: 'center' }} justifyContent="space-between">
            <Box>
              <Chip label="Profile overview" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>Welcome to your profile</Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 1 }}>Keep your account details polished and your avatar up to date.</Typography>
            </Box>
            <Box sx={{ position: 'relative' }}>
              <Avatar src={avatarUrl} alt="Profile Avatar" sx={{ width: 110, height: 110, border: '4px solid rgba(255,255,255,0.35)' }} />
              <IconButton onClick={() => setEditPicMode(!editPicMode)} sx={{ position: 'absolute', right: -4, bottom: -4, bgcolor: 'white', color: 'primary.main', boxShadow: 2 }}>
                <EditIcon />
              </IconButton>
            </Box>
          </Stack>
        </Box>

        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          {editPicMode && (
            <Paper variant="outlined" sx={{ p: 2, mb: 3, borderRadius: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>Update profile photo</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ xs: 'stretch', sm: 'center' }}>
                <Button variant="outlined" component="label" startIcon={<CloudUploadRoundedIcon />}>
                  Choose image
                  <input hidden accept="image/*" type="file" onChange={handleFileChange} />
                </Button>
                <Button variant="contained" onClick={handleUpload} disabled={loading}>Upload</Button>
                <Button variant="text" color="inherit" onClick={() => { setEditPicMode(false); setSelectedFile(null); }}>Cancel</Button>
              </Stack>
            </Paper>
          )}

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="overline" color="text.secondary">Account ID</Typography>
                  <Typography variant="h6">#{user.id}</Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="overline" color="text.secondary">Name</Typography>
                  <Typography variant="body1" fontWeight={600}>{user.username}</Typography>
                </Box>
                <Box>
                  <Typography variant="overline" color="text.secondary">Email</Typography>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <EmailRoundedIcon color="action" />
                    <Typography variant="body1">{user.email}</Typography>
                  </Stack>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Stack spacing={1.5}>
                <Box>
                  <Typography variant="overline" color="text.secondary">Phone</Typography>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <PhoneAndroidRoundedIcon color="action" />
                    <Typography variant="body1">{user.phoneNo?.slice(-10)}</Typography>
                  </Stack>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="overline" color="text.secondary">Registered</Typography>
                  <Typography variant="body1">{new Date(user.createdAt).toLocaleDateString()}</Typography>
                </Box>
                <Box>
                  <Typography variant="overline" color="text.secondary">Last updated</Typography>
                  <Typography variant="body1">{new Date(user.updatedAt).toLocaleDateString()}</Typography>
                </Box>
              </Stack>
            </Grid>
          </Grid>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
            <Button variant="contained" onClick={() => handleEdit(user)}>Edit profile</Button>
            <Button variant="outlined">Member since {new Date(user.createdAt).getFullYear()}</Button>
          </Stack>
        </CardContent>
      </Card>

      <UserDialog
        open={openDialog}
        formData={formData}
        onChange={handleChange}
        onClose={() => setOpenDialog(false)}
        onUpdate={handleUpdate}
        setFormData={setFormData}
      />
    </Box>
  );
}