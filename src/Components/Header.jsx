import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SignoutButton from './SignoutButton';

const Header = () => {
  const { user, userType } = useAuth();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'white' }}>
          EventConnect
        </Typography>

        <Button color="inherit" component={Link} to="/events">Events</Button>

        {user && (
          <>
            {userType === 'organizer' && (
              <Button color="inherit" component={Link} to="/organizer/dashboard">
                Organizer Dashboard
              </Button>
            )}
            {userType === 'superadmin' && (
              <Button color="inherit" component={Link} to="/superadmin/dashboard">
                Super Admin
              </Button>
            )}
            <SignoutButton />
          </>
        )}

        {!user && (
          <>
            <Button color="inherit" component={Link} to="/login">Login</Button>
            <Button color="inherit" component={Link} to="/register">Register</Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;