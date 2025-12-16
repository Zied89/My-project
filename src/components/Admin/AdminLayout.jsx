// Pages/AdminLayout.jsx
import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { FaHome, FaUsers, FaCog, FaChartBar, FaSignOutAlt } from 'react-icons/fa';

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar Admin */}
      <aside className="w-64 bg-gray-900 text-white">
        <div className="p-6">
          <h2 className="text-2xl font-bold">Admin Panel</h2>
        </div>
        
        <nav className="mt-6">
          <Link
            to="/admin"
            className="flex items-center gap-3 px-6 py-3 hover:bg-gray-800 transition"
          >
            <FaHome />
            Dashboard
          </Link>
          <Link
            to="/admin/users"
            className="flex items-center gap-3 px-6 py-3 hover:bg-gray-800 transition"
          >
            <FaUsers />
            Utilisateurs
          </Link>
          <Link
            to="/admin/analytics"
            className="flex items-center gap-3 px-6 py-3 hover:bg-gray-800 transition"
          >
            <FaChartBar />
            Statistiques
          </Link>
          <Link
            to="/admin/settings"
            className="flex items-center gap-3 px-6 py-3 hover:bg-gray-800 transition"
          >
            <FaCog />
            Paramètres
          </Link>
          <Link
            to="/"
            className="flex items-center gap-3 px-6 py-3 hover:bg-gray-800 transition mt-8"
          >
            <FaSignOutAlt />
            Retour au site
          </Link>
        </nav>
      </aside>
      
      {/* Contenu Admin */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
