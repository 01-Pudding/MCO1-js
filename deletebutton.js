const deleteBtn = document.getElementById('deleteBtn');
const itemCard = document.getElementById('itemCard');
const confirmModal = document.getElementById('confirmModal');
const confirmYes = document.getElementById('confirmYes');
const confirmNo = document.getElementById('confirmNo');
const undoBar = document.getElementById('undoBar');
const undoBtn = document.getElementById('undoBtn');

let undoTimer = null;

function openConfirm() {
  confirmModal.hidden = false;
}

function closeConfirm() {
  confirmModal.hidden = true;
}

async function deleteItem() {
  closeConfirm();

  // Hide the item right away (optimistic update)
  itemCard.hidden = true;
  undoBar.hidden = false;

  // Wait 5 seconds before really deleting, so the user can undo
  undoTimer = setTimeout(async () => {
    try {
      // Replace with your real backend endpoint
      const response = await fetch('/api/items/123', { method: 'DELETE' });
      if (!response.ok) throw new Error('Delete failed');
      itemCard.remove();
    } catch (err) {
      // Restore the item if the server request fails
      itemCard.hidden = false;
      alert('Could not delete the item. Please try again.');
    } finally {
      undoBar.hidden = true;
    }
  }, 5000);
}

function undoDelete() {
  clearTimeout(undoTimer);
  itemCard.hidden = false;
  undoBar.hidden = true;
}

deleteBtn.addEventListener('click', openConfirm);
confirmNo.addEventListener('click', closeConfirm);
confirmYes.addEventListener('click', deleteItem);
undoBtn.addEventListener('click', undoDelete);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeConfirm();
});