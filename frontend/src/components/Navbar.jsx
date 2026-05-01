import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CheckSquare, LogOut, User, LayoutDashboard, ListTodo, Tags } from 'lucide-react';

/**
 * Main Navigation Bar Component
 * 
 * Provides the top navigation layout for the application.
 * - Displays the logo and branding.
 * - Shows dynamic links based on user authentication status (Dashboard, Tasks, Categories).
 * - Handles user logout and display of the user's name.
 */
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2 text-primary-600 font-bold text-xl">
              <CheckSquare size={28} />
              <span>TaskMaster</span>
            </Link>
            
            {user && (
              <div className="hidden md:flex ml-10 space-x-8">
                <Link to="/dashboard" className="text-slate-600 hover:text-primary-600 flex items-center gap-1 font-medium">
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                <Link to="/tasks" className="text-slate-600 hover:text-primary-600 flex items-center gap-1 font-medium">
                  <ListTodo size={18} /> Mes Tâches
                </Link>
                <Link to="/categories" className="text-slate-600 hover:text-primary-600 flex items-center gap-1 font-medium">
                  <Tags size={18} /> Catégories
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-slate-600 hidden md:flex items-center gap-2">
                  <User size={18} /> Bonjour, {user.prenom}
                </span>
                <button onClick={handleLogout} className="btn-secondary text-sm flex items-center gap-2">
                  <LogOut size={16} /> Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-600 hover:text-primary-600 font-medium">Connexion</Link>
                <Link to="/register" className="btn-primary">S'inscrire</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
