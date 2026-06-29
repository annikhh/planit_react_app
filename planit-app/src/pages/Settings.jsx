import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../utils/translations';
import { Moon, Sun } from 'lucide-react';

const Settings = () => {
  const { theme, toggleTheme, lang, setLang } = useContext(AppContext);
  const t = translations[lang];

  return (
    <div className="page-container">
      <h1>{t.settings}</h1>
      <div className="settings-section">
        <h3>{t.language}</h3>
        <div className="btn-group">
          <button className={lang === 'ka' ? 'active' : ''} onClick={() => setLang('ka')}>ქართული</button>
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>English</button>
        </div>
      </div>
      <div className="settings-section">
        <h3>{t.theme}</h3>
        <button onClick={toggleTheme} className="theme-toggle-btn">
          {theme === 'light' ? <><Moon size={18}/> {t.darkMode}</> : <><Sun size={18}/> {t.lightMode}</>}
        </button>
      </div>
    </div>
  );
};

export default Settings;