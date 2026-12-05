const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const results = document.getElementById('results');
const noResults = document.getElementById('noResults');

const items = Array.from(results.querySelectorAll('li'));
const originalText = items.map((li) => li.textContent);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function runSearch() {
  const query = searchInput.value.trim();
  const regex = query ? new RegExp(`(${escapeRegex(query)})`, 'gi') : null;
  let matches = 0;

  items.forEach((li, i) => {
    const text = originalText[i];

    if (!regex || regex.test(text)) {
      li.hidden = false;
      matches++;
      // Highlight the matching part (reset lastIndex because of the g flag)
      regex && (regex.lastIndex = 0);
      li.innerHTML = regex
        ? text.replace(regex, '<mark>$1</mark>')
        : text;
    } else {
      li.hidden = true;
    }
  });

  noResults.hidden = matches > 0;
  clearBtn.hidden = !query;
}

searchBtn.addEventListener('click', runSearch);
searchInput.addEventListener('input', runSearch); // live search as you type
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') runSearch();
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  runSearch();
  searchInput.focus();
});