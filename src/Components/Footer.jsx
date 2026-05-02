import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box sx={{ bgcolor: '#f5f5f5', p: 3, textAlign: 'center', mt: 4 }}>
      <Typography variant="body2">
        © 2026 EventConnect | Connecting Players & Organizers
      </Typography>
    </Box>
  );
};

export default Footer;