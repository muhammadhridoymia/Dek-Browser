const goBtn = document.getElementById('goBtn');
const urlInput = document.getElementById('urlInput');
const webview = document.getElementById('webview');

goBtn.addEventListener('click', () => {
  let url = urlInput.value;
  if (!url.startsWith('http')) {
    url = 'https://' + url;
  }
  webview.src = url;
});