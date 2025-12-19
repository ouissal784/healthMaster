import { useEffect, useMemo, useState } from "react";
import { getHumeurs } from "../api/axios";

export default function Assistant() {
  const [moods, setMoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getHumeurs();
        const data = Array.isArray(res.data) ? res.data : [];
        const sorted = [...data].sort((a, b) => {
          const da = new Date(a.created_at || a.date || 0).getTime();
          const db = new Date(b.created_at || b.date || 0).getTime();
          return db - da;
        });
        setMoods(sorted);
      } catch {
        setMoods([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const latestMood = moods[0] || null;

  const questions = useMemo(
    () => [
      { id: "feeling", text: "How are you feeling right now?", type: "choice", options: ["great", "good", "okay", "low", "very low"] },
      { id: "stress", text: "What is your stress level?", type: "scale", options: ["1", "2", "3", "4", "5"] },
      { id: "energy", text: "What is your energy level?", type: "scale", options: ["1", "2", "3", "4", "5"] },
      { id: "social", text: "How connected do you feel to others?", type: "choice", options: ["connected", "neutral", "lonely"] },
      { id: "focus", text: "How is your ability to focus today?", type: "choice", options: ["sharp", "distracted", "foggy"] },
    ],
    []
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checkInDone, setCheckInDone] = useState(false);

  const selectAnswer = (qid, value) => {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setCheckInDone(true);
    }
  };

  const restartCheckIn = () => {
    setAnswers({});
    setCurrentIndex(0);
    setCheckInDone(false);
  };

  const baseSuggestions = useMemo(() => {
    const list = [];
    const moodValue = typeof latestMood?.value === "string" ? latestMood.value : null;
    const feeling = answers.feeling;
    const stress = Number(answers.stress || 0);
    const energy = Number(answers.energy || 0);

    if (moodValue) {
      if (moodValue.includes("sad") || moodValue.includes("low")) {
        list.push("10-minute mindful breathing", "Write 3 good things in journal", "Short walk outside");
      }
      if (moodValue.includes("anxious")) {
        list.push("4-7-8 breathing", "Progressive muscle relaxation", "Guided meditation 10 minutes");
      }
      if (moodValue.includes("angry")) {
        list.push("Box breathing 5 minutes", "Slow stretching routine", "Reflective journaling before reacting");
      }
      if (moodValue.includes("happy") || moodValue.includes("joy")) {
        list.push("Share gratitude with a friend", "Plan a small reward", "Keep habit streak going");
      }
    }

    if (feeling === "low" || feeling === "very low") {
      list.push("Light movement for 15 minutes", "Drink water and eat a snack", "Text someone you trust");
    } else if (feeling === "great" || feeling === "good") {
      list.push("Try a new habit challenge", "Cook a healthy meal", "Learn something new for 20 minutes");
    }

    if (stress >= 4) {
      list.push("Guided breathing 8 minutes", "Write worries then reframe", "Limit notifications for 1 hour");
    }
    if (energy <= 2) {
      list.push("Power nap 20 minutes", "Gentle stretching", "Hydrate and have a light meal");
    }

    const unique = Array.from(new Set(list));
    return unique.slice(0, 8);
  }, [latestMood, answers]);

  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! I’m here for you. How are you feeling today?" },
  ]);
  const [input, setInput] = useState("");

  const respond = (text) => {
    const t = text.toLowerCase();
    
    // Greeting
    if (t.match(/\b(hi|hello|hey|greetings|hola)\b/)) {
        return "Hello! I'm here to listen and support you. How has your day been so far?";
    }

    // Crisis / Serious distress
    if (t.match(/\b(suicid|kill|hurt myself|die|end it)\b/)) {
        return "I'm very concerned to hear you're feeling this way. Please reach out to a professional or a crisis hotline immediately. You are not alone and there is help available.";
    }

    // Anxiety & Panic
    if (t.includes("anxious") || t.includes("anxiety") || t.includes("panic") || t.includes("scared") || t.includes("fear")) {
        return "It sounds like you're carrying a heavy load right now. Have you tried the 5-4-3-2-1 grounding technique? Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, and 1 you taste. Would you like to try that together?";
    }

    // Sadness & Depression
    if (t.includes("sad") || t.includes("down") || t.includes("depress") || t.includes("cry") || t.includes("lonely") || t.includes("alone")) {
        return "I'm sorry you're going through this. Loneliness and sadness can feel overwhelming. Remember to be gentle with yourself. Have you eaten or had some water today? Sometimes small acts of self-care can help shift the energy.";
    }

    // Anger & Frustration
    if (t.includes("angry") || t.includes("mad") || t.includes("frustrat") || t.includes("hate") || t.includes("rage")) {
        return "It's completely valid to feel angry. It's an energy that needs to move. Try clenching your fists tight for 5 seconds and then releasing them. Or take 3 deep 'box breaths' (in for 4, hold for 4, out for 4). What triggered this feeling?";
    }

    // Fatigue & Sleep
    if (t.includes("tired") || t.includes("exhaust") || t.includes("sleep") || t.includes("insomnia") || t.includes("awake")) {
        return "Rest is so important, yet often so hard to get. If you can't sleep, try a non-sleep deep rest (NSDR) practice or simply lying down with your eyes closed. What's one thing you can take off your plate for today?";
    }
    
    // Motivation & Focus
    if (t.includes("motivat") || t.includes("focus") || t.includes("stuck") || t.includes("procrastinat") || t.includes("lazy")) {
        return "Feeling stuck is frustrating. Try the '5-minute rule': commit to doing the task for just 5 minutes. Often, starting is the hardest part. What's the smallest step you can take right now?";
    }

    // Positive/Happy
    if (t.includes("happy") || t.includes("good") || t.includes("great") || t.includes("excited") || t.includes("wonderful")) {
        return "I'm so glad to hear that! It's wonderful to celebrate these moments. What's the best part of your day so far?";
    }

    // Gratitude
    if (t.includes("thank") || t.includes("gratitude") || t.includes("grateful")) {
        return "You're very welcome. Practicing gratitude is a powerful habit. Is there anything else you're grateful for today?";
    }

    // Default / General fallback with open-ended questions
    const fallbacks = [
        "I'm listening. Could you tell me more about that?",
        "That sounds important. How does that make you feel in your body?",
        "Thank you for sharing. What do you think you need most right now?",
        "I'm here for you. Is there something specific you'd like to work through or vent about?",
        "I hear you. Sometimes just putting feelings into words helps. What else is on your mind?"
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input.trim() };
    const botMsg = { sender: "bot", text: respond(input.trim()) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Wellbeing Assistant</h1>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Daily Check-In</h2>
          {!loading && latestMood && (
            <span className="text-sm text-slate-600">Latest mood: {String(latestMood.value).replace("_", " ")}</span>
          )}
        </div>
        <div className="p-6">
          {!checkInDone ? (
            <div className="space-y-4">
              <p className="text-slate-800 font-medium">{questions[currentIndex].text}</p>
              <div className="flex flex-wrap gap-2">
                {questions[currentIndex].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => selectAnswer(questions[currentIndex].id, opt)}
                    className={`px-4 py-2 rounded-lg border ${
                      answers[questions[currentIndex].id] === opt
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <div className="flex justify-end">
                <button
                  onClick={nextQuestion}
                  className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800"
                >
                  Next
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-slate-700">Thanks for checking in. Here are tailored suggestions for you today:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {baseSuggestions.length > 0 ? (
                  baseSuggestions.map((s, i) => (
                    <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">
                      {s}
                    </div>
                  ))
                ) : (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">
                    Take a deep breath, write one gratitude, and go for a short walk.
                  </div>
                )}
              </div>
              <div className="flex justify-end">
                <button
                  onClick={restartCheckIn}
                  className="px-5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-semibold hover:bg-slate-50"
                >
                  Restart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">Emotional Support Chatbot</h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="h-64 overflow-y-auto border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="space-y-3">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`max-w-[80%] px-3 py-2 rounded-lg ${
                    m.sender === "bot"
                      ? "bg-slate-200 text-slate-800"
                      : "bg-slate-900 text-white ml-auto"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Share what’s on your mind..."
              className="flex-1 px-4 py-2 border border-slate-300 rounded-lg"
            />
            <button
              onClick={sendMessage}
              className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800"
            >
              Send
            </button>
          </div>
        </div>
      </div>


    </div>
  );
}
