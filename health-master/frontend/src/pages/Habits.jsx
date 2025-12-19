import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHabits, createHabit, updateHabit, deleteHabit as deleteHabitApi } from "../api/axios";

export default function Habits() {
  const [habits, setHabits] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState(null);

  const fetchHabits = async () => {
    try {
      const res = await getHabits();
      setHabits(res.data);
    } catch (err) {
      console.error("Error fetching habits:", err);
      setError("Failed to load habits.");
    }
  };

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      fetchHabits();
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const addHabit = async () => {
    if (!name) return;
    try {
      await createHabit({ name });
      setName("");
      fetchHabits();
    } catch (err) {
      console.error("Error adding habit:", err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Failed to add habit.");
      }
    }
  };

  const deleteHabit = async (id) => {
    if(!window.confirm("Are you sure?")) return;
    try {
      await deleteHabitApi(id);
      fetchHabits();
    } catch(err) {
      console.error(err);
      setError("Failed to delete habit");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Habit Tracker
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Build consistent routines and track your progress.
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500">Active Habits</h3>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-slate-900">{habits.length}</span>
            <span className="text-sm text-slate-500">tracking</span>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500">Completion Rate</h3>
          <div className="mt-2">
             <div className="flex items-end gap-2">
               <span className="text-3xl font-semibold text-slate-900">75%</span>
               <span className="text-sm text-green-600 font-medium">↑ 12%</span>
             </div>
             <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3">
               <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
             </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 shadow-sm border border-slate-900 text-white">
          <h3 className="text-sm font-medium text-slate-300">System Status</h3>
          <div className="mt-2 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-lg font-medium leading-snug">All Systems Operational</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Add New Habit Input */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
        <label htmlFor="new-habit" className="block text-sm font-medium text-slate-700 mb-2">Add a new habit</label>
        <div className="flex gap-4">
          <input
            id="new-habit"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Read 30 minutes, Drink water..."
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm px-4 py-3 border text-black"
            onKeyDown={(e) => e.key === 'Enter' && addHabit()}
          />
          <button
            onClick={addHabit}
            className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2 rounded-md text-sm font-semibold shadow-sm transition-colors"
          >
            Add Habit
          </button>
        </div>
      </div>

      {/* Habits List */}
      <div className="bg-white shadow-sm border border-slate-200 rounded-lg overflow-hidden">
        <ul role="list" className="divide-y divide-slate-200">
          {habits.length === 0 ? (
            <li className="p-12 text-center text-slate-500">
              No habits yet. Start by adding one above.
            </li>
          ) : (
            habits.map((habit) => (
              <li key={habit.id} className="group hover:bg-slate-50 transition-colors">
                <div className="px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-semibold">
                        {habit.name.charAt(0).toUpperCase()}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{habit.name}</p>
                      <p className="text-xs text-slate-500">Daily goal</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Link
                      to={`/habits/${habit.id}/edit`}
                      className="text-sm font-medium text-blue-600 hover:text-blue-500"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteHabit(habit.id)}
                      className="text-sm font-medium text-slate-400 hover:text-red-600 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
