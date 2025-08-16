// pages/Dashboard.tsx
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchQuizzes } from '../features/quizzes/quizzesSlice';
import { fetchAnnouncements } from '../features/announcments/announcmentsSlice';
import { Container, Grid, Card, CardContent, Typography, CircularProgress, Box } from '@mui/material';

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { quizzes, loading: quizLoading } = useAppSelector((state) => state.quizzes);
  const { announcements, loading: annLoading } = useAppSelector((state) => state.announcements);

  useEffect(() => {
    dispatch(fetchQuizzes());
    dispatch(fetchAnnouncements());
  }, [dispatch]);

  if (quizLoading || annLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
        Quizzes
      </Typography>
      <Grid container spacing={2}>
        {quizzes.map((q) => (
          <Grid item xs={12} md={6} key={q._id}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6">{q.title}</Typography>
                <Typography>{q.description}</Typography>
                <Typography variant="caption">{new Date(q.date).toLocaleDateString()}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Announcements
      </Typography>
      <Grid container spacing={2}>
        {announcements.map((a) => (
          <Grid item xs={12} md={6} key={a._id}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6">{a.title}</Typography>
                <Typography>{a.message}</Typography>
                <Typography variant="caption">{new Date(a.date).toLocaleDateString()}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Dashboard;
