document.getElementById('scan-btn').addEventListener('click', async () => {
  const text = document.getElementById('text-input').value;

  if (!text) {
    document.getElementById('status').textContent = 'Please enter text';
    return;
  }

  document.getElementById('status').textContent = 'Scanning...';

  try {
    const response = await fetch('http://localhost:5000/api/analyze/text', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
      },
      body: JSON.stringify({ text })
    });

    if (response.ok) {
      const data = await response.json();
      showResult(data);
    } else {
      document.getElementById('status').textContent = 'Error scanning text';
    }
  } catch (error) {
    document.getElementById('status').textContent = 'Error: ' + error.message;
  }
});

function showResult(data) {
  const resultDiv = document.getElementById('result');
  const scoreDiv = document.getElementById('result-score');
  const levelDiv = document.getElementById('result-level');
  const textDiv = document.getElementById('result-text');

  scoreDiv.textContent = `Trust Score: ${data.trustScore}%`;
  levelDiv.textContent = `Risk Level: ${data.riskLevel}`;
  levelDiv.style.color = data.riskLevel === 'Safe' ? '#66bb6a' : data.riskLevel === 'Suspicious' ? '#ffa726' : '#ef5350';

  if (data.riskLevel === 'Safe') {
    textDiv.textContent = 'This content appears to be safe.';
  } else if (data.riskLevel === 'Suspicious') {
    textDiv.textContent = 'This content shows suspicious characteristics. Click skeptical.';
  } else {
    textDiv.textContent = '⚠️ HIGH RISK! Do not trust this content.';
  }

  resultDiv.style.display = 'block';
  document.getElementById('status').textContent = 'Scan complete';
}