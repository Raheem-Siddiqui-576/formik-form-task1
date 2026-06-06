// src/components/Signup.jsx
import { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import {
  Container,
  Paper,
  Stepper,
  Step,
  StepLabel,
  TextField,
  Button,
  Typography,
  Box,
  Avatar,
  IconButton,
  InputAdornment,
  Fade,
  CircularProgress,
  Grid,
  Alert,
} from '@mui/material';
import {
  LockOutlined,
  Visibility,
  VisibilityOff,
  PersonAdd,
  CheckCircle,
  Email,
  Phone,
  Person,
  AlternateEmail,
  Home,
  LocationCity,
} from '@mui/icons-material';

// Validation Schemas
const step1Validation = Yup.object({
  fullName: Yup.string().min(3, 'Full name must be at least 3 characters').max(50, 'Too long').required('Full name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  phone: Yup.string().matches(/^[0-9]{10}$/, 'Phone number must be 10 digits').required('Phone number is required'),
});

const step2Validation = Yup.object({
  username: Yup.string().min(4, 'Username must be at least 4 characters').matches(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, underscore').required('Username is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: Yup.string().oneOf([Yup.ref('password'), null], 'Passwords must match').required('Confirm password'),
});

const step3Validation = Yup.object({
  address: Yup.string().min(5, 'Address too short').required('Address is required'),
  city: Yup.string().min(2, 'City name too short').required('City is required'),
});

const steps = ['Personal Info', 'Security', 'Address'];

function Signup() {
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [signupError, setSignupError] = useState('');

  const initialValues = {
    fullName: '',
    email: '',
    phone: '',
    username: '',
    password: '',
    confirmPassword: '',
    address: '',
    city: '',
  };

  const getValidationSchema = () => {
    switch (activeStep) {
      case 0: return step1Validation;
      case 1: return step2Validation;
      case 2: return step3Validation;
      default: return step1Validation;
    }
  };

  const handleNext = async (validateForm, setTouched) => {
    const errors = await validateForm();
    if (Object.keys(errors).length === 0) {
      setActiveStep((prev) => prev + 1);
    } else {
      const touchedFields = {};
      Object.keys(initialValues).forEach(field => { touchedFields[field] = true; });
      setTouched(touchedFields);
    }
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleSubmit = (values, { setSubmitting }) => {
    setSignupError('');
    
    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const userExists = existingUsers.some(user => user.email === values.email);
    
    if (userExists) {
      setSignupError('User with this email already exists! Please login.');
      setSubmitting(false);
      return;
    }
    
    // Create new user object
    const newUser = {
      id: Date.now(),
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      username: values.username,
      password: values.password,
      address: values.address,
      city: values.city,
      createdAt: new Date().toISOString(),
    };
    
    // Save to localStorage
    existingUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(existingUsers));
    
    console.log('User registered:', newUser);
    setSubmitting(false);
    setSubmitSuccess(true);
  };

  const renderStepContent = (step, values, errors, touched, handleChange, handleBlur) => {
    switch (step) {
      case 0:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e', mb: 3 }}>
                📝 Tell us about yourself
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="fullName"
                    label="Full Name"
                    variant="outlined"
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.fullName && !!errors.fullName}
                    helperText={touched.fullName && errors.fullName}
                    InputProps={{ startAdornment: <InputAdornment position="start"><Person color="primary" /></InputAdornment> }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="email"
                    label="Email Address"
                    variant="outlined"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.email && !!errors.email}
                    helperText={touched.email && errors.email}
                    InputProps={{ startAdornment: <InputAdornment position="start"><Email color="primary" /></InputAdornment> }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="phone"
                    label="Phone Number"
                    variant="outlined"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.phone && !!errors.phone}
                    helperText={touched.phone && errors.phone}
                    InputProps={{ startAdornment: <InputAdornment position="start"><Phone color="primary" /></InputAdornment> }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Fade>
        );
        
      case 1:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e', mb: 3 }}>
                🔐 Create your credentials
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="username"
                    label="Username"
                    variant="outlined"
                    value={values.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.username && !!errors.username}
                    helperText={touched.username && errors.username}
                    InputProps={{ startAdornment: <InputAdornment position="start"><AlternateEmail color="primary" /></InputAdornment> }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="password"
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    variant="outlined"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.password && !!errors.password}
                    helperText={touched.password && errors.password}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><LockOutlined color="primary" /></InputAdornment>,
                      endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowPassword(!showPassword)}>{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment>
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="confirmPassword"
                    label="Confirm Password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    variant="outlined"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.confirmPassword && !!errors.confirmPassword}
                    helperText={touched.confirmPassword && errors.confirmPassword}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><CheckCircle color="primary" /></InputAdornment>,
                      endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>{showConfirmPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment>
                    }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Fade>
        );
        
      case 2:
        return (
          <Fade in={true} timeout={500}>
            <Box>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e', mb: 3 }}>
                📍 Where do you live?
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="address"
                    label="Street Address"
                    variant="outlined"
                    multiline
                    rows={2}
                    value={values.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.address && !!errors.address}
                    helperText={touched.address && errors.address}
                    InputProps={{ startAdornment: <InputAdornment position="start"><Home color="primary" /></InputAdornment> }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="city"
                    label="City"
                    variant="outlined"
                    value={values.city}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.city && !!errors.city}
                    helperText={touched.city && errors.city}
                    InputProps={{ startAdornment: <InputAdornment position="start"><LocationCity color="primary" /></InputAdornment> }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Fade>
        );
        
      default: return null;
    }
  };

  if (submitSuccess) {
    return (
      <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
        <Paper elevation={24} sx={{ p: 5, textAlign: 'center', borderRadius: 6, background: 'rgba(255,255,255,0.95)' }}>
          <Avatar sx={{ m: 'auto', bgcolor: '#4caf50', width: 80, height: 80, mb: 3 }}>
            <CheckCircle sx={{ fontSize: 50 }} />
          </Avatar>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1a1a2e' }}>🎉 Registration Successful!</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>Your account has been created. Please login to continue.</Typography>
          <Button fullWidth variant="contained" size="large" href="/login" sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: 3, py: 1.5 }}>Go to Login</Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', py: 4 }}>
      <Container maxWidth="md">
        <Paper elevation={24} sx={{ p: { xs: 3, sm: 5 }, borderRadius: 6, background: 'rgba(255,255,255,0.95)' }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Avatar sx={{ m: 'auto', width: 70, height: 70, background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
              <PersonAdd sx={{ fontSize: 40 }} />
            </Avatar>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 2, color: '#1a1a2e' }}>Create Account</Typography>
            <Typography variant="body2" color="text.secondary">Join our community today</Typography>
          </Box>

          {signupError && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {signupError}
            </Alert>
          )}

          <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 5 }}>
            {steps.map((label) => (<Step key={label}><StepLabel>{label}</StepLabel></Step>))}
          </Stepper>

          <Formik initialValues={initialValues} validationSchema={getValidationSchema} onSubmit={handleSubmit}>
            {({ values, errors, touched, handleChange, handleBlur, validateForm, setTouched, isSubmitting }) => (
              <Form>
                {renderStepContent(activeStep, values, errors, touched, handleChange, handleBlur)}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 5 }}>
                  <Button variant="outlined" onClick={handleBack} disabled={activeStep === 0} sx={{ borderRadius: 3, px: 4, py: 1 }}>Back</Button>
                  {activeStep === steps.length - 1 ? (
                    <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: 3, px: 5, py: 1 }}>
                      {isSubmitting ? <CircularProgress size={24} /> : 'Sign Up'}
                    </Button>
                  ) : (
                    <Button variant="contained" onClick={() => handleNext(validateForm, setTouched)} sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: 3, px: 5, py: 1 }}>Next</Button>
                  )}
                </Box>
              </Form>
            )}
          </Formik>

          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Typography variant="body2">Already have an account? <a href="/login" style={{ color: '#667eea', fontWeight: 'bold', textDecoration: 'none' }}>Sign in</a></Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default Signup;