// Background service worker for the extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('DeepShield extension installed');
});

chrome.contextMenus.create({
  id: 'scan-text',
  title: 'Scan with DeepShield',
  contexts: ['selection']
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'scan-text') {
    const selectedText = info.selectionText;
    chrome.tabs.sendMessage(tab.id, {
      type: 'SCAN_TEXT',
      text: selectedText
    });
  }
});