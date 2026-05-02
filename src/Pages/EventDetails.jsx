import { Container, Typography, Button } from '@mui/material';
import { useParams, Link } from 'react-router-dom';

const EventDetails = () => {
  const { eventId } = useParams();

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Event Details
      </Typography>
      <Typography variant="h6">Event ID: {eventId}</Typography>
      
      <Button 
        variant="contained" 
        component={Link} 
        to={`/event/${eventId}/games`}
        sx={{ mt: 3 }}
      >
        View Games
      </Button>
    </Container>
  );
};

export default EventDetails;