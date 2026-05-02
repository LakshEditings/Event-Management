import { Typography, Container, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { seedSampleData } from '../utils/seedData';

const Home = () => {
  const { user } = useAuth();

  return (

    <Container>
        <Button variant="contained" color="secondary" onClick={seedSampleData}>
  🌱 Seed Sample Data (One Time)
        </Button>
      <Typography variant="h3" align="center" gutterBottom>
        Welcome to EventConnect
      </Typography>
      <Typography variant="h5" align="center" paragraph>
        Find sports events in your city and join teams instantly!
      </Typography>

      {!user && (
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Button variant="contained" size="large" component={Link} to="/register">
            Get Started
          </Button>
        </div>
      )}
    </Container>
  );
};

export default Home;