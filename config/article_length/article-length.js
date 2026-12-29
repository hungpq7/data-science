/* Estimate A4-equivalent pages from the rendered MyST article. */
(() => {
  const base = new URL('../', document.currentScript.src).pathname;
  const selector = 'main article';
  const pageHeight = 257 * 96 / 25.4; // A4, 20 mm margins
  const ownSelector = '[data-article-length], [data-article-length-measure]';
  let timer, revision = 0, lastArticle, lastPath;

  async function measurePages(article) {
    const start = article.querySelector('#skip-to-article');
    const title = article.querySelector('.myst-fm-block-title');
    if (!start || !title) return null;

    const copy = document.createElement('div');
    copy.className = 'article content';
    copy.dataset.articleLengthMeasure = '';
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    Object.assign(copy.style, {
      position: 'fixed', left: '-10000px', top: '0', visibility: 'hidden',
      pointerEvents: 'none', display: 'flow-root', width: '170mm',
      maxWidth: 'none', padding: '0', margin: '0', boxSizing: 'border-box',
      fontSize: '11pt', lineHeight: '1.4', height: 'auto',
    });
    copy.append(title.cloneNode(true));
    for (let node = start.nextElementSibling; node; node = node.nextElementSibling) {
      if (node.matches('.myst-footer-links')) break;
      copy.append(node.cloneNode(true));
    }
    copy.querySelectorAll('button, [role="button"], .myst-jp-nb-block-spinner, .myst-jp-nb-block.sticky').forEach(node => node.remove());
    copy.querySelectorAll('[id]').forEach(node => {
      if (!node.closest('svg')) node.removeAttribute('id');
    });
    copy.querySelectorAll('details').forEach(node => { node.open = true; });
    copy.querySelectorAll('pre').forEach(node => {
      Object.assign(node.style, { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', fontSize: '9pt', lineHeight: '1.4' });
    });
    copy.querySelectorAll('img').forEach(node => {
      node.loading = 'eager';
      Object.assign(node.style, { maxWidth: '100%', height: 'auto' });
    });
    document.body.append(copy);
    try {
      await Promise.race([
        Promise.all([
          document.fonts?.ready,
          ...Array.from(copy.querySelectorAll('img'), img => img.decode().catch(() => {})),
        ]),
        new Promise(resolve => setTimeout(resolve, 2500)),
      ]);
      return Math.max(1, Math.ceil(copy.getBoundingClientRect().height / pageHeight));
    } finally {
      copy.remove();
    }
  }

  function displayPages(article, pages = null) {
    const frontmatter = article.querySelector('.myst-fm-block');
    const title = frontmatter?.querySelector('.myst-fm-block-title');
    if (!title) return;

    let row = frontmatter.querySelector('.article-meta-row');
    if (!row) {
      row = document.createElement('div');
      row.className = 'article-meta-row';
      title.before(row);
    }
    Object.assign(row.style, { display: 'flex', flexDirection: 'row', alignItems: 'center', flexWrap: 'nowrap', width: '100%', gap: '0', overflowX: 'auto' });
    const subtitle = frontmatter.querySelector('.myst-fm-block-subtitle');
    if (subtitle && subtitle.parentElement !== row) row.prepend(subtitle);
    let count = frontmatter.querySelector('[data-article-length]');
    if (!count) {
      count = document.createElement('span');
      count.className = 'article-length-count text-myst-text-tertiary';
      count.dataset.articleLength = pages === null ? '' : String(pages);
    }
    if (subtitle) {
      if (count.parentElement !== row || count.previousElementSibling !== subtitle) subtitle.after(count);
    } else if (row.firstElementChild !== count) row.prepend(count);
    const links = article.querySelector('[data-notebook-links]') || document.querySelector('[data-notebook-links]');
    if (links && links.parentElement !== row) row.append(links);
    if (links) Object.assign(links.style, { marginLeft: 'auto', flexShrink: '0', flexWrap: 'nowrap' });
    count.style.flexShrink = '0';
    if (subtitle) subtitle.style.flexShrink = '0';
    if (pages === null) return;
    const number = String(pages);
    if (count.dataset.articleLength !== number) count.dataset.articleLength = number;
    if (count.textContent !== number) count.textContent = number;
  }

  function schedule() {
    const active = document.querySelector(selector);
    if (active && location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') !== base.replace(/\/$/, '')) {
      displayPages(active);
    }
    clearTimeout(timer);
    const current = ++revision;
    timer = setTimeout(async () => {
      const article = document.querySelector(selector);
      const path = location.pathname;
      lastArticle = article;
      lastPath = path;
      if (!article) return;
      if (path.replace(/index\.html$/, '').replace(/\/$/, '') === base.replace(/\/$/, '')) {
        article.querySelector('[data-article-length]')?.remove();
        return;
      }
      const pages = await measurePages(article);
      if (pages !== null && revision === current && article.isConnected && location.pathname === path) {
        displayPages(article, pages);
      }
    }, 150);
  }

  function start() {
    // MyST navigates client-side; observe replacement of the article content.
    const observer = new MutationObserver(records => {
      const article = document.querySelector(selector);
      if (article !== lastArticle || location.pathname !== lastPath) return schedule();
      if (records.some(({ target, addedNodes, removedNodes, type }) => {
        if (type === 'childList') {
          const nodes = [...addedNodes, ...removedNodes];
          if (nodes.length && nodes.every(node => node.nodeType === Node.ELEMENT_NODE && node.matches(ownSelector))) return false;
        }
        const element = target.nodeType === Node.ELEMENT_NODE ? target : target.parentElement;
        return article && element?.closest(selector) === article &&
          !element.closest(ownSelector + ', .myst-fm-block-header');
      })) schedule();
    });
    // Initialize before observing so measuring our own clone never restarts the timer.
    lastArticle = document.querySelector(selector);
    lastPath = location.pathname;
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.addEventListener('popstate', schedule);
    schedule();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
