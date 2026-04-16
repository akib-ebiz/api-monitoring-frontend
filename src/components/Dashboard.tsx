import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Dashboard.css';

interface Api {
  _id: string;
  name: string;
  url: string;
  isActive: boolean;
}

interface Log {
  _id: string;
  apiId: string;
  status: 'success' | 'fail';
  responseTime: number;
  statusCode?: number;
  timestamp: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const Dashboard: React.FC = () => {
  const [apis, setApis] = useState<Api[]>([]);
  const [latestLogs, setLatestLogs] = useState<Record<string, Log>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApis();
    const interval = setInterval(fetchApis, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const fetchApis = async () => {
    try {
      const apisResponse = await axios.get(`${API_BASE_URL}/api`);
      setApis(apisResponse.data);

      const logsResponse = await axios.get(`${API_BASE_URL}/logs`);
      const logsMap: Record<string, Log> = {};
      logsResponse.data.forEach((log: Log) => {
        if (!logsMap[log.apiId] || new Date(log.timestamp) > new Date(logsMap[log.apiId].timestamp)) {
          logsMap[log.apiId] = log;
        }
      });
      setLatestLogs(logsMap);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckNow = async (apiId: string) => {
    try {
      await axios.post(`${API_BASE_URL}/monitor/check/${apiId}`);
      fetchApis();
    } catch (error) {
      console.error('Failed to check API:', error);
    }
  };

  const handleDelete = async (apiId: string) => {
    if (!window.confirm('Are you sure you want to delete this API?')) return;
    try {
      await axios.delete(`${API_BASE_URL}/api/${apiId}`);
      fetchApis();
    } catch (error) {
      console.error('Failed to delete API:', error);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard">
      <h2>API Status Dashboard</h2>
      <div className="api-grid">
        {apis.map((api) => {
          const log = latestLogs[api._id];
          return (
            <div key={api._id} className={`api-card ${log?.status || 'unknown'}`}>
              <div className="api-header">
                <h3>{api.name}</h3>
                <span className={`status-badge ${log?.status || 'unknown'}`}>
                  {log?.status === 'success' ? '🟢 UP' : log?.status === 'fail' ? '🔴 DOWN' : '⚪ UNKNOWN'}
                </span>
              </div>
              <p className="api-url">{api.url}</p>
              {log && (
                <div className="api-stats">
                  <p>Response Time: <strong>{log.responseTime}ms</strong></p>
                  {log.statusCode && <p>Status Code: <strong>{log.statusCode}</strong></p>}
                  <p>Last Checked: <strong>{new Date(log.timestamp).toLocaleString()}</strong></p>
                </div>
              )}
              <div className="api-actions">
                <button onClick={() => handleCheckNow(api._id)}>Check Now</button>
                <button className="delete" onClick={() => handleDelete(api._id)}>Delete</button>
              </div>
            </div>
          );
        })}
      </div>
      {apis.length === 0 && <p className="no-data">No APIs configured yet. Add one from the "Add API" tab.</p>}
    </div>
  );
};

export default Dashboard;
