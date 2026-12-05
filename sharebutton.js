const shareBtn = document.getElementById('shareBtn');
const shareStatus = document.getElementById('shareStatus');

const shareData = {
  title: document.title,
  text: 'Check this out!',
  url: window.location.href
};

function showShareStatus(text) {
  shareStatus.textContent = text;
  setTimeout(() => (shareStatus.textContent = ''), 2500);
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareData.url);
    showShareStatus('Link copied to clipboard!');
  } catch (err) {
    // Old-browser fallback
    const temp = document.createElement('input');
    temp.value = shareData.url;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    temp.remove();
    showShareStatus('Link copied!');
  }
}

shareBtn.addEventListener('click', async () => {
  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (err) {
      // AbortError means the user closed the share sheet, so ignore it
      if (err.name !== 'AbortError') showShareStatus('Could not share.');
    }
  } else {
    copyLink();
  }
});