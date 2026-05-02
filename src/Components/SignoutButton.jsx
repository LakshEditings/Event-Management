import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const SignoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Just refresh to simulate logout in bypass mode
    window.location.reload();
  };

  return <Button color="inherit" onClick={handleLogout}>Sign Out</Button>;
};

export default SignoutButton;