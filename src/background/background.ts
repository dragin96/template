console.log('Chrome Extension Template: Background script загружен');

chrome.runtime.onInstalled.addListener((details) => {
  console.log('Chrome Extension Template установлен', details.reason);
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  console.log('Background получил сообщение:', message);
  
  sendResponse({ success: true, message: 'Сообщение получено' });
});
