/* Add notebook-specific source and cloud-editor links beside MyST's source actions. */
(() => {
  const owner = 'hungpq7';
  const repository = 'data-science';
  const branch = 'main';
  const editPrefix = `https://github.com/${owner}/${repository}/edit/${branch}/`;

  function updateButtons() {
    // MyST's existing edit link already contains the exact notebook source path.
    const edit = Array.from(document.querySelectorAll('a[href]')).find(
      link => link.href.startsWith(editPrefix) && link.href.toLowerCase().endsWith('.ipynb')
    );
    const existing = document.querySelector('[data-notebook-links]');
    if (!edit) {
      existing?.remove();
      return;
    }
    const file = edit.href.slice(editPrefix.length);
    if (!file.startsWith('content/') || file.split('/').includes('..')) {
      existing?.remove();
      return;
    }

    const github = `https://github.com/${owner}/${repository}/blob/${branch}/${file}`;
    const links = [
      ['Colab', `https://colab.research.google.com/github/${owner}/${repository}/blob/${branch}/${file}`],
      ['Deepnote', `https://deepnote.com/launch?url=${encodeURIComponent(github)}`],
      ['Raw GitHub', `https://raw.githubusercontent.com/${owner}/${repository}/${branch}/${file}`],
    ];
    let group = existing;
    if (!group) {
      group = document.createElement('span');
      group.className = 'notebook-source-links';
      group.dataset.notebookLinks = '';
    }
    if (group.dataset.notebookSource !== file) {
      group.replaceChildren();
      for (const [label, url] of links) {
        const link = document.createElement('a');
        link.textContent = label;
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        group.append(link);
      }
      group.dataset.notebookSource = file;
    }
    // Place after the native "Edit This Page" action without modifying it.
    const action = edit.closest('a');
    if (group.previousElementSibling !== action) action.after(group);
  }

  function start() {
    let timer;
    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(updateButtons, 100);
    };
    const observer = new MutationObserver(records => {
      if (records.some(({ target, addedNodes, removedNodes }) => {
        const element = target.nodeType === Node.ELEMENT_NODE ? target : target.parentElement;
        return !element?.closest('[data-notebook-links]') &&
          ([...addedNodes, ...removedNodes].some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches?.('a[href], main, article') || node.querySelector?.('a[href*="/edit/"]'))
          ) || element?.closest('a[href*="/edit/"]'));
      })) schedule();
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    window.addEventListener('popstate', schedule);
    updateButtons();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
