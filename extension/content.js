// Content script for webpage interaction
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'SCAN_TEXT') {
    scanText(request.text, sendResponse);
  }
});

async function scanText(text, callback) {
  try {
    const response = await fetch('http://localhost:5000/api/analyze/text', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text })
    });

    const data = await response.json();
    showWarning(data);
    callback({ success: true, data });
  } catch (error) {
    console.error('Error scanning text:', error);
    callback({ success: false, error: error.message });
  }
}

function showWarning(data) {
  const warning = document.createElement('div');
  warning.id = 'deepshield-warning';
  warning.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${data.riskLevel === 'Safe' ? '#66bb6a' : data.riskLevel === 'Suspicious' ? '#ffa726' : '#ef5350'};
    color: white;
    padding: 15px;
    border-radius: 8px;
    z-index: 10000;
    font-family: Arial, sans-serif;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  `;

  warning.innerHTML = `
    <strong>DeepShield Alert</strong><br>
    Trust Score: ${data.trustScore}%<br>
    Risk Level: ${data.riskLevel}
  `;

  document.body.appendChild(warning);

  setTimeout(() => {
    warning.remove();
  }, 5000);
}