// NoteMind Browser Extension - Background Service Worker

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'savePage') {
    savePage(request.data);
    sendResponse({ success: true });
  } else if (request.action === 'saveHighlight') {
    saveHighlight(request.data);
    sendResponse({ success: true });
  }
  return true;
});

function savePage(pageData) {
  chrome.storage.local.get(['pages'], (result) => {
    const pages = result.pages || [];
    pages.push(pageData);
    chrome.storage.local.set({ pages });
  });
}

function saveHighlight(highlightData) {
  chrome.storage.local.get(['highlights'], (result) => {
    const highlights = result.highlights || [];
    highlights.push(highlightData);
    chrome.storage.local.set({ highlights });
  });
}
