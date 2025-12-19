import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getHabits, updateHabit } from "../api/axios";

export default function HabitEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initial = location.state?.habit || null;
  const [name, setName] = useState(initial?.name || "");
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!initial) {
        try {
          const res = await getHabits();
          const found = res.data.find((h) => String(h.id) === String(id));
          setName(found?.name || "");
        } catch {
          setError("Failed to load habit.");
        }
      }
    };
    load();
  }, [id, initial]);

  const save = async () => {
    if (!name) {
      setError("Name is required.");
      return;
    }
    try {
      await updateHabit(id, { name });
      navigate("/habits");
    } catch {
      setError("Failed to update habit.");
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Edit Habit</h2>
      </div>
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r">
          <p>{error}</p>
        </div>
      )}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Habit name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
          />
          <div className="flex items-center gap-3">
            <button
              onClick={save}
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
            >
              Save Changes
            </button>
            <button
              onClick={() => navigate("/habits")}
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
