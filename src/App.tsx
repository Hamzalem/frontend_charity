// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages publiques
import { Home } from './pages/Public/Home';
import { Login } from './pages/Public/Login';
import { Register } from './pages/Public/Register';
import { About } from './pages/Public/About';
import { Contact } from './pages/Public/Contact';
import { Events } from './pages/Public/Events';
import { Associations } from './pages/Public/Associations';
import Help from './pages/Public/Help';
import ForgotPassword from './pages/Public/ForgotPassword';

// Pages admin
import AdminLogin from './pages/Admin/AdminLogin';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminUsers from './pages/Admin/Users';
import AdminProfile from './pages/Admin/Profile';
import AdminReports from './pages/Admin/Reports';
import AdminSecurity from './pages/Admin/Security';
import AdminTransactions from './pages/Admin/Transactions';

// Pages donateur
import DonateurDashboard from './pages/Donateur/Dashboard';
import DonateurProfil from './pages/Donateur/Profil';
import DonateurImpact from './pages/Donateur/Impact';
import NouveauDon from './pages/Donateur/Dons/NouveauDon';
import HistoriqueDons from './pages/Donateur/Dons/HistoriqueDons';
import BrowseCauses from './pages/Donateur/BrowseCauses';

// Pages association
import AssociationDashboard from './pages/Association/Dashboard';
import AssociationDonations from './pages/Association/Donations';
import AssociationProjects from './pages/Association/Projects';
import AssociationReports from './pages/Association/Reports';

// Composant ProtectedRoute simple (temporaire)
interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  // TODO: Implémentez votre logique d'authentification ici
  // Pour l'instant, on retourne directement les enfants
  return <>{children}</>;
};

// Composant ComingSoon simple
const ComingSoon: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Coming Soon</h1>
        <p className="text-gray-600 text-lg">Cette page est en cours de développement.</p>
        <a 
          href="/" 
          className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
};

// Composant NotFound simple
const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page non trouvée</h2>
        <p className="text-gray-600 text-lg mb-8">La page que vous cherchez n'existe pas.</p>
        <a 
          href="/" 
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Routes publiques */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/events" element={<Events />} />
          <Route path="/associations" element={<Associations />} />
          <Route path="/help" element={<Help />} />
          <Route path="/reset-password" element={<ForgotPassword />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Routes utilitaires */}
          <Route path="/verify-email" element={<ComingSoon />} />
          <Route path="/privacy" element={<ComingSoon />} />
          <Route path="/terms" element={<ComingSoon />} />

          {/* Routes Admin */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminUsers />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/profile" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminProfile />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/reports" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminReports />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/security" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminSecurity />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/transactions" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminTransactions />
              </ProtectedRoute>
            } 
          />

          {/* Routes Donateur */}
          <Route 
            path="/donateur/dashboard" 
            element={
              <ProtectedRoute requiredRole="donateur">
                <DonateurDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/donateur/dons/nouveau" 
            element={
              <ProtectedRoute requiredRole="donateur">
                <NouveauDon />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/donateur/dons/historique" 
            element={
              <ProtectedRoute requiredRole="donateur">
                <HistoriqueDons />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/donateur/profil" 
            element={
              <ProtectedRoute requiredRole="donateur">
                <DonateurProfil />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/donateur/impact" 
            element={
              <ProtectedRoute requiredRole="donateur">
                <DonateurImpact />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/donateur/browse-causes" 
            element={
              <ProtectedRoute requiredRole="donateur">
                <BrowseCauses />
              </ProtectedRoute>
            } 
          />

          {/* Routes Association */}
          <Route 
            path="/association/dashboard" 
            element={
              <ProtectedRoute requiredRole="association">
                <AssociationDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/association/projects" 
            element={
              <ProtectedRoute requiredRole="association">
                <AssociationProjects />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/association/donations" 
            element={
              <ProtectedRoute requiredRole="association">
                <AssociationDonations />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/association/reports" 
            element={
              <ProtectedRoute requiredRole="association">
                <AssociationReports />
              </ProtectedRoute>
            } 
          />

          {/* Route 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;