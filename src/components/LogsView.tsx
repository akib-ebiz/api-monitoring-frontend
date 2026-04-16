import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './LogsView.css';

interface Log {
  _id: string;
  apiId: {
    _id: string;
    name: string;
    url: string;
  };
  status: 'success' | 'fail';
  responseTime: number;
  statusCode?: number;
  errorMessage?: string;
  timestamp: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const LogsView: React.FC = () => {
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'success' | 'fail'>('all');

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/logs`);
      setLogs(response.data);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = logs.filter((log) => {
    if (filter === 'all') return true;
    return log.status === filter;
  });

  if (loading) return <div className="loading">Loading logs...</div>;

  return (
    <div className="logs-view">
      <h2>API Check Logs</h2>

      <div className="filter-bar">
        <label>Filter:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value as any)}>
          <option value="all">All</option>
          <option value="success">Success Only</option>
          <option value="fail">Failed Only</option>
        </select>
        <span className="log-count">({filteredLogs.length} logs)</span>
      </div>

      <div className="logs-table-container">
        <table className="logs-table">
          <thead>
            <tr>
              <th>API Name</th>
              <th>Status</th>
              <th>Response Time</th>
              <th>Status Code</th>
              <th>Timestamp</th>
              <th>Error</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.slice(0, 100).map((log) => (
              <tr key={log._id} className={log.status}>
                <td>
                  <strong>{log.apiId?.name || 'Unknown'}</strong>
                  <br />
                  <small>{log.apiId?.url || 'Unknown URL'}</small>
                </td>
                <td>
                  <span className={`status-badge ${log.status}`}>
                    {log.status === 'success' ? '🟢' : '🔴'} {log.status.toUpperCase()}
                  </span>
                </td>
                <td>{log.responseTime}ms</td>
                <td>{log.statusCode || '-'}</td>
                <td>{new Date(log.timestamp).toLocaleString()}</td>
                <td className="error-message">{log.errorMessage || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredLogs.length === 0 && <p className="no-data">No logs found.</p>}
    </div>
  );
};

export default LogsView;
