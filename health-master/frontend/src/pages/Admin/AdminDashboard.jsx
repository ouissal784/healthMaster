import React from 'react';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase mb-2">System Status</h3>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">Active</p>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase mb-2">Total Users</h3>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">1,248</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase mb-2">Announcements</h3>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">37</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase mb-2">Habits Tracked</h3>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">5,621</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase mb-2">Mood Entries</h3>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">12,304</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase mb-2">Journal Entries</h3>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">3,987</p>
        </div>
      </div>

      <div className="mt-8 bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Welcome, Admin</h2>
        <p className="text-slate-600 dark:text-slate-300">
          This is your control center. Manage global content and monitor high-level activity. Use the sidebar to post announcements,
          configure settings, and review user engagement across the platform.
        </p>
      </div>
    </div>
  );
}
