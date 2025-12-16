import React, { useState } from "react";
import { FaBell, FaBars, FaTimes, FaUser, FaCog, FaSignOutAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const user = {
    name: "Zied Ben Moussa",
    email: "contact@Steros.com",
    avatar: "./zied.jpg",
    notifications: 3
  };

  const navigation = [
    { name: "Profil", path: "/profile" },
    { name: "À propos", path: "/about" },
    { name: "Expérience", path: "/experience" },
    { name: "Projets", path: "/projects" },
    { name: "Contact", path: "/contact" },
    {name: "Admin", path: "/admin" }
       
  ];

  const userNavigation = [
    { name: "Votre profil", path: "/profile", icon: <FaUser /> },
    { name: "Paramètres", path: "/settings", icon: <FaCog /> },
    { name: "Déconnexion", path: "/logout", icon: <FaSignOutAlt /> },
  ];

  return (
    <nav className="backdrop-blur-xl bg-gray-900/70 fixed w-full top-0 z-50 shadow-lg border-b border-gray-700/40 animate-fadeDown">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* ========== NAVBAR PRINCIPALE ========== */}
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo + Menu Desktop */}
          <div className="flex items-center gap-12">

            {/* LOGO */}
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl 
                              flex items-center justify-center text-white font-bold text-xl shadow-xl
                              group-hover:scale-110 transition">
                IIT
              </div>

              <span className="hidden lg:block text-white font-semibold text-lg tracking-wide
                               group-hover:text-indigo-400 transition">
                Institut International de Technologie
              </span>
            </div>

            {/* Menu Desktop */}
            <div className="hidden md:flex gap-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="relative text-gray-300 text-sm font-medium transition
                             hover:text-white px-1 py-2"
                >
                  {item.name}

                  {/* Underline animé */}
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-indigo-500 transition-all duration-300 
                                   group-hover:w-full hover:w-full rounded-full"></span>
                </Link>
              ))}
            </div>
          </div>

          {/* SECTION DROITE : Profil */}
          <div className="hidden md:flex items-center gap-6">

            <div className="relative">
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center gap-3"
              >
                <img
                  className="h-11 w-11 rounded-full ring-2 ring-gray-600 shadow-lg 
                             hover:ring-indigo-500 hover:scale-105 transition"
                  src={user.avatar}
                  alt={user.name}
                />
                <span className="text-black font-medium">{user.name}</span>
              </button>

              {/* Dropdown */}
              {isProfileDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsProfileDropdownOpen(false)}
                  ></div>

                  <div className="absolute right-0 mt-4 w-56 bg-white rounded-xl shadow-2xl
                                  p-3 z-20 border border-gray-200 animate-scaleIn">
                    {userNavigation.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 
                                   hover:bg-gray-100 rounded-lg transition"
                      >
                        <span className="text-gray-500">{item.icon}</span>
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-white transition"
            >
              {isMobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* ========== MENU MOBILE ========== */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 animate-slideDown">

          <div className="px-4 py-4 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-gray-300 hover:text-white 
                           hover:bg-gray-700 rounded-lg transition"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="border-t border-gray-700 px-5 py-5">
            <div className="flex items-center gap-3">
              <img src={user.avatar} className="h-12 w-12 rounded-full" />
              <div>
                <div className="text-white font-semibold">{user.name}</div>
                <div className="text-gray-400 text-sm">{user.email}</div>
              </div>
            </div>

            <div className="mt-4 space-y-1">
              {userNavigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex items-center gap-3 px-4 py-3 text-gray-300 
                             hover:bg-gray-700 hover:text-black rounded-lg transition"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
