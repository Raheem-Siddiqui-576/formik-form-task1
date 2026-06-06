// src/components/Login.jsx
import { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { Container, Paper, TextField, Button, Typography, Box, Avatar, IconButton, InputAdornment, CircularProgress, Alert } from '@mui/material';
import { LockOutlined, Visibility, VisibilityOff, Email } from '@mui/icons-material';

const loginValidation = Yup.object({
  email: Yup.string().email('Invalid email').required('Email required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password required'),
});

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    setLoading(true);
    setLoginError('');
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Find user with matching email and password
    const user = users.find(
      (u) => u.email === values.email && u.password === values.password
    );
    
    setTimeout(() => {
      if (user) {
        // Store current logged in user
        localStorage.setItem('currentUser', JSON.stringify(user));
        console.log('Login successful:', user);
        window.location.href = '/dashboard';
      } else {
        // Check if email exists
        const emailExists = users.some((u) => u.email === values.email);
        if (emailExists) {
          setLoginError('❌ Wrong password! Please try again.');
        } else {
          setLoginError('❌ Email not found! Please sign up first.');
        }
      }
      setLoading(false);
      setSubmitting(false);
    }, 1000);
  };

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center' }}>
      <Container maxWidth="sm">
        <Paper elevation={24} sx={{ p: 5, borderRadius: 6, background: 'rgba(255,255,255,0.95)' }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Avatar sx={{ m: 'auto', width: 70, height: 70, background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
              <LockOutlined sx={{ fontSize: 40 }} />
            </Avatar>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 2, color: '#1a1a2e' }}>Welcome Back</Typography>
            <Typography variant="body2" color="text.secondary">Sign in to continue</Typography>
          </Box>

          {loginError && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {loginError}
            </Alert>
          )}

          <Formik initialValues={{ email: '', password: '' }} validationSchema={loginValidation} onSubmit={handleSubmit}>
            {({ errors, touched, isSubmitting }) => (
              <Form>
                <Field
                  as={TextField}
                  fullWidth
                  name="email"
                  label="Email Address"
                  margin="normal"
                  error={touched.email && !!errors.email}
                  helperText={touched.email && errors.email}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <Field
                  as={TextField}
                  fullWidth
                  name="password"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  margin="normal"
                  error={touched.password && !!errors.password}
                  helperText={touched.password && errors.password}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlined color="primary" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isSubmitting || loading}
                  sx={{
                    mt: 3,
                    py: 1.5,
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    borderRadius: 3,
                  }}
                >
                  {loading ? <CircularProgress size={24} /> : 'Sign In'}
                </Button>

                <Box sx={{ textAlign: 'center', mt: 3 }}>
                  <Typography variant="body2">
                    Don't have an account?{' '}
                    <a href="/signup" style={{ color: '#667eea', fontWeight: 'bold', textDecoration: 'none' }}>
                      Sign up
                    </a>
                  </Typography>
                </Box>
              </Form>
            )}
          </Formik>
        </Paper>
      </Container>
    </Box>
  );
}

export default Login;