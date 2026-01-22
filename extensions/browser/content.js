// NoteMind Browser Extension - Content Script

let highlightMode = false;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'capture') {
    capturePage();
    sendResponse({ success: true });
  } else if (request.action === 'highlight') {
    toggleHighlightMode();
    sendResponse({ success: true });
  }
  return true;
});

function capturePage() {
  const pageData = {
    title: document.title,
    url: window.location.href,
    content: document.body.innerText,
    html: document.body.innerHTML,
    timestamp: Date.now(),
  };
  
  // 发送到后台脚本保存
  chrome.runtime.sendMessage({
    action: 'savePage',
    data: pageData,
  });
}

function toggleHighlightMode() {
  highlightMode = !highlightMode;
  
  if (highlightMode) {
    document.body.style.cursor = 'text';
    document.addEventListener('mouseup', handleTextSelection);
  } else {
    document.body.style.cursor = 'default';
    document.removeEventListener('mouseup', handleTextSelection);
  }
}

function handleTextSelection() {
  const selection = window.getSelection();
  if (selection && selection.toString().trim()) {
    const range = selection.getRangeAt(0);
    const highlight = document.createElement('mark');
    highlight.style.backgroundColor = 'yellow';
    highlight.style.cursor = 'pointer';
    
    try {
      range.surroundContents(highlight);
      highlight.addEventListener('click', () => {
        saveHighlight(highlight.textContent, window.location.href);
      });
    } catch (e) {
      console.error('Failed to highlight:', e);
    }
    
    selection.removeAllRanges();
  }
}

function saveHighlight(text, url) {
  const highlightData = {
    text,
    url,
    position: 0, // 简化实现
    timestamp: Date.now(),
  };
  
  chrome.runtime.sendMessage({
    action: 'saveHighlight',
    data: highlightData,
  });
}
