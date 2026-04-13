import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('audio');
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('/api/history', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setHistory(res.data);
    } catch (error) {
      console.error('Failed to fetch history');
    }
  };

  const handleFileUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append(activeTab, file);

    try {
      const res = await axios.post(`/api/analyze/${activeTab}`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      navigate('/results', { state: res.data });
    } catch (error) {
      alert('Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const handleTextAnalysis = async () => {
    if (!text) return;
    setLoading(true);
    try {
      const res = await axios.post('/api/analyze/text', { text }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      navigate('/results', { state: res.data });
    } catch (error) {
      alert('Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">DeepShield Dashboard</h1>
        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Analyze Media</h2>
          <div className="mb-4">
            <div className="flex space-x-2 mb-4">
              {['audio', 'video', 'text'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded ${activeTab === tab ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            {activeTab !== 'text' ? (
              <div>
                <input
                  type="file"
                  accept={activeTab === 'audio' ? 'audio/*' : 'video/*'}
                  onChange={(e) => setFile(e.target.files[0])}
                  className="mb-4"
                />
                <button
                  onClick={handleFileUpload}
                  disabled={!file || loading}
                  className="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                  {loading ? 'Analyzing...' : 'Analyze'}
                </button>
              </div>
            ) : (
              <div>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Enter text to analyze"
                  className="w-full p-2 border rounded mb-4"
                  rows="4"
                />
                <button
                  onClick={handleTextAnalysis}
                  disabled={!text || loading}
                  className="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                  {loading ? 'Analyzing...' : 'Analyze'}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Recent Scans</h2>
          <div className="space-y-2">
            {history.slice(0, 5).map(scan => (
              <div key={scan._id} className="flex justify-between items-center p-2 border rounded">
                <div>
                  <p className="font-medium">{scan.type.toUpperCase()}</p>
                  <p className="text-sm text-gray-500">{new Date(scan.createdAt).toLocaleDateString()}</p>
                </div>
                <div className={`px-2 py-1 rounded text-white ${
                  scan.riskLevel === 'Safe' ? 'bg-green-500' :
                  scan.riskLevel === 'Suspicious' ? 'bg-yellow-500' : 'bg-red-500'
                }`}>
                  {scan.trustScore}%
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => navigate('/history')} className="mt-4 text-blue-500">View All History</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;