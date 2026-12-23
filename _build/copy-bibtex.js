// Keep the entry readable and selectable even when clipboard access is unavailable.
const copyButton = document.getElementById('copy-bibtex');
const label = copyButton.textContent;
const entry = document.getElementById('bibtex-entry');
const feedback = document.getElementById('copy-status');
let clearFeedback;
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  clearTimeout(clearFeedback);
  try {
    await navigator.clipboard.writeText(entry.textContent);
    copyButton.textContent = 'Copied!';
    feedback.classList.add('sr');
    feedback.textContent = 'Copied to clipboard.';
    clearFeedback = setTimeout(() => {
      copyButton.textContent = label;
      feedback.textContent = '';
    }, 2500);
  } catch {
    copyButton.textContent = label;
    feedback.classList.remove('sr');
    entry.closest('details').open = true;
    window.getSelection().selectAllChildren(entry);
    feedback.textContent = 'Clipboard access is unavailable. Use Copy on the selected text.';
  }
});
