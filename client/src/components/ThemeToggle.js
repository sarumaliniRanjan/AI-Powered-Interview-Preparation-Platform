import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../redux/slices/themeSlice';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

const ThemeToggle = ({ className = '' }) => {
  const { mode } = useSelector((state) => state.theme);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <button
      onClick={handleToggle}
      className={`relative inline-flex items-center justify-center w-12 h-6 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
        mode === 'dark' 
          ? 'bg-blue-600 focus:ring-offset-gray-800' 
          : 'bg-gray-300 focus:ring-offset-white'
      } ${className}`}
      aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
    >
      <span
        className={`inline-block w-5 h-5 rounded-full bg-white shadow-lg transform transition-all duration-300 flex items-center justify-center ${
          mode === 'dark' ? 'translate-x-3' : 'translate-x-0'
        }`}
      >
        {mode === 'dark' ? (
          <MoonIcon className="w-3 h-3 text-blue-600" />
        ) : (
          <SunIcon className="w-3 h-3 text-yellow-500" />
        )}
      </span>
      
      {/* Background icons */}
      <div className="absolute inset-0 flex items-center justify-between px-1">
        <SunIcon className={`w-3 h-3 transition-opacity duration-300 ${mode === 'dark' ? 'opacity-30 text-white' : 'opacity-0'}`} />
        <MoonIcon className={`w-3 h-3 transition-opacity duration-300 ${mode === 'light' ? 'opacity-30 text-gray-600' : 'opacity-0'}`} />
      </div>
    </button>
  );
};

export default ThemeToggle;