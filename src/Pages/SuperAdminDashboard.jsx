import { Container, Typography } from '@mui/material';

const SuperAdminDashboard = () => {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Super Admin Dashboard
      </Typography>
      <Typography variant="body1">
        Manage all users, events, and reports here.
      </Typography>
    </Container>
  );
};

export default SuperAdminDashboard;