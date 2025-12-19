import { useState } from 'react';

export default function Help() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState({ type: null, text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, text: '' });

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all fields.' });
      return;
    }

    try {
      await new Promise((r) => setTimeout(r, 500));
      setStatus({ type: 'success', text: 'Your message has been sent. We will get back to you soon.' });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus({ type: 'error', text: 'Failed to send message. Please try again.' });
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Help & Support</h1>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 mb-8">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">How do I turn on dark mode?</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Go to Settings and toggle Dark Mode.</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Where can I see my progress?</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Visit the Insights page to view mood averages and habit completion.</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">How do announcements work?</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Admins may post news. You can read them on Announcements and Dashboard.</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Contact Us</h2>
        {status.type && (
          <div className={`mb-4 p-3 rounded-lg text-sm ${status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800' : 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800'}`}>
            {status.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-200 px-4 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-200 px-4 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-200 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-colors">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
