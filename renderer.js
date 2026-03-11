const goBtn = document.getElementById('goBtn');
const urlInput = document.getElementById('urlInput');
const webview = document.getElementById('webview');

const backBtn = document.getElementById('backBtn');
const forwardBtn = document.getElementById('forwardBtn');
const refreshBtn = document.getElementById('refreshBtn');

// Load URL
function loadURL() {
  let url = urlInput.value;
  if (!url.startsWith('http')) {
    url = 'https://' + url;
  }
  webview.src = url;
}

goBtn.addEventListener('click', loadURL);

// Press Enter in input
urlInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') {
    loadURL();
  }
});

// Navigation buttons
backBtn.addEventListener('click', () => {
  if (webview.canGoBack()) webview.goBack();
});

forwardBtn.addEventListener('click', () => {
  if (webview.canGoForward()) webview.goForward();
});

refreshBtn.addEventListener('click', () => {
  webview.reload();
});