import { useLocation, useNavigate } from 'react-router-dom';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { trustScore, riskLevel, details } = location.state || {};

  if (!trustScore) return <div>No results available</div>;

  const getColor = (score) => {
    if (score >= 70) return 'text-green-500';
    if (score >= 40) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getBgColor = (score) => {
    if (score >= 70) return 'bg-green-500';
    if (score >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center mb-6">Analysis Results</h1>

        <div className="text-center mb-8">
          <div className={`inline-block w-32 h-32 rounded-full ${getBgColor(trustScore)} flex items-center justify-center text-white text-4xl font-bold mb-4`}>
            {trustScore}%
          </div>
          <h2 className={`text-2xl font-semibold ${getColor(trustScore)}`}>{riskLevel}</h2>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-4">Detailed Breakdown</h3>
          {details && (
            <div className="space-y-2">
              {details.audioScore !== undefined && (
                <div className="flex justify-between">
                  <span>Audio Score:</span>
                  <span className={getColor(details.audioScore)}>{details.audioScore}%</span>
                </div>
              )}
              {details.videoScore !== undefined && (
                <div className="flex justify-between">
                  <span>Video Score:</span>
                  <span className={getColor(details.videoScore)}>{details.videoScore}%</span>
                </div>
              )}
              {details.textScore !== undefined && (
                <div className="flex justify-between">
                  <span>Text Score:</span>
                  <span className={getColor(details.textScore)}>{details.textScore}%</span>
                </div>
              )}
              {details.metadataScore !== undefined && (
                <div className="flex justify-between">
                  <span>Metadata Score:</span>
                  <span className={getColor(details.metadataScore)}>{details.metadataScore}%</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="text-center">
          <p className="mb-4 text-gray-600">
            {riskLevel === 'Safe' ? 'This media appears to be trustworthy.' :
             riskLevel === 'Suspicious' ? 'This media shows some suspicious characteristics. Exercise caution.' :
             'This media shows high risk indicators. Do not trust this content.'}
          </p>
          <button onClick={() => navigate('/')} className="bg-blue-500 text-white px-6 py-2 rounded mr-4">
            Analyze Another
          </button>
          <button onClick={() => navigate('/history')} className="bg-gray-500 text-white px-6 py-2 rounded">
            View History
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;