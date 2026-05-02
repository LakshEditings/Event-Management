import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { Container, TextField, Button } from '@mui/material';

const CreateEvent = () => {
  const [eventData, setEventData] = useState({
    name: '', date: '', city: '', location: ''
  });

  const handleCreate = async () => {
    await addDoc(collection(db, "events"), eventData);
    alert("Event Created Successfully!");
  };

  return (
    <Container>
      <h2>Create Event</h2>
      <TextField fullWidth label="Event Name" margin="normal" onChange={(e) => setEventData({ ...eventData, name: e.target.value })} />
      <TextField fullWidth label="Date" type="date" margin="normal" onChange={(e) => setEventData({ ...eventData, date: e.target.value })} />
      <TextField fullWidth label="City" margin="normal" onChange={(e) => setEventData({ ...eventData, city: e.target.value })} />
      <TextField fullWidth label="Location" margin="normal" onChange={(e) => setEventData({ ...eventData, location: e.target.value })} />
      <Button variant="contained" onClick={handleCreate}>Create Event</Button>
    </Container>
  );
};

export default CreateEvent;