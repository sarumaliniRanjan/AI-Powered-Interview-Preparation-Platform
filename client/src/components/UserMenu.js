import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { toggleTheme } from '../redux/slices/themeSlice';
import { useNavigate } from 'react-router-dom';
import { 
  UserIcon, 
  Cog6ToothIcon, 
  SunIcon, 
  MoonIcon,
  ComputerDesktopIcon,
  ArrowRightOnRectangleIcon,
  ChevronDownIcon 
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const { mode } = useSelector((state) => state.theme);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      dispatch(logout());
      navigate('/');
      toast.success('Logged out successfully');
    }
    setIsOpen(false);
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
    toast.success(`Switched to ${mode === 'light' ? 'dark' : 'light'} mode`);
    setIsOpen(false);
  };

  const handleMenuClick = (path, label) => {
    navigate(path);
    setIsOpen(false);
    toast.success(`Navigated to ${label}`);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-3 p-2 rounded-xl transition-all duration-200 group hover:shadow-md ${mode === 'dark' ? 'hover:bg-gray-700/50 hover:shadow-gray-900/20' : 'hover:bg-gray-100 hover:shadow-gray-200/50'} ${isOpen ? (mode === 'dark' ? 'bg-gray-700/30' : 'bg-gray-100') : ''}`}
      >
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg overflow-hidden">
          {user?.profileImage ? (
            <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <span className="text-white font-medium text-sm">{user?.name?.charAt(0)}</span>
          )}
        </div>
        <span className={`font-medium transition-colors duration-300 ${mode === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{user?.name}</span>
        <ChevronDownIcon className={`h-4 w-4 transition-all duration-300 ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'} ${isOpen ? 'rotate-180 text-blue-500' : 'group-hover:text-blue-500'}`} />
      </button>

      {isOpen && (
        <div className={`absolute right-0 mt-3 w-64 rounded-2xl shadow-2xl py-2 z-50 backdrop-blur-sm transition-all duration-300 transform ${mode === 'dark' ? 'bg-gray-800/95 border border-gray-700/50 shadow-gray-900/50' : 'bg-white/95 border border-gray-200/50 shadow-gray-900/10'}`}>
          <div className={`px-4 py-4 border-b ${mode === 'dark' ? 'border-gray-700/50' : 'border-gray-200/50'}`}>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg overflow-hidden">
                {user?.profileImage ? (
                  <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-white font-medium">{user?.name?.charAt(0)}</span>
                )}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${mode === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>{user?.name}</p>
                <p className={`text-xs ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{user?.email}</p>
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-1 ${mode === 'dark' ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'}`}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></div>
                  Online
                </div>
              </div>
            </div>
          </div>
          
          <div className="py-2">
            <button 
              onClick={() => handleMenuClick('/profile', 'Profile')}
              className={`w-full px-4 py-3 text-left text-sm flex items-center space-x-3 transition-all duration-200 group ${mode === 'dark' ? 'text-gray-300 hover:bg-gray-700/50 hover:text-blue-400' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'}`}
            >
              <UserIcon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
              <span className="font-medium">My Profile</span>
            </button>
            
            <button 
              onClick={() => handleMenuClick('/settings', 'Settings')}
              className={`w-full px-4 py-3 text-left text-sm flex items-center space-x-3 transition-all duration-200 group ${mode === 'dark' ? 'text-gray-300 hover:bg-gray-700/50 hover:text-blue-400' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'}`}
            >
              <Cog6ToothIcon className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90" />
              <span className="font-medium">Settings</span>
            </button>
            
            <button 
              onClick={handleThemeToggle}
              className={`w-full px-4 py-3 text-left text-sm flex items-center space-x-3 transition-all duration-200 group ${mode === 'dark' ? 'text-gray-300 hover:bg-gray-700/50 hover:text-yellow-400' : 'text-gray-700 hover:bg-yellow-50 hover:text-yellow-700'}`}
            >
              <div className="relative">
                {mode === 'light' ? (
                  <MoonIcon className="h-5 w-5 transition-all duration-300 group-hover:rotate-12" />
                ) : (
                  <SunIcon className="h-5 w-5 transition-all duration-300 group-hover:rotate-180" />
                )}
              </div>
              <span className="font-medium flex-1">{mode === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
              <span className={`text-xs px-2.5 py-1 rounded-full capitalize font-medium transition-all duration-200 ${mode === 'dark' ? 'bg-gray-700 text-gray-300 group-hover:bg-yellow-900/30 group-hover:text-yellow-400' : 'bg-gray-100 text-gray-600 group-hover:bg-yellow-100 group-hover:text-yellow-700'}`}>
                {mode}
              </span>
            </button>
            
            <button 
              onClick={() => handleMenuClick('/system-settings', 'System Settings')}
              className={`w-full px-4 py-3 text-left text-sm flex items-center space-x-3 transition-all duration-200 group ${mode === 'dark' ? 'text-gray-300 hover:bg-gray-700/50 hover:text-blue-400' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'}`}
            >
              <ComputerDesktopIcon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
              <span className="font-medium">System Settings</span>
            </button>
          </div>
          
          <div className={`border-t mt-2 pt-2 ${mode === 'dark' ? 'border-gray-700/50' : 'border-gray-200/50'}`}>
            <button 
              onClick={handleLogout}
              className={`w-full px-4 py-3 text-left text-sm flex items-center space-x-3 transition-all duration-200 group ${mode === 'dark' ? 'text-red-400 hover:bg-red-900/20 hover:text-red-300' : 'text-red-600 hover:bg-red-50 hover:text-red-700'}`}
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;