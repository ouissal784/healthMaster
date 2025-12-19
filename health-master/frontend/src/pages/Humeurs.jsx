import { useEffect, useState } from "react";
import { getHumeurs, createHumeur } from "../api/axios";

const EMOTIONS = {
  très_mal: { 
    label: "Very Bad", 
    color: "text-red-600 dark:text-red-400",
    bg: "bg-red-50 dark:bg-red-900/40", 
    border: "border-red-200 dark:border-red-800",
    ring: "ring-red-500 dark:ring-red-400",
    path: "M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm6.75 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75z"
  },
  mal: { 
    label: "Bad", 
    color: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-50 dark:bg-orange-900/40", 
    border: "border-orange-200 dark:border-orange-800",
    ring: "ring-orange-500 dark:ring-orange-400",
    path: "M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm6.75 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75z" 
  }, // Reusing frown for now, will adjust if needed or keep consistent style
  moyen: { 
    label: "Okay", 
    color: "text-yellow-600 dark:text-yellow-400",
    bg: "bg-yellow-50 dark:bg-yellow-900/30", 
    border: "border-yellow-200 dark:border-yellow-800",
    ring: "ring-yellow-500 dark:ring-yellow-400",
    path: "M12 15h.007v.008H12V15zm0-4.5a.75.75 0 100-1.5.75.75 0 000 1.5zm0 9a9 9 0 110-18 9 9 0 010 18z" // Neutral/Question mark replacement or simple circle? Let's use a flat line face if possible or just standard neutral
  },
  bien: { 
    label: "Good", 
    color: "text-green-600 dark:text-green-400",
    bg: "bg-green-50 dark:bg-green-900/40", 
    border: "border-green-200 dark:border-green-800",
    ring: "ring-green-500 dark:ring-green-400",
    path: "M15.182 15a4.486 4.486 0 01-3.166 1.318 4.486 4.486 0 01-3.198-1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm6.75 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75z"
  },
  très_bien: { 
    label: "Excellent", 
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-900/40", 
    border: "border-emerald-200 dark:border-emerald-800",
    ring: "ring-emerald-500 dark:ring-emerald-400",
    path: "M15.182 15a4.486 4.486 0 01-3.166 1.318 4.486 4.486 0 01-3.198-1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm6.75 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75z"
  }
};

export default function Humeurs() {
  const [humeurs, setHumeurs] = useState([]);
  const [emotion, setEmotion] = useState("moyen");
  const [score, setScore] = useState(3);
  const [note, setNote] = useState("");
  const [error, setError] = useState(null);
  const filter = "all";
  // Removed undo/delete interactions for a cleaner experience

  const fetchHumeurs = async () => {
    try {
      const res = await getHumeurs();
      const sorted = [...res.data].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      setHumeurs(sorted);
    } catch (err) {
      console.error("Error fetching humeurs:", err);
      setError("Failed to load mood history.");
    }
  };

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      fetchHumeurs();
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const addHumeur = async () => {
    try {
      await createHumeur({ emotion, humeur_score: score, note });
      setNote("");
      setEmotion("moyen");
      setScore(3);
      fetchHumeurs();
    } catch (err) {
      console.error("Error adding humeur:", err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Failed to add mood entry.");
      }
    }
  };

  // Stats Logic
  const averageMood = humeurs.length > 0 
    ? (humeurs.reduce((acc, curr) => acc + curr.humeur_score, 0) / humeurs.length).toFixed(1) 
    : "N/A";
  
  const dominantEmotion = humeurs.length > 0
    ? Object.entries(humeurs.reduce((acc, curr) => {
        acc[curr.emotion] = (acc[curr.emotion] || 0) + 1;
        return acc;
      }, {})).sort((a, b) => b[1] - a[1])[0][0]
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
       {/* Page Header */}
       <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Mood Tracker
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your emotional well-being over time.
          </p>
        </div>
        
      </div>

      {/* Mood Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
           <h3 className="text-sm font-medium text-slate-500">Average Intensity</h3>
           <div className="mt-2 flex items-baseline gap-2">
             <span className="text-3xl font-bold text-slate-900 dark:text-white">{averageMood}</span>
             <span className="text-sm text-slate-500 dark:text-slate-400">/ 5.0</span>
           </div>
           <div className="mt-4 text-xs text-slate-400 dark:text-slate-500">
             Based on {humeurs.length} logs
           </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
           <h3 className="text-sm font-medium text-slate-500">Dominant Emotion</h3>
           <div className="mt-2 flex items-center gap-3">
             <div className={`p-2 rounded-full ${dominantEmotion ? EMOTIONS[dominantEmotion]?.bg : 'bg-slate-100 dark:bg-slate-700'}`}>
               <svg className={`w-8 h-8 ${dominantEmotion ? EMOTIONS[dominantEmotion]?.color : 'text-slate-400 dark:text-slate-300'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 {dominantEmotion ? (
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={EMOTIONS[dominantEmotion]?.path} />
                 ) : (
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                 )}
               </svg>
             </div>
             <div>
               <p className="text-xl font-bold text-slate-900 dark:text-white capitalize">
                 {dominantEmotion ? (EMOTIONS[dominantEmotion]?.label || dominantEmotion) : 'No Data'}
               </p>
             </div>
           </div>
        </div>

        <div className="bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-900 text-white flex flex-col justify-center text-center">
           <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Daily Wisdom</h3>
           <p className="text-slate-200 italic font-medium">"Feelings are visitors; let them come and go."</p>
           <p className="text-xs text-slate-500 mt-2">— Rumi</p>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Log Mood Section */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mb-8">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">How are you feeling right now?</h3>
        
        <div className="grid grid-cols-5 gap-4 mb-8">
          {Object.entries(EMOTIONS).map(([key, val], index) => (
            <button
              key={key}
              onClick={() => {
                setEmotion(key);
                setScore(index + 1);
              }}
              className={`flex flex-col items-center p-4 rounded-xl border transition-all ${
                emotion === key 
                  ? `${val.bg} ${val.border} ${val.ring} ring-2 ring-offset-2` 
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <svg className={`w-10 h-10 mb-3 ${val.color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={val.path} />
              </svg>
              <span className={`text-xs font-semibold ${emotion === key ? val.color : "text-slate-600 dark:text-slate-300"}`}>
                {val.label}
              </span>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Add a note (optional)</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What's on your mind?"
              className="block w-full rounded-lg border-slate-300 dark:border-slate-700 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-4 py-3 border min-h-[100px] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
            />
          </div>
          <div className="flex justify-end">
            <button
              onClick={addHumeur}
              className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-colors"
            >
              Log Mood
            </button>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-slate-900">Recent History</h3>
        {humeurs.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-lg border border-slate-200 border-dashed">
            <p className="text-slate-500">No mood logs yet.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {humeurs.filter((h) => filter === "all" || h.emotion === filter).map((h) => (
              <div key={h.id} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${EMOTIONS[h.emotion]?.bg || 'bg-slate-50 dark:bg-slate-700'}`}>
                  <svg className={`w-6 h-6 ${EMOTIONS[h.emotion]?.color || 'text-slate-400 dark:text-slate-300'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={EMOTIONS[h.emotion]?.path || "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"} />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white capitalize">
                      {EMOTIONS[h.emotion]?.label || h.emotion}
                    </h4>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(h.created_at).toLocaleDateString()}
                        </span>
                        {/* Delete button removed per request */}
                    </div>
                  </div>
                  {h.note && (
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{h.note}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
