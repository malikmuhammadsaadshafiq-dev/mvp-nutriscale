chrome.runtime.onInstalled.addListener(() => {
  console.log('NutriScale installed successfully');
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getData') {
    sendResponse({ status: 'success', timestamp: new Date().toISOString() });
  }
  return true;
});