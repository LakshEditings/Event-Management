import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Correct Capitalized Imports
import Header from './Components/Header';
import Footer from './Components/Footer';

import Home from './Pages/Home';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Events from './Pages/Events';
import EventDetails from './Pages/EventDetails';
import Games from './Pages/Games';
import Teams from './Pages/Teams';
import JoinTeam from './Pages/JoinTeam';
import OrganizerDashboard from './Pages/OrganizerDashboard';
import CreateEvent from './Pages/CreateEvent';
import SuperAdminDashboard from './Pages/SuperAdminDashboard';

function App() {
  return (
    <Router>
      <Header />
      <div style={{ minHeight: '80vh', padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* User Routes */}
          <Route path="/events" element={<Events />} />
          <Route path="/event/:eventId" element={<EventDetails />} />
          <Route path="/event/:eventId/games" element={<Games />} />
          <Route path="/game/:gameId/teams" element={<Teams />} />
          <Route path="/team/:teamId/join" element={<JoinTeam />} />

          {/* Organizer Routes */}
          <Route path="/organizer/dashboard" element={<OrganizerDashboard />} />
          <Route path="/organizer/create-event" element={<CreateEvent />} />

          {/* Super Admin Route */}
          <Route path="/superadmin/dashboard" element={<SuperAdminDashboard />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;