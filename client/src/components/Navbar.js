import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import UserMenu from './UserMenu';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const { mode } = useSelector((state) => state.theme);

  return (
    <nav className={`shadow-lg transition-colors duration-300 ${mode === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to={user ? "/dashboard" : "/"} className={`text-2xl font-bold transition-colors duration-300 ${mode === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
            AI Interview Prep
          </Link>
          
          {user ? (
            <UserMenu />
          ) : (
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Link to="/login" className={`font-medium py-2 px-4 rounded-lg transition-colors ${mode === 'dark' ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'}`}>Login</Link>
              <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;