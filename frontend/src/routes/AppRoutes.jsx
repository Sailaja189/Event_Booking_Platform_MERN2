import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';

const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const EventList = lazy(() => import('../pages/EventList'));
const EventDetails = lazy(() => import('../pages/EventDetails'));
const SeatSelection = lazy(() => import('../pages/SeatSelection'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const CreateEvent = lazy(() => import('../pages/CreateEvent'));
const EditEvent = lazy(() => import('../pages/EditEvent'));

const PrivateRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/dashboard" />;

  return children;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading">Loading...</div>;
  if (user) return <Navigate to="/dashboard" />;

  return children;
};

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={<div className="loading">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />
          <Route path="/events" element={
            <PrivateRoute>
              <EventList />
            </PrivateRoute>
          } />
          <Route path="/events/:id" element={
            <PrivateRoute>
              <EventDetails />
            </PrivateRoute>
          } />
          <Route path="/events/:id/seats" element={
            <PrivateRoute>
              <SeatSelection />
            </PrivateRoute>
          } />
          <Route path="/dashboard" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
          <Route path="/create-event" element={
            <PrivateRoute role="organizer">
              <CreateEvent />
            </PrivateRoute>
          } />
          <Route path="/edit-event/:id" element={
            <PrivateRoute role="organizer">
              <EditEvent />
            </PrivateRoute>
          } />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
