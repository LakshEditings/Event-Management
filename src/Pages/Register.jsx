import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebase';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Container, Typography, Alert, MenuItem, Select, FormControl, InputLabel } from '@mui/material';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', userType: 'user' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await setDoc(doc(db, "users", userCredential.user.uid), {
        name: form.name,
        email: form.email,
        userType: form.userType,
        createdAt: new Date()
      });
      navigate('/events');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" gutterBottom>Register</Typography>
      {error && <Alert severity="error">{error}</Alert>}

      <form onSubmit={handleRegister}>
        <TextField fullWidth margin="normal" label="Full Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} required />

        <TextField fullWidth margin="normal" label="Email" type="email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} required />

        <TextField fullWidth margin="normal" label="Password" type="password" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} required />

        <FormControl fullWidth margin="normal">
          <InputLabel>User Type</InputLabel>
          <Select
            value={form.userType}
            onChange={(e) => setForm({ ...form, userType: e.target.value })}
          >
            <MenuItem value="user">Participant</MenuItem>
            <MenuItem value="organizer">Event Organizer</MenuItem>
            <MenuItem value="superadmin">Super Admin</MenuItem>
          </Select>
        </FormControl>

        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Register
        </Button>
      </form>
    </Container>
  );
};

export default Register;