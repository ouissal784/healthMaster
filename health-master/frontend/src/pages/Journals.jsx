import { useEffect, useState } from "react";
import { getJournals, createJournal, deleteJournal } from "../api/axios";

export default function Journals() {
  const [journals, setJournals] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [moodScore, setMoodScore] = useState("");
  const [error, setError] = useState(null);

  const fetchJournals = async () => {
    try {
      const res = await getJournals();
      setJournals(res.data);
    } catch (err) {
      console.error("Error fetching journals:", err);
      setError("Failed to load journals.");
    }
  };

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      fetchJournals();
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const addJournal = async () => {
    if (!content) return;
    try {
      await createJournal({ title, content, mood_score: moodScore || null });
      setTitle("");
      setContent("");
      setMoodScore("");
      fetchJournals();
    } catch (err) {
      console.error("Error adding journal:", err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Failed to add journal entry.");
      }
    }
  };

  const removeJournal = async (id) => {
    if(!window.confirm("Delete this entry?")) return;
    try {
      await deleteJournal(id);
      fetchJournals();
    } catch(err) {
      console.error(err);
      setError("Failed to delete journal entry.");
    }
  };

  const wordCount = journals.reduce((acc, curr) => acc + (curr.content ? curr.content.split(' ').length : 0), 0);
  const latestEntryDate = journals.length > 0 ? new Date(journals[0].created_at).toLocaleDateString() : 'None';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Personal Journal
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A safe space for your thoughts and reflections.
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
           <h3 className="text-sm font-medium text-slate-500">Total Entries</h3>
           <p className="mt-2 text-3xl font-semibold text-slate-900">{journals.length}</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
           <h3 className="text-sm font-medium text-slate-500">Words Written</h3>
           <p className="mt-2 text-3xl font-semibold text-slate-900">{wordCount}</p>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 shadow-sm border border-slate-900 text-white">
           <h3 className="text-sm font-medium text-slate-300">Last Entry</h3>
           <p className="mt-2 text-xl font-medium">{latestEntryDate}</p>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* New Entry Form */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
        <h3 className="text-lg font-medium text-slate-900 mb-6">New Entry</h3>
        <div className="space-y-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title (optional)"
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-4 py-2 border text-black"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your thoughts..."
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-4 py-3 border min-h-[200px] text-black"
          />
          <div className="flex justify-end">
            <button
              onClick={addJournal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-colors"
            >
              Save Entry
            </button>
          </div>
        </div>
      </div>

      {/* Journal Entries List */}
      <div className="space-y-6">
        {journals.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-lg border border-slate-200 border-dashed">
            <p className="text-slate-500">Your journal is empty. Start writing today.</p>
          </div>
        ) : (
          journals.map((journal) => (
            <div key={journal.id} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {journal.title || "Untitled Entry"}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {new Date(journal.created_at).toLocaleDateString()} at {new Date(journal.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
                <button
                  onClick={() => removeJournal(journal.id)}
                  className="text-slate-400 hover:text-red-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{journal.content}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
