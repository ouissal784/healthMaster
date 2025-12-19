import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    habitsCompleted: 0,
    totalHabits: 0,
    latestMood: null,
    latestNews: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [habitsRes, moodsRes, newsRes] = await Promise.all([
          api.get('/habits'),
          api.get('/humeurs'),
          api.get('/news')
        ]);

        // Process Habits
        const today = new Date().toISOString().split('T')[0];
        const habits = Array.isArray(habitsRes.data) ? habitsRes.data : [];
        const completed = habits.filter(h => 
          h.logs && h.logs.some(l => l.date === today && l.status)
        ).length;

        // Process Mood
        const moods = Array.isArray(moodsRes.data) ? moodsRes.data : [];
        const sortedMoods = [...moods].sort((a, b) => {
          const da = new Date(a.created_at || a.date || 0).getTime();
          const db = new Date(b.created_at || b.date || 0).getTime();
          return db - da;
        });
        const latestMood = sortedMoods.length > 0 ? sortedMoods[0] : null;

        // Process News
        const newsRaw = Array.isArray(newsRes.data) ? newsRes.data : [];
        const news = newsRaw.filter(n => n && (n.is_published === true || n.is_published === 1));
        const latestNews = news.length > 0 ? news[0] : null;

        setStats({
          habitsCompleted: completed,
          totalHabits: habits.length,
          latestMood,
          latestNews
        });
      } catch (error) {
        console.error("Dashboard data fetch failed", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 dark:border-white"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Welcome back, {user?.name}. Here's what's happening today.
          </p>
        </div>
        <div className="flex gap-3">
            <Link to="/habits" className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors">
                Log Habit
            </Link>
            <Link to="/humeurs" className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-sm font-medium transition-colors dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700">
                Log Mood
            </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Habits Card */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-700 dark:text-slate-200">Daily Habits</h3>
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">{stats.habitsCompleted}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400 mb-1">/ {stats.totalHabits} completed</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 mt-4">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${stats.totalHabits ? (stats.habitsCompleted / stats.totalHabits) * 100 : 0}%` }}
            ></div>
          </div>
        </div>

        {/* Mood Card */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-700 dark:text-slate-200">Latest Mood</h3>
            <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
              <svg className="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          {stats.latestMood ? (
            <div>
               <div className="flex items-center gap-3">
                 <span className="text-2xl font-bold text-slate-900 dark:text-white capitalize">
                   {typeof stats.latestMood?.value === 'string' 
                     ? stats.latestMood.value.replace('_', ' ') 
                     : (stats.latestMood?.value ?? 'Unknown')}
                 </span>
               </div>
               <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">
                 {stats.latestMood?.comment || "No comment added."}
               </p>
            </div>
          ) : (
            <div className="text-slate-400 dark:text-slate-500 text-sm italic">
              No mood logged yet.
            </div>
          )}
        </div>

        {/* System Status / Quick News */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-slate-900 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-semibold text-slate-700 mb-2">Announcements</h3>
            {stats.latestNews ? (
              <>
                <h4 className="font-bold text-lg mb-1 truncate">{stats.latestNews.title}</h4>
                <p className="text-slate-600 text-sm line-clamp-2 mb-4">
                  {stats.latestNews.content}
                </p>
                <Link to="/news" className="text-sm text-blue-600 hover:text-blue-500 font-medium">
                  Read more &rarr;
                </Link>
              </>
            ) : (
               <div className="flex flex-col items-center justify-center h-24 text-slate-500">
                  <p>No new announcements.</p>
               </div>
            )}
          </div>
          {/* Decorative element removed for light theme */}
        </div>
      </div>
      
      {/* Recent Activity Placeholder (Can be expanded) */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 dark:text-white">Quick Navigation</h3>
          </div>
          <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link to="/habits" className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
                  <span className="block text-sm font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200">Track Habits</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-white">Go &rarr;</span>
              </Link>
              <Link to="/humeurs" className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
                  <span className="block text-sm font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200">Log Mood</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-white">Go &rarr;</span>
              </Link>
              <Link to="/journal" className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
                  <span className="block text-sm font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200">Write Journal</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-white">Go &rarr;</span>
              </Link>
              <Link to="/settings" className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
                  <span className="block text-sm font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200">Settings</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-white">Go &rarr;</span>
              </Link>
          </div>
      </div>
    </div>
  );
}
