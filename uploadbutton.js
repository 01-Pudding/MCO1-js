const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');
const preview = document.getElementById('preview');
const progress = document.getElementById('progress');
const status = document.getElementById('status');

const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];

// Clicking the button opens the file picker
uploadBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) return;

  if (!ALLOWED.includes(file.type)) {
    return showStatus('Only JPG, PNG, GIF, or PDF files are allowed.', true);
  }
  if (file.size > MAX_SIZE) {
    return showStatus('File is too large (max 5 MB).', true);
  }

  // Preview images
  preview.innerHTML = '';
  if (file.type.startsWith('image/')) {
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.style.maxWidth = '200px';
    preview.appendChild(img);
  } else {
    preview.textContent = file.name;
  }

  uploadFile(file);
});

function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  const xhr = new XMLHttpRequest();
  // Replace with your real backend endpoint
  xhr.open('POST', '/api/upload');

  xhr.upload.addEventListener('progress', (e) => {
    if (e.lengthComputable) {
      progress.value = (e.loaded / e.total) * 100;
    }
  });

  xhr.addEventListener('load', () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      showStatus('Upload complete!');
    } else {
      showStatus('Upload failed.', true);
    }
    uploadBtn.disabled = false;
  });

  xhr.addEventListener('error', () => {
    showStatus('Network error.', true);
    uploadBtn.disabled = false;
  });

  uploadBtn.disabled = true;
  progress.value = 0;
  showStatus('Uploading...');
  xhr.send(formData);
}

function showStatus(text, isError = false) {
  status.textContent = text;
  status.style.color = isError ? '#dc2626' : '#16a34a';
}