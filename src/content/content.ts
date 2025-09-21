console.log('Chrome Extension Template: Content script загружен на странице:', window.location.href);

function init() {
  console.log('Content script инициализирован');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  console.log('Content script получил сообщение:', message);
  
  sendResponse({ success: true, message: 'Content script отвечает' });
});
