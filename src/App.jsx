import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import Layout from './Pages/Layout';
import AdminLayout from './components/Admin/AdminLayout.jsx';
import Profile from "./Pages/Profile";


// Composants Publics
import Hero from './components/Accueil/Hero';
import About from './components/Accueil/About';
import Experience from './components/Accueil/Experience';
import ContactForm from './components/Formulaire/FormulaireG6';
import Projects from "./components/Accueil/Projects";

// Formulaires
import Signup from './components/Formulaire/Signup.jsx';
import Login from './components/Formulaire/Login.jsx';

// Composants Admin
import AdminDashboard from './components/Admin/Dashboard';
import AdminUsers from './components/Admin/Users';
import AdminAnalytics from './components/Admin/Statistics';
import AdminSettings from './components/Admin/Settings';

// Protection
import ProtectedRoute from './components/Admin/ProtectedRoute';

// Page Not Found
function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">Page non trouvée</p>
        <a href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
}

function App() {

  const user = {
    isAuthenticated: true,
    role: 'admin'
  };

  return (
    <Routes>

      {/* ROUTES PUBLIQUES */}
      <Route path="/" element={<Layout />}>

        {/* ➤ La page d'accueil devient Login */}
        <Route index element={<Login />} />

        {/* Les autres pages */}
        <Route path="hero" element={<Hero />} />
        <Route path="about" element={<About />} />
        <Route path="experience" element={<Experience />} />
        <Route path="contact" element={<ContactForm />} />
        <Route path="projects" element={<Projects />} />
        <Route path="/profil" element={<Profile />} />


        {/* Formulaires */}
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
      </Route>

      {/* ROUTES ADMIN PROTÉGÉES */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute
            isAllowed={user.isAuthenticated && user.role === 'admin'}
            redirectPath="/login"
          >
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* PAGE 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
