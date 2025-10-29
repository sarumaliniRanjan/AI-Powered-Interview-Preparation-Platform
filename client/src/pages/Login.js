import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';
import { EyeIcon, EyeSlashIcon, SparklesIcon } from '@heroicons/react/24/outline';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const { isLoading, error, token } = useSelector((state) => state.auth);
  const { mode } = useSelector((state) => state.theme);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (token) navigate('/dashboard', { replace: true });
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [token, error, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-all duration-300 ${mode === 'dark' ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'}`}>
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-10 left-10 w-20 h-20 rounded-full opacity-20 animate-pulse ${mode === 'dark' ? 'bg-blue-500' : 'bg-blue-200'}`}></div>
        <div className={`absolute top-32 right-20 w-16 h-16 rounded-full opacity-30 animate-bounce ${mode === 'dark' ? 'bg-purple-500' : 'bg-purple-200'}`}></div>
        <div className={`absolute bottom-20 left-1/4 w-12 h-12 rounded-full opacity-25 animate-ping ${mode === 'dark' ? 'bg-indigo-500' : 'bg-indigo-200'}`}></div>
        <div className={`absolute bottom-32 right-1/3 w-14 h-14 rounded-full opacity-20 animate-pulse ${mode === 'dark' ? 'bg-pink-500' : 'bg-pink-200'}`}></div>
      </div>
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className={`backdrop-blur-lg rounded-2xl shadow-2xl p-8 border transition-all duration-300 ${mode === 'dark' ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white/80 border-white/20'}`}>
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
              <SparklesIcon className="w-8 h-8 text-white" />
            </div>
            <h2 className={`text-3xl font-bold mb-2 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Welcome Back</h2>
            <p className={`${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Sign in to continue your interview preparation</p>
          </div>
          
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className={`block text-sm font-semibold mb-2 ${mode === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>Email Address</label>
            <input
              type="email"
              required
              className={`input-field ${mode === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-white'}`}
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          
          <div className="space-y-1">
            <label className={`block text-sm font-semibold mb-2 ${mode === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                className={`input-field pr-12 ${mode === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-white'}`}
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                className={`absolute inset-y-0 right-0 pr-3 flex items-center transition-colors ${mode === 'dark' ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeSlashIcon className="h-5 w-5" />
                ) : (
                  <EyeIcon className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Signing in...
              </div>
            ) : (
              'Sign In'
            )}
          </button>
        </form>
        
        <div className="mt-8 text-center space-y-4">
          <Link 
            to="/forgot-password" 
            className={`font-medium transition-colors duration-300 block ${mode === 'dark' ? 'text-blue-400 hover:text-purple-400' : 'text-blue-600 hover:text-purple-600'}`}
          >
            Forgot Password?
          </Link>
          <p className={`${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Don't have an account?{' '}
            <Link 
              to="/register" 
              className={`font-semibold transition-colors duration-300 ${mode === 'dark' ? 'text-blue-400 hover:text-purple-400' : 'text-blue-600 hover:text-purple-600'}`}
            >
              Create Account
            </Link>
          </p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Login;