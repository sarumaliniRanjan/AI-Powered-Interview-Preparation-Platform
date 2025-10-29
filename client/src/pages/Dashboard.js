import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';
import { getUserStats } from '../utils/api';
import { 
  UserGroupIcon, 
  CodeBracketIcon as CodeIcon, 
  ChatBubbleLeftRightIcon as ChatIcon, 
  ChartBarIcon,
  TrophyIcon,
  ClockIcon,
  FireIcon,
  StarIcon,
  AcademicCapIcon,
  BoltIcon,
  CheckCircleIcon,
  ArrowTrendingUpIcon,
  CalendarDaysIcon,
  SparklesIcon,
  HomeIcon,
  UserIcon,
  CogIcon,
  DocumentTextIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { mode } = useSelector((state) => state.theme);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [userStats, setUserStats] = useState({
    totalInterviews: 0,
    averageScore: 0,
    bestCategory: '-',
    recentInterviews: []
  });
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const stats = await getUserStats();
        setUserStats(stats);
      } catch (error) {
        console.error('Failed to fetch user stats:', error);
      } finally {
        setIsLoadingStats(false);
      }
    };
    
    if (user) {
      fetchStats();
    }
  }, [user]);

  const handleLogout = () => {
    toast((t) => (
      <div className="flex items-center space-x-3">
        <span>Are you sure you want to logout?</span>
        <div className="flex space-x-2">
          <button
            onClick={() => {
              toast.dismiss(t.id);
              dispatch(logout());
              toast.success('Logged out successfully!');
              navigate('/');
            }}
            className="bg-red-500 text-white px-3 py-1 rounded text-sm"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="bg-gray-500 text-white px-3 py-1 rounded text-sm"
          >
            No
          </button>
        </div>
      </div>
    ), {
      duration: 5000,
    });
  };

  const stats = [
    { label: 'Total Interviews', value: userStats.totalInterviews.toString(), icon: AcademicCapIcon, color: 'blue' },
    { label: 'Average Score', value: userStats.averageScore > 0 ? `${userStats.averageScore}%` : '-', icon: TrophyIcon, color: 'yellow' },
    { label: 'Best Category', value: userStats.bestCategory, icon: StarIcon, color: 'purple' },
    { label: 'Recent Activity', value: `${userStats.recentInterviews.length} sessions`, icon: ClockIcon, color: 'green' }
  ];

  const recentActivity = userStats.recentInterviews.length > 0 
    ? userStats.recentInterviews.map(interview => ({
        type: interview.type,
        message: `Completed ${interview.type} interview - Score: ${interview.score}%`,
        time: new Date(interview.date).toLocaleDateString(),
        icon: interview.type === 'HR' ? UserGroupIcon : interview.type === 'Technical' ? CodeIcon : ChatIcon,
        color: interview.score >= 80 ? 'green' : interview.score >= 60 ? 'yellow' : 'red'
      }))
    : [
        { type: 'Welcome', message: 'Account created successfully!', time: 'Just now', icon: CheckCircleIcon, color: 'green' },
        { type: 'Tip', message: 'Start with HR interviews to build confidence', time: '1 min ago', icon: SparklesIcon, color: 'blue' },
        { type: 'Goal', message: 'Complete your first mock interview', time: '2 min ago', icon: BoltIcon, color: 'yellow' }
      ];

  const achievements = [
    { title: 'First Steps', description: 'Created your account', completed: true, icon: CheckCircleIcon },
    { title: 'Interview Rookie', description: 'Complete your first interview', completed: userStats.totalInterviews > 0, icon: AcademicCapIcon },
    { title: 'Getting Better', description: 'Complete 5 interviews', completed: userStats.totalInterviews >= 5, icon: FireIcon },
    { title: 'High Achiever', description: 'Score 90+ average', completed: userStats.averageScore >= 90, icon: TrophyIcon }
  ];

  const currentPath = window.location.pathname;
  const menuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon, current: currentPath === '/dashboard' },
    { name: 'Profile', href: '/profile', icon: UserIcon, current: currentPath === '/profile' },
    { name: 'Interview History', href: '/history', icon: DocumentTextIcon, current: currentPath === '/history' },
    { name: 'Settings', href: '/settings', icon: CogIcon, current: currentPath === '/settings' },
  ];

  const interviewTypes = [
    {
      type: 'hr',
      title: 'HR Interview',
      description: 'Practice behavioral and soft skill questions',
      icon: UserGroupIcon,
      gradient: 'from-blue-500 to-blue-600',
      hoverGradient: 'hover:from-blue-600 hover:to-blue-700',
      questions: '25+ Questions',
      difficulty: 'Beginner Friendly'
    },
    {
      type: 'technical',
      title: 'Technical Interview',
      description: 'Coding challenges and technical questions',
      icon: CodeIcon,
      gradient: 'from-green-500 to-green-600',
      hoverGradient: 'hover:from-green-600 hover:to-green-700',
      questions: '50+ Challenges',
      difficulty: 'All Levels'
    },
    {
      type: 'behavioral',
      title: 'Behavioral Interview',
      description: 'Situational and personality-based questions',
      icon: ChatIcon,
      gradient: 'from-purple-500 to-purple-600',
      hoverGradient: 'hover:from-purple-600 hover:to-purple-700',
      questions: '30+ Scenarios',
      difficulty: 'Intermediate'
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 flex z-40 md:hidden ${sidebarOpen ? '' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)}></div>
        <div className={`relative flex-1 flex flex-col max-w-xs w-full ${mode === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-xl`}>
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              onClick={() => setSidebarOpen(false)}
            >
              <XMarkIcon className="h-6 w-6 text-white" />
            </button>
          </div>
          <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
            <div className="flex-shrink-0 flex items-center px-4">
              <SparklesIcon className="h-8 w-8 text-blue-600" />
              <span className={`ml-2 text-xl font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>AI Interview</span>
            </div>
            <nav className="mt-5 px-2 space-y-1">
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`group flex items-center px-2 py-2 text-base font-medium rounded-md ${
                      item.current
                        ? 'bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100'
                        : mode === 'dark'
                        ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <IconComponent className="mr-4 h-6 w-6" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex-shrink-0 flex border-t border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center overflow-hidden">
                  {user?.profileImage ? (
                    <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-white font-medium">{user?.name?.charAt(0)}</span>
                  )}
                </div>
              </div>
              <div className="ml-3">
                <p className={`text-base font-medium ${mode === 'dark' ? 'text-white' : 'text-gray-700'}`}>{user?.name}</p>
                <button
                  onClick={handleLogout}
                  className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0 md:sticky md:top-0 md:h-screen">
        <div className="flex flex-col w-64">
          <div className={`flex flex-col h-0 flex-1 ${mode === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
            <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
              <div className="flex items-center flex-shrink-0 px-4">
                <SparklesIcon className="h-8 w-8 text-blue-600" />
                <span className={`ml-2 text-xl font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>AI Interview</span>
              </div>
              <nav className="mt-5 flex-1 px-2 space-y-1">
                {menuItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                        item.current
                          ? 'bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100'
                          : mode === 'dark'
                          ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <IconComponent className="mr-3 h-6 w-6" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex-shrink-0 flex border-t border-gray-200 dark:border-gray-700 p-4">
              <div className="flex items-center w-full">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center overflow-hidden">
                    {user?.profileImage ? (
                      <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-white font-medium">{user?.name?.charAt(0)}</span>
                    )}
                  </div>
                </div>
                <div className="ml-3 flex-1">
                  <p className={`text-sm font-medium ${mode === 'dark' ? 'text-white' : 'text-gray-700'}`}>{user?.name}</p>
                  <button
                    onClick={handleLogout}
                    className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        {/* Mobile header */}
        <div className={`md:hidden ${mode === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-sm border-b border-gray-200 dark:border-gray-700`}>
          <div className="px-4 py-2 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className={`p-2 rounded-md ${mode === 'dark' ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
            <div className="flex items-center">
              <SparklesIcon className="h-6 w-6 text-blue-600" />
              <span className={`ml-2 text-lg font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>AI Interview</span>
            </div>
            <div className="w-10"></div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className={`py-6 ${mode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} min-h-full`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <div className={`space-y-8 ${mode === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>
                {/* Header Section */}
                <div className={`relative overflow-hidden rounded-3xl p-8 ${mode === 'dark' ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full -translate-y-32 translate-x-32"></div>
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-green-400/20 to-blue-400/20 rounded-full translate-y-24 -translate-x-24"></div>
                  <div className="relative z-10">
                    <h1 className={`text-4xl font-bold mb-3 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      Welcome back, {user?.name}! 👋
                    </h1>
                    <p className={`text-lg ${mode === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                      Ready to ace your next interview? Let's practice together!
                    </p>
                    <div className="flex items-center mt-4 space-x-6">
                      <div className="flex items-center space-x-2">
                        <CalendarDaysIcon className="h-5 w-5 text-blue-500" />
                        <span className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Joined recently</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ArrowTrendingUpIcon className="h-5 w-5 text-green-500" />
                        <span className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Ready to grow</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => {
                    const IconComponent = stat.icon;
                    return (
                      <div key={index} className={`p-6 rounded-2xl shadow-lg border transition-all duration-300 hover:scale-105 ${mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-4">
                          <div className={`p-3 rounded-xl ${
                            stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                            stat.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                            stat.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                            'bg-green-100 text-green-600'
                          }`}>
                            <IconComponent className="h-6 w-6" />
                          </div>
                        </div>
                        <div className={`text-2xl font-bold mb-1 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>{stat.value}</div>
                        <div className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Interview Types */}
                <div>
                  <h2 className={`text-2xl font-bold mb-6 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Choose Your Interview Type</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {interviewTypes.map((interview) => {
                      const IconComponent = interview.icon;
                      return (
                        <Link
                          key={interview.type}
                          to={`/interview/${interview.type}`}
                          className={`group relative overflow-hidden rounded-2xl p-6 shadow-lg border transition-all duration-300 hover:scale-105 hover:shadow-xl ${mode === 'dark' ? 'bg-gray-800 border-gray-700 hover:bg-gray-750' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                        >
                          <div className={`absolute inset-0 bg-gradient-to-br ${interview.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                          <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                              <div className={`p-4 rounded-xl bg-gradient-to-br ${interview.gradient} text-white shadow-lg`}>
                                <IconComponent className="h-8 w-8" />
                              </div>
                              <div className={`px-3 py-1 rounded-full text-xs font-medium ${mode === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                                {interview.difficulty}
                              </div>
                            </div>
                            <h3 className={`text-xl font-bold mb-2 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>{interview.title}</h3>
                            <p className={`text-sm mb-4 ${mode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{interview.description}</p>
                            <div className="flex items-center justify-between">
                              <span className={`text-xs font-medium ${mode === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{interview.questions}</span>
                              <div className={`flex items-center space-x-1 text-xs font-medium bg-gradient-to-r ${interview.gradient} bg-clip-text text-transparent`}>
                                <span>Start Practice</span>
                                <BoltIcon className="h-3 w-3" />
                              </div>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Grid */}
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Performance Overview */}
                  <div className={`p-6 rounded-2xl shadow-lg border ${mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                    <div className="flex items-center mb-6">
                      <ChartBarIcon className="h-6 w-6 text-blue-500 mr-3" />
                      <h3 className={`text-lg font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Performance</h3>
                    </div>
                    <div className="space-y-4">
                      {isLoadingStats ? (
                        <div className="flex justify-center items-center py-4">
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                        </div>
                      ) : (
                        stats.slice(0, 3).map((stat, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}:</span>
                            <span className={`font-semibold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>{stat.value}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className={`p-6 rounded-2xl shadow-lg border ${mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                    <h3 className={`text-lg font-bold mb-6 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Recent Activity</h3>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => {
                        const IconComponent = activity.icon;
                        return (
                          <div key={index} className="flex items-start space-x-3">
                            <div className={`p-2 rounded-lg ${
                              activity.color === 'green' ? 'bg-green-100 text-green-600' :
                              activity.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                              'bg-yellow-100 text-yellow-600'
                            }`}>
                              <IconComponent className="h-4 w-4" />
                            </div>
                            <div className="flex-1">
                              <p className={`text-sm font-medium ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>{activity.message}</p>
                              <p className={`text-xs ${mode === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{activity.time}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className={`p-6 rounded-2xl shadow-lg border ${mode === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
                    <h3 className={`text-lg font-bold mb-6 ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>Achievements</h3>
                    <div className="space-y-4">
                      {achievements.map((achievement, index) => {
                        const IconComponent = achievement.icon;
                        return (
                          <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg ${achievement.completed ? 'bg-green-50 border border-green-200' : mode === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                            <div className={`p-2 rounded-lg ${achievement.completed ? 'bg-green-500 text-white' : mode === 'dark' ? 'bg-gray-600 text-gray-400' : 'bg-gray-300 text-gray-500'}`}>
                              <IconComponent className="h-4 w-4" />
                            </div>
                            <div className="flex-1">
                              <p className={`text-sm font-medium ${achievement.completed ? 'text-green-800' : mode === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{achievement.title}</p>
                              <p className={`text-xs ${achievement.completed ? 'text-green-600' : mode === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>{achievement.description}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;