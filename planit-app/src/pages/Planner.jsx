import { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../utils/translations';
import { Trash2, Plus, Clock, CheckCircle, Circle, AlertCircle, X, Edit2, Check, RotateCcw, CalendarPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Planner = () => {
  const { lang } = useContext(AppContext);
  const t = translations[lang];

  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('myTasks')) || []);
  
  const [showForm, setShowForm] = useState(false);

  const [inputValue, setInputValue] = useState('');
  const [inputTime, setInputTime] = useState('');
  
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [editTime, setEditTime] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => localStorage.setItem('myTasks', JSON.stringify(tasks)), [tasks]);

  const handleSaveTask = (e) => {
    e.preventDefault();

    if (!inputValue.trim() || !inputTime) {
      setErrorMsg(t.errorBoth);
      setShowModal(true);
      return;
    }

    const newTask = {
      id: Date.now(),
      text: inputValue,
      time: inputTime,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInputValue('');
    setInputTime('');
    setShowForm(false); 
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditValue(task.text);
    setEditTime(task.time);
  };

  const saveEdit = (id) => {
    if (!editValue.trim() || !editTime) return;
    setTasks(tasks.map(task => task.id === id ? { ...task, text: editValue, time: editTime } : task));
    setEditingId(null);
  };

  return (
    <div className="planner-container">
      <h2>{t.myPlans}</h2>

      {!showForm && (
        <motion.button 
          className="open-form-btn"
          onClick={() => setShowForm(true)}
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
        >
          <CalendarPlus size={20} /> {t.addTask}
        </motion.button>
      )}

      <AnimatePresence>
        {showForm && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleSaveTask} 
            className="planner-form-expanded"
          >
            <div className="form-header">
              <h4>{t.addTask}</h4>
              <button type="button" onClick={() => setShowForm(false)} className="close-btn">
                <X size={18} />
              </button>
            </div>
            
            <input 
              value={inputValue} 
              onChange={(e) => setInputValue(e.target.value)} 
              placeholder={t.activity} 
              className="task-input" 
            />
            <input 
              type="time" 
              value={inputTime} 
              onChange={(e) => setInputTime(e.target.value)} 
              className="time-input" 
            />
            
            <button type="submit" className="submit-task-btn">
              {t.save}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="task-list">
        <AnimatePresence>
          {tasks.sort((a, b) => a.time.localeCompare(b.time)).map(task => (
            <motion.div key={task.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-info">
                <div onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))} style={{cursor:'pointer'}}>
                  {task.completed ? <CheckCircle color="#4CAF50" /> : <Circle color="#888" />}
                </div>
                {editingId === task.id ? (
                  <div className="edit-mode-container">
                    <input className="edit-input" value={editValue} onChange={(e) => setEditValue(e.target.value)} />
                    <input className="edit-time-input" type="time" value={editTime} onChange={(e) => setEditTime(e.target.value)} />
                  </div>
                ) : (
                  <div className="text-wrapper">
                    <span className="task-text">{task.text}</span>
                    <span className="task-time"><Clock size={12} /> {task.time}</span>
                  </div>
                )}
              </div>
              <div className="task-actions">
                {editingId === task.id ? (
                  <>
                    <button onClick={() => saveEdit(task.id)} className="save-btn"><Check size={20}/></button>
                    <button onClick={() => setEditingId(null)} className="cancel-btn"><RotateCcw size={18}/></button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(task)} className="edit-btn"><Edit2 size={18}/></button>
                    <button onClick={() => setTasks(tasks.filter(t => t.id !== task.id))} className="delete-btn"><Trash2 size={18}/></button>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {tasks.length === 0 && !showForm && (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '20px' }}>{t.noTasks}</p>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="modal-content" onClick={e => e.stopPropagation()}>
              <AlertCircle color="#ff4444" size={40} style={{margin:'0 auto'}} />
              <p style={{margin: '20px 0'}}>{errorMsg}</p>
              <button className="modal-ok-btn" onClick={() => setShowModal(false)}>{t.ok}</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Planner;