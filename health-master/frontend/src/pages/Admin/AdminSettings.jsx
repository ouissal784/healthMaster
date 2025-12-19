import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

export default function AdminSettings() {
  const [settings, setSettings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Define available settings keys if they don't exist
  const defaultSettings = [
    { key: 'site_name', value: 'HealthMaster', description: 'The name of the application displayed in the navbar.' },
    { key: 'primary_color', value: '#4f46e5', description: 'Primary theme color (Hex code).' },
    { key: 'announcement_banner', value: '', description: 'Text to display at the top of the user dashboard (leave empty to hide).' }
  ];

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await api.get('/admin/settings');
      let fetchedSettings = response.data;
      
      // Merge with defaults if keys are missing
      const merged = defaultSettings.map(def => {
        const existing = fetchedSettings.find(s => s.key === def.key);
        return existing || def;
      });
      
      setSettings(merged);
    } catch (error) {
      console.error("Failed to fetch settings", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key, value) => {
    setSettings(settings.map(s => s.key === key ? { ...s, value } : s));
  };

  const handleSave = async () => {
    try {
      await api.post('/admin/settings', { settings });
      setMessage('Settings saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error("Failed to save settings", error);
      setMessage('Failed to save settings.');
    }
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">{t('settings')}</h1>

      {message && (
        <div className={`p-4 rounded-lg mb-6 ${message.includes('success') ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
          {message}
        </div>
      )}

      <div className="space-y-6">
        {/* Appearance & Preferences */}
        <section className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{t('appearance')} & {t('language')}</h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-700">
              <div>
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">{t('darkMode')}</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">Switch between light and dark themes</span>
              </div>
              <button
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${theme === 'dark' ? 'bg-blue-600' : 'bg-slate-200'}`}
              >
                <span
                  className={`${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-700">
              <div>
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">{t('language')}</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">Select your preferred language</span>
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="block w-32 rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">{t('activeNotifications')}</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">{t('enableNotifications')}</span>
              </div>
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${notificationsEnabled ? 'bg-blue-600' : 'bg-slate-200'}`}
              >
                <span
                  className={`${notificationsEnabled ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Site Settings */}
        <section className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{t('siteSettings')}</h2>
          <div className="space-y-6">
            {settings.map((setting) => (
              <div key={setting.key} className="pb-6 border-b border-slate-100 dark:border-slate-700 last:border-0 last:pb-0">
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-1 capitalize">
                  {setting.key.replace(/_/g, ' ')}
                </label>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{setting.description}</p>
                
                {setting.key === 'primary_color' ? (
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={setting.value}
                      onChange={(e) => handleChange(setting.key, e.target.value)}
                      className="h-10 w-20 rounded cursor-pointer border border-slate-300 dark:border-slate-600"
                    />
                    <input
                      type="text"
                      value={setting.value}
                      onChange={(e) => handleChange(setting.key, e.target.value)}
                      className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-32 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>
                ) : (
                  <input
                    type="text"
                    value={setting.value || ''}
                    onChange={(e) => handleChange(setting.key, e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  />
                )}
              </div>
            ))}

            <div className="pt-6">
              <button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-sm w-full sm:w-auto"
              >
                Save Changes
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}