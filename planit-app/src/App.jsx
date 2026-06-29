import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from './context/AppContext';
import { translations } from './utils/translations';
import Dashboard from './pages/Dashboard';
import Planner from './pages/Planner';
import Settings from './pages/Settings';
import './styles/main.scss';

function App() {
  const { lang } = useContext(AppContext);
  const t = translations[lang];

  return (
    <Router>
      <nav>
        <Link to="/">{t.home}</Link>
        <Link to="/planner">{t.planner}</Link>
        <Link to="/settings">{t.settings}</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Router>
  );
}

export default App;