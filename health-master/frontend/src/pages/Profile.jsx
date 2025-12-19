import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Profile() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalHabits: 0,
    totalMoods: 0,
    totalJournals: 0,
    habitsCompletionRate: 0
  });
  const [LOADING, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [habitsRes, moodsRes, journalsRes] = await Promise.all([
          api.get('/habits'),
          api.get('/humeurs'),
          api.get('/journals')
        ]);

        const habits = habitsRes.data;
        const moods = moodsRes.data;
        const journals = journalsRes.data;

        // Calculate detailed stats
        let totalLogs = 0;
        let completedLogs = 0;
        
        habits.forEach(h => {
          if (h.logs) {
             totalLogs += h.logs.length;
             completedLogs += h.logs.filter(l => l.status).length;
          }
        });

        const rate = totalLogs > 0 ? Math.round((completedLogs / totalLogs) * 100) : 0;

        setStats({
          totalHabits: habits.length,
          totalMoods: moods.length,
          totalJournals: journals.length,
          habitsCompletionRate: rate
        });
      } catch (error) {
        console.error("Profile stats fetch failed", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="w-32 h-32 rounded-full bg-slate-900 text-white flex items-center justify-center text-4xl font-bold shadow-xl ring-4 ring-white dark:ring-slate-700">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        
        <div className="flex-1 text-center md:text-left space-y-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{user?.name}</h1>
            <p className="text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-700">
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Member Since</span>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{formatDate(user?.created_at)}</p>
            </div>
            <div className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
              <span className="text-xs text-blue-600 dark:text-blue-400 uppercase tracking-wider font-semibold">Status</span>
              <p className="text-sm font-medium text-blue-900 dark:text-blue-300">Active Pro Member</p>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3">
             <Link to="/settings" className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors">
                Settings
             </Link>
        </div>
      </div>

      {/* Lifetime Stats Grid */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Lifetime Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Habits Count */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Active Habits</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.totalHabits}</h3>
            </div>

            {/* Completion Rate */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Completion Rate</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.habitsCompletionRate}%</h3>
            </div>

            {/* Mood Entries */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Mood Entries</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.totalMoods}</h3>
            </div>

            {/* Journal Entries */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Journal Entries</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.totalJournals}</h3>
            </div>
        </div>
      </div>
    </div>
  );
}
