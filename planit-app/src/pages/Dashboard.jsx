import { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../utils/translations';
import axios from 'axios';

const Dashboard = () => {
  const { lang } = useContext(AppContext);
  const t = translations[lang];
  
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get('https://dummyjson.com/quotes/random')
      .then(res => {
        setQuote(res.data.quote);
        setAuthor(res.data.author);
        setLoading(false);
      })
      .catch(err => {
        console.error("API Error:", err);
        setQuote("Error loading quote");
        setAuthor("");
        setLoading(false);
      });
  }, []);

  return (
    <div className="page-container">
      <h1>{t.welcome}</h1>
      
      <div className="quote-card">
        <h3>{t.dailyQuote}</h3>
        
        {loading ? (
          <p>...</p> 
        ) : (
          <>
            <p>"{quote}"</p>
            <span style={{ 
              display: 'block', 
              marginTop: '15px', 
              textAlign: 'right', 
              fontWeight: 'bold',
              color: 'var(--primary-color)',
              fontSize: '14px'
            }}>
              - {author}
            </span>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;