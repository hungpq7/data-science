/* Add notebook-specific source and cloud-editor links beside MyST's source actions. */
(() => {
  const owner = 'hungpq7';
  const repository = 'data-science';
  const branch = 'main';
  const editPrefix = `https://github.com/${owner}/${repository}/edit/${branch}/`;

  function updateButtons() {
    // MyST's existing edit link already contains the exact notebook source path.
    const edit = Array.from(document.querySelectorAll('a[href]')).find(
      link => link.href.startsWith(editPrefix) && /\.(ipynb|md)$/i.test(new URL(link.href).pathname)
    );
    const existing = document.querySelector('[data-notebook-links]');
    if (!edit) {
      existing?.remove();
      return;
    }
    const file = edit.href.slice(editPrefix.length);
    if (file.split('/').includes('..')) {
      existing?.remove();
      return;
    }

    const github = `https://github.com/${owner}/${repository}/blob/${branch}/${file}`;
    const links = [
      ['Colab', `https://colab.research.google.com/github/${owner}/${repository}/blob/${branch}/${file}`],
      ['Deepnote', `https://deepnote.com/launch?url=${encodeURIComponent(github)}`],
      ['NBViewer', `https://nbviewer.org/github/${owner}/${repository}/blob/${branch}/${file}`],
      ['GitHub', github],
    ];
    if (!/\.ipynb$/i.test(file)) links.splice(0, 3);
    const icons = { Colab: 'googlecolab', Deepnote: 'deepnote', NBViewer: 'jupyter', GitHub: 'github' };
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
        const icon = document.createElement('img');
        icon.src = `https://cdn.simpleicons.org/${icons[label]}`;
        icon.alt = '';
        icon.className = `source-icon source-icon-${icons[label]}`;
        link.append(icon, document.createTextNode(label));
        link.setAttribute('aria-label', label);
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        group.append(link);
      }
      group.dataset.notebookSource = file;
    }
    const frontmatter = document.querySelector('main article .myst-fm-block');
    const title = frontmatter?.querySelector('.myst-fm-block-title');
    if (!title) return;
    let row = frontmatter.querySelector('.article-meta-row');
    if (!row) {
      row = document.createElement('div');
      row.className = 'article-meta-row';
      title.before(row);
    }
    Object.assign(row.style, { display: 'flex', flexDirection: 'row', alignItems: 'center', flexWrap: 'nowrap', width: '100%', gap: '0', overflowX: 'auto' });
    if (group.parentElement !== row) row.append(group);
    Object.assign(group.style, { marginLeft: 'auto', flexShrink: '0', flexWrap: 'nowrap' });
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
