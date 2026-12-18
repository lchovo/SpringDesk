// Highlight the current chapter without changing the fragment a reader might have bookmarked.
(() => {
  const links = [...document.querySelectorAll('.contents a')];
  if (!links.length) return;
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let active, pending;
  function mark() {
    pending = false;
    const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= 125);
    const current = links[Math.max(0, index)];
    if (active === current) return;
    active?.removeAttribute('aria-current');
    current.setAttribute('aria-current', 'location');
    active = current;
  }
  function queue() {
    if (!pending) requestAnimationFrame(mark);
    pending = true;
  }
  document.addEventListener('scroll', queue, {passive: true});
  window.addEventListener('resize', queue);
  mark();
})();

// All versions, links and notes are present in the static document. Filter locally, per entry.
(() => {
  const finder = document.querySelector('.finder');
  if (!finder) return;
  const search = finder.querySelector('input');
  const versions = finder.querySelector('select');
  const status = finder.querySelector('[role="status"]');
  const empty = document.querySelector('.no-changes');
  const archive = document.querySelector('.archive');
  const records = [...document.querySelectorAll('.release')].map(section => ({
    section,
    heading: section.querySelector('h2'),
    lines: [...section.querySelectorAll('li')].map(li => [li, li.textContent.toLowerCase()])
  }));

  function filter() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const {section, heading, lines} of records) {
      const showAll = !query || heading.id.includes(query) || heading.textContent.includes(query);
      let found = false;
      for (const [li, text] of lines) {
        li.hidden = !showAll && !text.includes(query);
        if (!li.hidden) found = true;
      }
      section.hidden = !found;
      if (found) ++count;
    }
    if (archive) archive.hidden = !!query;
    empty.hidden = count > 0;
    const pattern = count === 1 ? status.dataset.one : status.dataset.many;
    status.textContent = query ? pattern.replace('{n}', count) : '';
  }
  function reset() {
    search.value = '';
    filter();
  }
  function showVersion(id) {
    const target = document.getElementById(id);
    if (!target?.closest('.release')) return;
    if (search.value) reset();
    if (location.hash !== '#' + id) location.hash = id;
    else target.scrollIntoView();
    target.focus({preventScroll:true});
  }
  versions.addEventListener('change', () => {
    if (versions.value) showVersion(versions.value);
    versions.value = '';
  });
  search.addEventListener('input', () => {
    filter();
    // The desktop search box stays pinned while a reader browses older releases.
    const history = finder.closest('.history');
    if (history.getBoundingClientRect().top < 0) history.scrollIntoView();
  });
  empty.querySelector('button').addEventListener('click', () => {
    reset();
    search.focus();
  });
  window.addEventListener('hashchange', () => {
    if (search.value) showVersion(location.hash.slice(1));
  });
  filter();
})();
