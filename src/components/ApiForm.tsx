import React, { useState } from 'react';
import axios from 'axios';
import './ApiForm.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const ApiForm: React.FC = () => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [interval, setInterval] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await axios.post(`${API_BASE_URL}/api`, {
        name,
        url,
        interval,
      });
      setMessage('✅ API added successfully!');
      setName('');
      setUrl('');
      setInterval(1);
    } catch (error: any) {
      setMessage(`❌ Failed to add API: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
      // console.log("API added:", { name, url, interval });
    }
  };

  return (
    <div className="api-form-container">
      <h2>Add New API to Monitor</h2>
      <form onSubmit={handleSubmit} className="api-form">
        <div className="form-group">
          <label htmlFor="name">API Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., My Production API"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="url">API URL</label>
          <input
            type="url"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://api.example.com/health"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="interval">Check Interval (minutes)</label>
          <input
            type="number"
            id="interval"
            value={interval}
            onChange={(e) => setInterval(parseInt(e.target.value))}
            min={1}
            max={60}
            required
          />
          <small>Default: 1 minute (runs every minute via cron)</small>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add API'}
        </button>
      </form>

      {message && <div className="message">{message}</div>}
    </div>
  );
};

export default ApiForm;
