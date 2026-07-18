import React from 'react';
import { useForm } from 'react-hook-form';
import { Box, TextField, Button, Typography, Paper, Stack, Divider, InputAdornment, Avatar } from '@mui/material';
import { useNavigate } from "react-router-dom";
import { Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../../redux/auth/auth.thunk";
import { useTranslation } from 'react-i18next';
import { CircularProgress } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';

export default function Login() {
  const { t } = useTranslation();
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.auth);

  const onSubmit = async (values) => {
    const resultAction = await dispatch(loginUser(values));

    if (loginUser.fulfilled.match(resultAction)) {
      toast.success("Login successful");
      reset();
      navigate("/profile");
    } else {
      toast.error(resultAction.payload || "Invalid Credentials");
      navigate("/register");
    }
  };

  return (
    <Box sx={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', py: 4 }}>
      <Paper component="form" onSubmit={handleSubmit(onSubmit)} elevation={0} sx={{ width: { xs: '100%', md: 480 }, p: { xs: 3, md: 4 }, borderRadius: 4, border: '1px solid rgba(148, 163, 184, 0.2)' }}>
        <Stack spacing={2} alignItems="center" sx={{ mb: 3 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}><LockOutlinedIcon /></Avatar>
          <Box textAlign="center">
            <Typography variant="h5" fontWeight={700}>{t('Login Form')}</Typography>
            <Typography variant="body2" color="text.secondary">Access your admin workspace</Typography>
          </Box>
        </Stack>
        <TextField
          fullWidth
          label={t("Email")}
          margin="normal"
          {...register('email')}
          InputProps={{ startAdornment: <InputAdornment position="start"><EmailOutlinedIcon color="action" /></InputAdornment> }}
        />
        <TextField
          fullWidth
          label={t("Password")}
          margin="normal"
          type="password"
          {...register('password')}
          InputProps={{ startAdornment: <InputAdornment position="start"><VisibilityOutlinedIcon color="action" /></InputAdornment> }}
        />
        <Button
          variant="contained"
          fullWidth
          type="submit"
          sx={{ mt: 2, py: 1.2 }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : t('Login')}
        </Button>
        <Divider sx={{ my: 2 }} />
        <Typography textAlign="center" color="text.secondary">
          {t("Don't you have an account?")}
          <Link component={RouterLink} to="/register" sx={{ ml: 1, fontWeight: 600 }}>
            {t('Register')}
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
