import React from 'react';
import { Box, TextField, Button, Typography, Link, CircularProgress, Paper, Stack, Avatar, Divider, InputAdornment } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { basicSchema } from '../schemas/validation';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../../redux/auth/auth.thunk';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import PersonAddAltRoundedIcon from '@mui/icons-material/PersonAddAltRounded';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PhoneAndroidOutlinedIcon from '@mui/icons-material/PhoneAndroidOutlined';
import '../../../App.css';

import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

export default function Register() {
  const { register, handleSubmit, setValue, watch, formState: { errors }, reset } = useForm({
    resolver: yupResolver(basicSchema),
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { loading } = useSelector((state) => state.auth);

  const onSubmit = async (values) => {
    const { username, email, password, phone } = values;
    const result = await dispatch(registerUser({ username, email, password, phoneNo: phone }));
    if (registerUser.fulfilled.match(result)) {
      toast.success(result.payload || t("Registration successful"));
      reset();
      navigate('/login');
    } else {
      toast.error(result.payload || t("Registration failed"));
      reset();
    }
  };

  const phoneValue = watch('phone');

  return (
    <Box sx={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', py: 4 }}>
      <Paper component="section" elevation={0} sx={{ width: { xs: '100%', md: 560 }, p: { xs: 3, md: 4 }, borderRadius: 4, border: '1px solid rgba(148, 163, 184, 0.2)' }}>
        <Stack spacing={2} alignItems="center" sx={{ mb: 3 }}>
          <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}><PersonAddAltRoundedIcon /></Avatar>
          <Box textAlign="center">
            <Typography variant="h5" fontWeight={700}>{t('Registration Form')}</Typography>
            <Typography variant="body2" color="text.secondary">Create your account in minutes</Typography>
          </Box>
        </Stack>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            label={t("Username")}
            margin="normal"
            {...register('username')}
            error={!!errors.username}
            helperText={errors.username?.message}
            InputProps={{ startAdornment: <InputAdornment position="start"><PersonAddAltRoundedIcon color="action" /></InputAdornment> }}
          />
          <TextField
            fullWidth
            label={t("Email")}
            margin="normal"
            type="email"
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
            InputProps={{ startAdornment: <InputAdornment position="start"><EmailOutlinedIcon color="action" /></InputAdornment> }}
          />
          <Box sx={{ position: 'relative', mt: 1.5 }}>
            <PhoneInput
              country={''}
              placeholder={t('Enter your mobile number')}
              value={phoneValue}
              onChange={(value) => setValue('phone', value)}
              inputStyle={{
                width: '100%',
                height: '56px',
                paddingLeft: '52px',
                fontSize: '16px',
                borderRadius: '14px',
                border: '1px solid rgba(148, 163, 184, 0.35)',
              }}
              inputProps={{ name: 'phoneNo', required: true }}
            />
            <PhoneAndroidOutlinedIcon sx={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'text.secondary', pointerEvents: 'none' }} />
            {errors.phone && (
              <Typography color="error" variant="body2" sx={{ mt: 0.75 }}>
                {errors.phone.message}
              </Typography>
            )}
          </Box>

          <TextField
            fullWidth
            label={t("Password")}
            margin="normal"
            type="password"
            {...register('password')}
            error={!!errors.password}
            helperText={errors.password?.message}
            InputProps={{ startAdornment: <InputAdornment position="start"><LockOutlinedIcon color="action" /></InputAdornment> }}
          />
          <TextField
            fullWidth
            label={t("ConfirmPassword")}
            margin="normal"
            type="password"
            {...register('confirmPassword')}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
            InputProps={{ startAdornment: <InputAdornment position="start"><LockOutlinedIcon color="action" /></InputAdornment> }}
          />

          <Button
            variant="contained"
            fullWidth
            type="submit"
            sx={{ mt: 2, py: 1.2 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : t('Register')}
          </Button>
          <Divider sx={{ my: 2 }} />
          <Typography textAlign="center" color="text.secondary">
            {t('Already have an account?')}
            <Link component={RouterLink} to="/login" sx={{ ml: 1, fontWeight: 600 }}>
              {t('Login')}
            </Link>
          </Typography>
        </form>
      </Paper>
    </Box>
  );
}
