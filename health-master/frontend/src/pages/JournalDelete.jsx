import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getJournals, deleteJournal } from "../api/axios";

export default function JournalDelete() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initial = location.state?.journal || null;
  const [journal, setJournal] = useState(initial);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!initial) {
        try {
          const res = await getJournals();
          const found = res.data.find((j) => String(j.id) === String(id));
          setJournal(found || null);
        } catch {
          setError("Failed to load journal.");
        }
      }
    };
    load();
  }, [id, initial]);

  const confirmDelete = async () => {
    try {
      await deleteJournal(id);
      navigate("/journal");
    } catch {
      setError("Failed to delete journal.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Delete Journal Entry</h2>
        <p className="text-gray-600">This action cannot be undone.</p>
      </div>
      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r">
          <p>{error}</p>
        </div>
      )}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{journal?.title || "Untitled Entry"}</h3>
        <p className="text-gray-600 whitespace-pre-wrap mt-2">{journal?.content || ""}</p>
        <div className="text-xs text-gray-400 border-t pt-4 mt-4">
          {journal?.created_at ? new Date(journal.created_at).toLocaleString() : ""}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={confirmDelete}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          Delete Entry
        </button>
        <button
          onClick={() => navigate("/journal")}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
