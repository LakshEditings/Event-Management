import { Container, Typography, Card, CardContent, Button } from '@mui/material';
import { useParams, Link } from 'react-router-dom';

const Games = () => {
  const { eventId } = useParams();

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Games in Event {eventId}
      </Typography>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6">Kabaddi Match</Typography>
          <Typography>Required Players: 7 + 2 Subs</Typography>
          <Button 
            variant="contained" 
            component={Link} 
            to={`/game/123/teams`}
            sx={{ mt: 1 }}
          >
            View Teams
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Games;