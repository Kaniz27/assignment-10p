import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loading from './components/Loading';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const AllPlants = lazy(() => import('./pages/AllPlants'));
const AddPlant = lazy(() => import('./pages/AddPlant'));
const MyPlants = lazy(() => import('./pages/MyPlants'));
const ViewDetails = lazy(() => import('./pages/ViewDetails'));
const UpdatePlant = lazy(() => import('./pages/UpdatePlant'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Private Route Component
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loading />;
  
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <Suspense fallback={<Loading />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/all-plants" element={<AllPlants />} />
                  <Route path="/plant/:id" element={
                    <PrivateRoute>
                      <ViewDetails />
                    </PrivateRoute>
                  } />
                  <Route path="/add-plant" element={
                    <PrivateRoute>
                      <AddPlant />
                    </PrivateRoute>
                  } />
                  <Route path="/my-plants" element={
                    <PrivateRoute>
                      <MyPlants />
                    </PrivateRoute>
                  } />
                  <Route path="/update-plant/:id" element={
                    <PrivateRoute>
                      <UpdatePlant />
                    </PrivateRoute>
                  } />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
          <Toaster position="bottom-right" />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
