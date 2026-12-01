import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import MainLayout from './layouts/MainLayout';
import Home from './pages/user/Home';
import Login from './pages/user/Login';
import Register from './pages/user/Register';
import Profile from './pages/user/Profile';
import About from './pages/user/About';
import Turfs from './pages/user/Turfs';
import TurfDetails from './pages/user/TurfDetails';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminTurfs from './pages/admin/AdminTurfs';
import AdminBookings from './pages/admin/AdminBookings';
import OwnerLayout from './layouts/OwnerLayout';
import OwnerDashboard from './pages/admin/OwnerDashboard';
import OwnerTurfs from './pages/admin/OwnerTurfs';
import CreateTurf from './pages/admin/CreateTurf';
import OwnerBookings from './pages/admin/OwnerBookings';
import Settings from './pages/admin/Settings';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="turfs" element={<Turfs />} />
          <Route path="turfs/:id" element={<TurfDetails />} />
          <Route path="profile" element={<Profile />} />
          <Route path="about" element={<About />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="turfs" element={<AdminTurfs />} />
          <Route path="turfs/create" element={<CreateTurf />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="/owner" element={<OwnerLayout />}>
          <Route path="dashboard" element={<OwnerDashboard />} />
          <Route path="turfs" element={<OwnerTurfs />} />
          <Route path="turfs/create" element={<CreateTurf />} />
          <Route path="bookings" element={<OwnerBookings />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </MotionConfig>
  );
}

export default App;
