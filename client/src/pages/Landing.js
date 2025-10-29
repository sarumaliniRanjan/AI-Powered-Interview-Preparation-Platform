import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  SparklesIcon, 
  ChartBarIcon, 
  AcademicCapIcon,
  CheckCircleIcon,
  PlayIcon,
  StarIcon
} from '@heroicons/react/24/solid';

const Landing = () => {
  const { token } = useSelector((state) => state.auth);
  const { mode } = useSelector((state) => state.theme);
  const navigate = useNavigate();
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { number: '10K+', label: 'Users Prepared' },
    { number: '95%', label: 'Success Rate' },
    { number: '500+', label: 'Questions Bank' },
    { number: '24/7', label: 'AI Support' }
  ];

  useEffect(() => {
    if (token) {
      navigate('/dashboard');
    }
  }, [token, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className={`min-h-screen transition-all duration-300 ${mode === 'dark' ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'}`}>
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center relative">
          <div className="absolute inset-0 -z-10">
            <div className={`absolute top-10 left-10 w-20 h-20 rounded-full opacity-20 animate-pulse ${mode === 'dark' ? 'bg-blue-500' : 'bg-blue-200'}`}></div>
            <div className={`absolute top-32 right-20 w-16 h-16 rounded-full opacity-30 animate-bounce ${mode === 'dark' ? 'bg-purple-500' : 'bg-purple-200'}`}></div>
            <div className={`absolute bottom-20 left-1/4 w-12 h-12 rounded-full opacity-25 animate-ping ${mode === 'dark' ? 'bg-indigo-500' : 'bg-indigo-200'}`}></div>
          </div>
          
          <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-6 ${mode === 'dark' ? 'bg-blue-900/30 text-blue-300 border border-blue-800' : 'bg-blue-100 text-blue-800'}`}>
            <SparklesIcon className="w-4 h-4 mr-2" />
            AI-Powered Interview Platform
          </div>
          
          <h1 className={`text-6xl md:text-7xl font-bold mb-6 leading-tight ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Master Your
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Dream Job </span>
            Interview
          </h1>
          
          <p className={`text-xl mb-8 max-w-4xl mx-auto leading-relaxed ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            Transform your interview skills with AI-driven mock sessions, real-time feedback, 
            and personalized analytics. Join thousands who landed their dream jobs.
          </p>
          
          {/* Animated Stats */}
          <div className="mb-12">
            <div className={`inline-flex items-center rounded-full px-6 py-3 shadow-lg backdrop-blur-sm ${mode === 'dark' ? 'bg-gray-800/80 border border-gray-700' : 'bg-white'}`}>
              <div className="text-3xl font-bold text-blue-600 mr-2 transition-all duration-500">
                {stats[currentStat].number}
              </div>
              <div className={`font-medium ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {stats[currentStat].label}
              </div>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              to="/register" 
              className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
            >
              <PlayIcon className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Start Free Practice
            </Link>
            <Link 
              to="/login" 
              className={`px-8 py-4 rounded-xl font-semibold border-2 transition-all duration-300 ${mode === 'dark' ? 'bg-gray-800 text-gray-200 border-gray-600 hover:border-blue-400 hover:bg-gray-700' : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300 hover:shadow-md'}`}
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className={`group text-center p-8 rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-2 ${mode === 'dark' ? 'bg-gray-800 border border-gray-700 hover:shadow-2xl hover:shadow-gray-900/50' : 'bg-white hover:shadow-2xl'}`}>
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <SparklesIcon className="w-10 h-10 text-white" />
            </div>
            <h3 className={`text-2xl font-bold mb-4 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>AI-Powered Feedback</h3>
            <p className={`leading-relaxed ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Get instant, detailed feedback on your answers using advanced AI technology that learns from your responses.</p>
          </div>

          <div className={`group text-center p-8 rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-2 ${mode === 'dark' ? 'bg-gray-800 border border-gray-700 hover:shadow-2xl hover:shadow-gray-900/50' : 'bg-white hover:shadow-2xl'}`}>
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <ChartBarIcon className="w-10 h-10 text-white" />
            </div>
            <h3 className={`text-2xl font-bold mb-4 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Performance Analytics</h3>
            <p className={`leading-relaxed ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Track your progress and identify areas for improvement with detailed analytics and personalized insights.</p>
          </div>

          <div className={`group text-center p-8 rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-2 ${mode === 'dark' ? 'bg-gray-800 border border-gray-700 hover:shadow-2xl hover:shadow-gray-900/50' : 'bg-white hover:shadow-2xl'}`}>
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <AcademicCapIcon className="w-10 h-10 text-white" />
            </div>
            <h3 className={`text-2xl font-bold mb-4 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Multiple Categories</h3>
            <p className={`leading-relaxed ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Practice HR, Technical, and Behavioral interviews all in one comprehensive platform.</p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-32 text-center">
          <h2 className={`text-4xl font-bold mb-16 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Why Choose Our Platform?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              'Real-time AI feedback',
              'Personalized learning path',
              'Industry-specific questions',
              'Progress tracking',
              'Mock interview sessions',
              'Expert-curated content',
              'Mobile-friendly platform',
              '24/7 availability'
            ].map((benefit, index) => (
              <div key={index} className={`flex items-center justify-center rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 ${mode === 'dark' ? 'bg-gray-800 border border-gray-700 hover:shadow-gray-900/50' : 'bg-white'}`}>
                <CheckCircleIcon className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                <span className={`font-medium ${mode === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-32">
          <h2 className={`text-4xl font-bold text-center mb-16 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Software Engineer at Google',
                content: 'This platform helped me ace my technical interviews. The AI feedback was incredibly detailed and helped me improve significantly.',
                rating: 5
              },
              {
                name: 'Michael Chen',
                role: 'Product Manager at Microsoft',
                content: 'The behavioral interview practice was game-changing. I felt confident and prepared for every question during my actual interviews.',
                rating: 5
              },
              {
                name: 'Emily Davis',
                role: 'Data Scientist at Amazon',
                content: 'Amazing platform! The analytics helped me identify my weak points and the AI coaching improved my communication skills.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className={`rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 ${mode === 'dark' ? 'bg-gray-800 border border-gray-700 hover:shadow-gray-900/50' : 'bg-white'}`}>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className={`mb-6 italic leading-relaxed ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>"{testimonial.content}"</p>
                <div>
                  <div className={`font-semibold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>{testimonial.name}</div>
                  <div className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-32 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-16 text-white shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Land Your Dream Job?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of successful candidates who used our platform</p>
          <Link 
            to="/register" 
            className={`inline-flex items-center px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ${mode === 'dark' ? 'bg-gray-800 text-blue-400 border border-gray-700' : 'bg-white text-blue-600'}`}
          >
            <PlayIcon className="w-5 h-5 mr-2" />
            Start Your Journey Today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;