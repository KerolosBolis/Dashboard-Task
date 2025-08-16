import React from 'react';
import { Container, Typography, Button } from '@mui/material';
import { useAppDispatch } from '../hooks/useRedux';
import { login } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleQuickLogin = () => {
    // Provide default credentials for quick login
    dispatch(login({ email: 'quickuser@example.com', password: 'quickpassword' }));
    navigate('/dashboard');
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Welcome to the Dashboard
      </Typography>
      <Button variant="contained" color="primary" onClick={handleQuickLogin}>
        Quick Login
      </Button>
    </Container>
  );
};

export default Home;
