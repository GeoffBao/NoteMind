// NoteMind Browser Extension - Popup Script

document.getElementById('capture').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  chrome.tabs.sendMessage(tab.id, { action: 'capture' }, (response) => {
    if (response && response.success) {
      alert('页面已捕获！');
    }
  });
});

document.getElementById('highlight').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  chrome.tabs.sendMessage(tab.id, { action: 'highlight' }, (response) => {
    if (response && response.success) {
      alert('高亮模式已激活，选择文本即可高亮');
    }
  });
});

document.getElementById('save').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  const pageData = {
    url: tab.url,
    title: tab.title,
    timestamp: Date.now(),
  };
  
  chrome.storage.local.get(['readLater'], (result) => {
    const readLater = result.readLater || [];
    readLater.push(pageData);
    chrome.storage.local.set({ readLater });
    alert('已保存到稍后读');
  });
});
