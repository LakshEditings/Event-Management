import { Container, Typography, Card, CardContent, Button } from '@mui/material';
import { useParams } from 'react-router-dom';

const Teams = () => {
  const { gameId } = useParams();

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Teams for Game {gameId}
      </Typography>

      {/* Example Team Card */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6">Team Warriors</Typography>
          <Typography>4/7 Players</Typography>
          <Button variant="contained" color="primary" sx={{ mt: 1 }}>
            Request to Join
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Teams;