import { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/firebase';
import { Container, Typography, Card, CardContent, Button, TextField } from '@mui/material';
import { Link } from 'react-router-dom';

const Events = () => {
  const [city, setCity] = useState('Chennai');
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      const q = query(collection(db, "events"), where("city", "==", city));
      const snapshot = await getDocs(q);
      setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchEvents();
  }, [city]);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Events in {city}</Typography>
      
      <TextField
        label="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        sx={{ mb: 3 }}
      />

      {events.map(event => (
        <Card key={event.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h5">{event.name}</Typography>
            <Typography>Date: {event.date}</Typography>
            <Typography>Location: {event.location}</Typography>
            <Button variant="contained" component={Link} to={`/event/${event.id}`}>
              View Games
            </Button>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
};

export default Events;