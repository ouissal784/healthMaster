import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getJournals, updateJournal } from "../api/axios";

export default function JournalEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initial = location.state?.journal || null;
  const [title, setTitle] = useState(initial?.title || "");
  const [content, setContent] = useState(initial?.content || "");
  const [moodScore, setMoodScore] = useState(initial?.mood_score || "");
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!initial) {
        try {
          const res = await getJournals();
          const found = res.data.find((j) => String(j.id) === String(id));
          setTitle(found?.title || "");
          setContent(found?.content || "");
          setMoodScore(found?.mood_score || "");
        } catch {
          setError("Failed to load journal.");
        }
      }
    };
    load();
  }, [id, initial]);

  const save = async () => {
    if (!content) {
      setError("Content is required.");
      return;
    }
    try {
      await updateJournal(id, { title, content, mood_score: moodScore || null });
      navigate("/journal");
    } catch {
      setError("Failed to update journal.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Edit Journal Entry</h2>
      </div>
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r">
          <p>{error}</p>
        </div>
      )}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title (optional)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your thoughts..."
            rows="6"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none resize-none"
          />
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Mood (1-5):</label>
            <input
              type="number"
              min="1"
              max="5"
              value={moodScore}
              onChange={(e) => setMoodScore(e.target.value)}
              className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={save}
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
            >
              Save Changes
            </button>
            <button
              onClick={() => navigate("/journal")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
