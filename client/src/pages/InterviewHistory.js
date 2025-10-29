import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getUserStats } from '../utils/api';
import { 
  ClockIcon, 
  TrophyIcon, 
  CalendarDaysIcon,
  UserGroupIcon,
  CodeBracketIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

const InterviewHistory = () => {
  const { mode } = useSelector((state) => state.theme);
  const [userStats, setUserStats] = useState({
    totalInterviews: 0,
    averageScore: 0,
    recentInterviews: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const stats = await getUserStats();
        setUserStats(stats);
      } catch (error) {
        console.error('Failed to fetch user stats:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchStats();
  }, []);

  const getInterviewIcon = (type) => {
    switch (type) {
      case 'HR': return UserGroupIcon;
      case 'Technical': return CodeBracketIcon;
      case 'Behavioral': return ChatBubbleLeftRightIcon;
      default: return ClockIcon;
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  if (isLoading) {
    return (
      <div className={`min-h-screen ${mode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} flex items-center justify-center`}>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${mode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} py-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Interview History
          </h1>
          <p className={`mt-2 ${mode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Track your progress and review past interview sessions
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className={`p-6 rounded-lg shadow ${mode === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100">
                <ClockIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className={`text-sm font-medium ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  Total Interviews
                </p>
                <p className={`text-2xl font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {userStats.totalInterviews}
                </p>
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-lg shadow ${mode === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <TrophyIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className={`text-sm font-medium ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  Average Score
                </p>
                <p className={`text-2xl font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {userStats.averageScore > 0 ? `${userStats.averageScore}%` : '-'}
                </p>
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-lg shadow ${mode === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100">
                <CalendarDaysIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className={`text-sm font-medium ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  This Month
                </p>
                <p className={`text-2xl font-bold ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {userStats.recentInterviews.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interview History List */}
        <div className={`rounded-lg shadow ${mode === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className={`text-lg font-medium ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Recent Interviews
            </h2>
          </div>
          
          {userStats.recentInterviews.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <ClockIcon className={`mx-auto h-12 w-12 ${mode === 'dark' ? 'text-gray-600' : 'text-gray-400'}`} />
              <h3 className={`mt-2 text-sm font-medium ${mode === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                No interviews yet
              </h3>
              <p className={`mt-1 text-sm ${mode === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                Start practicing to see your interview history here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {userStats.recentInterviews.map((interview, index) => {
                const IconComponent = getInterviewIcon(interview.type);
                return (
                  <div key={index} className="px-6 py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
                          <IconComponent className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                        </div>
                        <div className="ml-4">
                          <p className={`text-sm font-medium ${mode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                            {interview.type} Interview
                          </p>
                          <p className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                            {new Date(interview.date).toLocaleDateString()} • {interview.duration}s
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreColor(interview.score)}`}>
                          {interview.score}%
                        </span>
                      </div>
                    </div>
                    {interview.feedback && (
                      <div className="mt-2 ml-11">
                        <p className={`text-sm ${mode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {interview.feedback}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InterviewHistory;