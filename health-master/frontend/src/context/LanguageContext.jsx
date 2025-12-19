import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key) => {
    const translations = {
      en: {
        settings: 'Settings',
        appearance: 'Appearance',
        darkMode: 'Dark Mode',
        lightMode: 'Light Mode',
        language: 'Language',
        notifications: 'Notifications',
        activeNotifications: 'Active Notifications',
        enableNotifications: 'Enable push notifications',
        dashboard: 'Dashboard',
        users: 'Manage Users',
        news: 'Manage News',
        logout: 'Sign Out',
        siteSettings: 'Site Settings',
        welcome: 'Welcome back',
        adminPanel: 'Admin Panel',
        healthMaster: 'HealthMaster'
      },
      fr: {
        settings: 'Paramètres',
        appearance: 'Apparence',
        darkMode: 'Mode Sombre',
        lightMode: 'Mode Clair',
        language: 'Langue',
        notifications: 'Notifications',
        activeNotifications: 'Notifications Actives',
        enableNotifications: 'Activer les notifications push',
        dashboard: 'Tableau de bord',
        users: 'Gérer les utilisateurs',
        news: 'Gérer les actualités',
        logout: 'Déconnexion',
        siteSettings: 'Paramètres du site',
        welcome: 'Bon retour',
        adminPanel: 'Panneau Admin',
        healthMaster: 'MaîtreSanté'
      }
    };
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
