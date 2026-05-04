import React, { useState, useEffect } from 'react';
import cronstrue from 'cronstrue';
import { Clock, Copy, CheckCircle2 } from 'lucide-react';
import './App.css';

function App() {
  const [cron, setCron] = useState('* * * * *');
  const [translation, setTranslation] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      if (cron.trim() === '') {
        setTranslation('Enter a cron expression');
        setError('');
        return;
      }
      const desc = cronstrue.toString(cron, { throwExceptionOnParseError: true });
      setTranslation(desc);
      setError('');
    } catch (err: any) {
      setError('Invalid cron expression');
      setTranslation('');
    }
  }, [cron]);

  const handleCopy = () => {
    navigator.clipboard.writeText(cron);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const setPart = (index: number, value: string) => {
    const parts = cron.split(' ');
    // Ensure we have 5 parts
    while (parts.length < 5) parts.push('*');
    parts[index] = value || '*';
    setCron(parts.slice(0, 5).join(' '));
  };

  const getPart = (index: number) => {
    const parts = cron.split(' ');
    return parts[index] || '*';
  };

  return (
    <div className="app-container">
      <div className="card">
        <div className="header">
          <Clock className="icon" size={32} />
          <h1>CronCraft</h1>
        </div>
        <p className="subtitle">Visual Cron Expression Builder</p>

        <div className="cron-display">
          <input 
            type="text" 
            value={cron} 
            onChange={(e) => setCron(e.target.value)}
            className={`cron-input ${error ? 'input-error' : ''}`}
            placeholder="* * * * *"
          />
          <button className="copy-btn" onClick={handleCopy} title="Copy to clipboard">
            {copied ? <CheckCircle2 size={20} color="var(--success)"/> : <Copy size={20} />}
          </button>
        </div>

        <div className="translation-box">
          {error ? (
            <span className="error-text">{error}</span>
          ) : (
            <span className="success-text">"{translation}"</span>
          )}
        </div>

        <div className="builder-grid">
          <div className="builder-item">
            <label>Minute</label>
            <input type="text" value={getPart(0)} onChange={(e) => setPart(0, e.target.value)} />
            <span className="hint">0-59</span>
          </div>
          <div className="builder-item">
            <label>Hour</label>
            <input type="text" value={getPart(1)} onChange={(e) => setPart(1, e.target.value)} />
            <span className="hint">0-23</span>
          </div>
          <div className="builder-item">
            <label>Day (Month)</label>
            <input type="text" value={getPart(2)} onChange={(e) => setPart(2, e.target.value)} />
            <span className="hint">1-31</span>
          </div>
          <div className="builder-item">
            <label>Month</label>
            <input type="text" value={getPart(3)} onChange={(e) => setPart(3, e.target.value)} />
            <span className="hint">1-12</span>
          </div>
          <div className="builder-item">
            <label>Day (Week)</label>
            <input type="text" value={getPart(4)} onChange={(e) => setPart(4, e.target.value)} />
            <span className="hint">0-6 (0=Sun)</span>
          </div>
        </div>

        <div className="presets">
          <h3>Quick Presets</h3>
          <div className="preset-buttons">
            <button onClick={() => setCron('* * * * *')}>Every Minute</button>
            <button onClick={() => setCron('0 * * * *')}>Every Hour</button>
            <button onClick={() => setCron('0 0 * * *')}>Every Midnight</button>
            <button onClick={() => setCron('0 0 * * 0')}>Every Sunday</button>
            <button onClick={() => setCron('0 9 * * 1-5')}>Weekdays at 9 AM</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
