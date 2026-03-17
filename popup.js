// Popup script
document.addEventListener('DOMContentLoaded', () => {
  // Query the active tab and send a message
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'getStatus' }, (response) => {
        if (chrome.runtime.lastError) {
          console.log('Extension loaded but waiting for page refresh');
        } else {
          console.log('Extension status:', response);
        }
      });
    }
  });
});
