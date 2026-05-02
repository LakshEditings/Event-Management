import { Button, Container } from '@mui/material';
import { Link } from 'react-router-dom';

const OrganizerDashboard = () => (
  <Container>
    <h2>Organizer Dashboard</h2>
    <Button variant="contained" component={Link} to="/organizer/create-event">
      Create New Event
    </Button>
  </Container>
);

export default OrganizerDashboard;