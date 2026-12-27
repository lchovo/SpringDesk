// Shared by every page of springdesk.app. Every page works without it: films stay on their pictures, the hero shows
// the tidy desktop, questions open and close by themselves (<details>).

// Where the visitor came from: a link like springdesk.app/?ref=press-xda, or standard Google Ads / YouTube UTM
// parameters (?utm_source=youtube&utm_campaign=creator_name, or ?gclid=...), carries the source to the Store, where
// Partner Center counts it as the campaign (cid). Underscores and dots are normalized to hyphens. Kept in
// sessionStorage for the visit only (no cookies, no third-party tracking).
(function () {
  const params = new URLSearchParams(location.search);
  const clean = s => (s || '').trim().replace(/[_.+\s]+/g, '-').replace(/[^a-z0-9-]/gi, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
  let ref = clean(params.get('ref') || params.get('cid'));
  if (!ref) {
    const src = clean(params.get('utm_source'));
    const camp = clean(params.get('utm_campaign'));
    if (src && camp) ref = (camp.startsWith(src + '-') ? camp : src + '-' + camp);
    else if (camp || src) ref = camp || src;
    else if (params.has('gclid') || params.has('gbraid') || params.has('wbraid')) ref = 'google-ads';
    else if (params.has('msclkid')) ref = 'bing-ads';
  }
  if (ref.length > 50) ref = ref.slice(0, 50).replace(/-$/, '');
  const incoming = ref;
  const links = document.querySelectorAll('a[href^="https://apps.microsoft.com/detail/"]');
  const buttons = new Map();
  for (const link of links) buttons.set(link, new URL(link.href).searchParams.get('cid'));
  try {
    if (ref) sessionStorage.setItem('springdesk-ref', ref);
    else ref = clean(sessionStorage.getItem('springdesk-ref')).slice(0, 50).replace(/-$/, '');
  } catch (e) { /* storage blocked: use the link's own ref only */ }
  if (/^[a-z0-9](?:[a-z0-9-]{0,48}[a-z0-9])?$/i.test(ref)) links.forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set('cid', ref);
    link.href = url.toString();
  });

  // A missing, blocked or slow collector must never affect navigation or Store attribution.
  try { countTraffic(incoming.toLowerCase(), buttons); } catch { /* optional */ }
})();

function countTraffic(tag, buttons) {
  if (location.origin !== 'https://springdesk.app' || navigator.doNotTrack === '1' ||
      navigator.globalPrivacyControl || !buttons.size) return;
  const path = location.pathname.replace(/index\.html$/, '');
  if (document.querySelector('link[rel="canonical"]')?.href !== location.origin + path) return;

  // Limit the referrer to a public domain. Never forward paths, queries, click IDs or subdomains.
  function referral() {
    if (!document.referrer) return 'direct';
    const from = new URL(document.referrer);
    if (from.origin === location.origin) return 'internal';
    if (!/^https?:$/.test(from.protocol)) return 'other';
    const domain = from.hostname.match(/(?:^|\.)([a-z][a-z0-9-]{0,40}\.(?:(?:co|com|net|org|gov|edu)\.[a-z]{2}|[a-z]{2,16}))$/);
    if (!domain || /\.(?:local|internal|localhost|invalid|test|lan|home)$/.test(domain[1])) return 'other';
    return domain[1];
  }
  const source = referral();
  const campaign = /^(?:|(?:yt|youtube|bili|reddit|press|x|github|producthunt|alternativeto|saashub|chatgpt|bing|google|slashdot|hn|v2ex|douyin|weixin|zhihu|tiktok|facebook|linkedin|twitter|newsletter|instagram|telegram|discord|baidu|xiaohongshu)(?:-[a-z0-9]+)*)$/.test(tag) ? tag : 'other';
  let entry = {source, campaign, landing:path};
  try {
    const key = 'springdesk-entry';
    const old = JSON.parse(sessionStorage.getItem(key) || 'null');
    const navigation = performance.getEntriesByType('navigation')[0]?.type;
    if (old && Date.now() - old.time < 1800000 && !tag &&
        (source === 'internal' || (source === 'direct' && ['reload','back_forward'].includes(navigation)))) {
      entry = {source:old.source, campaign:old.campaign, landing:old.landing};
    }
    sessionStorage.setItem(key, JSON.stringify({...entry,time:Date.now()}));
  } catch { /* one page still works without storage */ }

  function send(event, button = '') {
    const body = JSON.stringify({...entry, path, event, button, automated:!!navigator.webdriver});
    fetch('https://stats.springdesk.app/v1', {method:'POST', body, credentials:'omit',
      referrerPolicy:'no-referrer', mode:'cors', keepalive:true, redirect:'error'}).catch(() => {});
  }
  let seen = false, interacted = false, scripted = false;
  function view() {
    if (!seen && document.visibilityState === 'visible' && !document.prerendering) {
      seen = true;
      send('view');
    }
  }
  function interact(e) {
    view();
    if (!seen || !e.isTrusted || interacted) return;
    interacted = true;
    send('active');
  }
  function store(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    const id = buttons.get(e.target.closest?.('a'));
    if (!id || !/^site-[a-z0-9-]+$/.test(id)) return;
    interact(e);
    if (seen && e.isTrusted) send('store', id);
    else if (!scripted) { scripted = true; send('synthetic', id); }
  }
  document.addEventListener('visibilitychange', view);
  document.addEventListener('prerenderingchange', view);
  for (const type of ['pointerdown','keydown','wheel']) {
    document.addEventListener(type, interact, {passive:true, capture:true});
  }
  document.addEventListener('click', store, true);
  document.addEventListener('auxclick', store, true);
  view();
}

// "anim" is set in each page's <head> when the visitor hasn't asked Windows (or their system) for less motion.
const MOVING = document.documentElement.classList.contains('anim');
const overview = document.getElementById('overview');
const desktopPreview = document.getElementById('desktop-preview');
const narrow = matchMedia('(max-width: 760px)');
const mobileMedia = matchMedia(document.querySelector('.wall-still source')?.media || narrow.media);
const lowData = navigator.connection?.saveData || matchMedia('(prefers-reduced-data: reduce)').matches ||
  ['slow-2g', '2g'].includes(navigator.connection?.effectiveType);
const compact = () => mobileMedia.matches || lowData;
const backgroundHidden = () => document.hidden || overview?.open || desktopPreview?.open;

// Keep the foreground player independent of the wallpaper and inline videos.
function watchBackground(sync) {
  document.addEventListener('visibilitychange', sync);
  overview?.addEventListener('previewchange', sync);
  desktopPreview?.addEventListener('previewchange', sync);
}

// A film has a 720p file and sometimes a 1080p one; the big one only where it will be shown big.
function fileFor(video) {
  if (compact() && video.dataset.compactSrc) return video.dataset.compactSrc;
  const shown = video.clientWidth * (window.devicePixelRatio || 1);
  return video.dataset.srcHd && !compact() && shown > 1400 ? video.dataset.srcHd : video.dataset.src;
}

// The top bar turns to glass once the page has moved under it.
(function () {
  const bar = document.querySelector('.bar');
  if (!bar) return;
  const check = () => bar.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', check, { passive: true });
  check();
})();

// Films load and play only while on screen. With less motion asked for, they wait for a click instead.
(function () {
  const videos = [...document.querySelectorAll('video[data-src]:not([data-film])')].filter(video => !video.closest('[data-play="hover"]'));
  if (!videos.length) return;
  videos.forEach(video => video.addEventListener('playing', () => video.classList.add('playing')));
  if (!MOVING) {
    videos.forEach(video => {
      const frame = video.closest('.film-in, figure');
      if (!frame) return;
      frame.style.cursor = 'pointer';
      frame.addEventListener('click', () => {
        if (!video.src) video.src = fileFor(video);
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      });
    });
    return;
  }
  const watcher = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.isIntersecting) {
        if (!video.src) video.src = fileFor(video);
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  }, { threshold: 0.35 });
  videos.forEach(video => watcher.observe(video));
})();

// The illustrated tour plays one clip at a time. A click or keyboard activation
// pauses in place. Leaving the card returns it to its initial frame.
(function () {
  const videos = [...document.querySelectorAll('[data-play="hover"] video[data-src]')];
  if (!videos.length) return;
  const frameOf = video => video.closest('.film');
  const control = video => frameOf(video).querySelector('.film-toggle');
  let current = null, paused = false, request = 0, pendingTouch;

  // Reserve the aspect ratio in CSS. Fetch the picture about one swipe ahead,
  // even if a browser's native image lazy-loading margin spans several screens.
  const covers = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      const template = target.querySelector('template');
      if (template) template.replaceWith(template.content);
      covers.unobserve(target);
    }
  }, {rootMargin: '360px 0px'});
  videos.forEach(video => covers.observe(frameOf(video)));

  // Small films open on their exact cover pose. Keep a single surface from
  // first decode through playback, including when paused between hovers.
  // A video texture reduced directly from 1280 to ~250 px aliases fine lines.
  // Halve in stages on the GPU, reusing the intermediate buffers across clips.
  const levels = [];
  function fitFrame(video, output) {
    let source = video;
    let width = video.videoWidth, height = video.videoHeight;
    for (let i = 0; width > output.width * 2; i++) {
      width = Math.ceil(width / 2);
      height = Math.ceil(height / 2);
      const level = levels[i] ||= document.createElement('canvas');
      if (level.width !== width || level.height !== height) {
        level.width = width;
        level.height = height;
      }
      level.getContext('2d', {alpha:false}).drawImage(source, 0, 0, width, height);
      source = level;
    }
    const context = output.getContext('2d', {alpha:false});
    context.imageSmoothingQuality = 'high';
    context.drawImage(source, 0, 0, output.width, output.height);
  }

  function prepareIdleFrame(video) {
    const surface = document.createElement('canvas');
    surface.setAttribute('aria-hidden', 'true');
    function paint() {
      if (video.readyState < 2 || video.seeking || !video.clientWidth) return;
      const width = Math.min(video.videoWidth, Math.round(video.clientWidth * (window.devicePixelRatio || 1)));
      if (surface.width !== width || !surface.isConnected) {
        surface.width = width;
        surface.height = Math.round(width * video.videoHeight / video.videoWidth);
      }
      fitFrame(video, surface);
      if (!surface.isConnected) video.after(surface);
    }
    if (!video.requestVideoFrameCallback || !surface.getContext('2d', {alpha:false})) {
      video.addEventListener('loadeddata', () => video.classList.add('playing'));
      return;
    }
    // No animation timer. Paused videos only repaint on a seek or resize.
    function presented() {
      paint();
      video.requestVideoFrameCallback(presented);
    }
    video.requestVideoFrameCallback(presented);
    video.addEventListener('loadeddata', paint);
    video.addEventListener('seeked', paint);
    new ResizeObserver(paint).observe(video);
  }

  function sync() {
    const video = current;
    if (!video) return;
    const run = ++request;
    const playing = !paused && !backgroundHidden();
    frameOf(video).classList.toggle('on', playing);
    control(video).setAttribute('aria-pressed', String(playing));
    if (!playing) { video.pause(); return; }
    if (!video.src) video.src = fileFor(video);
    video.play().catch(() => {
      if (run === request) { paused = true; sync(); }
    });
  }
  function rest(video) {
    if (video !== current) return;
    paused = true;
    sync();
    current = null;
    if (!video.hasAttribute('data-idle-frame')) video.classList.remove('playing');
    if (video.readyState && video.currentTime) video.currentTime = 0;
  }
  function start(video) {
    if (current === video) return;
    if (current) rest(current);
    current = video;
    paused = false;
    sync();
  }
  watchBackground(sync);
  const autoplay = MOVING && !lowData;
  const touch = autoplay && matchMedia('(hover: none)').matches;
  videos.forEach(video => {
    const frame = frameOf(video);
    const button = control(video);
    if (video.hasAttribute('data-idle-frame')) prepareIdleFrame(video);
    else video.addEventListener('playing', () => {
      if (current === video) video.classList.add('playing');
    });
    button.addEventListener('click', () => {
      clearTimeout(pendingTouch);
      if (current !== video) start(video);
      else { paused = !paused; sync(); }
    });
    if (touch) return;
    button.addEventListener('blur', () => { if (!frame.matches(':hover')) rest(video); });
    if (!autoplay) return;
    frame.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') start(video); });
    frame.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') rest(video); });
  });

  const seen = new Map();
  const watcher = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (touch) seen.set(entry.target, entry.intersectionRatio);
      else if (!entry.isIntersecting) rest(entry.target);
    }
    if (!touch) return;
    let best = null, most = 0.6;
    for (const video of videos) {
      const ratio = seen.get(video) || 0;
      if (ratio >= most) { best = video; most = ratio; }
    }
    clearTimeout(pendingTouch);
    if (current && current !== best) rest(current);
    // Skip intermediate movies when swiping or using a long anchor jump.
    if (best && best !== current) pendingTouch = setTimeout(() => start(best), 180);
  }, { threshold: [0, 0.3, 0.6, 0.8, 1] });
  videos.forEach(video => watcher.observe(video));

  if (!autoplay || touch) return;
  const near = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const video = entry.target;
      near.unobserve(video);
      if (!video.src) { video.preload = 'auto'; video.src = fileFor(video); }
    }
  }, { rootMargin: '70px 0px' });
  videos.forEach(video => near.observe(video));
})();

// The hero's switch. On: the film of a desktop being sorted into boxes. Off: the film of SpringDesk being switched
// off and every icon going back. Each film ends on the picture the other starts with, so they hand over unseen.
(function () {
  const stage = document.getElementById('stage');
  if (!stage) return;
  const button = stage.querySelector('.switch');
  const wallpaper = stage.querySelector('video[data-film="wallpaper"]');
  const films = { on: stage.querySelector('video[data-film="on"]'), off: stage.querySelector('video[data-film="off"]') };
  let state = stage.dataset.state;
  let touched = false;

  function load(video) {
    if (!video.src) { video.src = fileFor(video); video.load(); }
  }

  function show(next) {
    state = next;
    stage.dataset.state = next;
    button.setAttribute('aria-checked', String(next === 'on'));
    if (!MOVING || wallpaper) return;   // only the two foreground pictures change
    const film = films[next], other = films[next === 'on' ? 'off' : 'on'];
    load(film);
    try { film.currentTime = 0; } catch (e) { /* not loaded yet: it starts at 0 anyway */ }
    film.addEventListener('playing', () => {
      if (state !== next) return;
      film.classList.add('playing');
      other.classList.remove('playing');
      other.pause();
    }, { once: true });
    film.play().catch(() => {});
  }

  button.addEventListener('click', () => { touched = true; show(state === 'on' ? 'off' : 'on'); });
  if (!MOVING) return;

  // Don't start the comparison while the two foreground images are still loading.
  const reveal = () => setTimeout(() => { if (!touched && !desktopPreview?.open) show('on'); }, 700);
  if (wallpaper) {
    const images = [...stage.querySelectorAll('picture img')];
    Promise.all(images.map(img => img.decode().catch(() => {}))).then(reveal);
    if (lowData) return;
    // Show the same responsive first frame until the moving wallpaper is ready.
    const still = stage.querySelector('.wall-still img');
    const poster = still.currentSrc || (mobileMedia.matches && still.parentNode.querySelector('source')?.srcset) || still.src;
    wallpaper.poster = poster;
    wallpaper.addEventListener('playing', () => wallpaper.classList.add('playing'), {once: true});
    let visible = false;
    const sync = () => {
      if (!visible || backgroundHidden()) { wallpaper.pause(); return; }
      load(wallpaper);
      wallpaper.play().catch(() => {});
    };
    watchBackground(sync);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .05;
      sync();
    }, { threshold: 0.05 }).observe(wallpaper);
    return;
  }
  reveal();
  films.on.addEventListener('ended', () => load(films.off));
  button.addEventListener('pointerenter', () => load(films[state === 'on' ? 'off' : 'on']), { once: true });
  load(films.on);
})();

// On a phone, pan the original desktop at a readable size. This reuses the
// still sky, and only requests a native-resolution layer after an explicit tap.
(function () {
  const open = document.querySelector('.desktop-expand');
  if (!open || !desktopPreview?.showModal) return;
  const stage = open.closest('.stage');
  const scroller = desktopPreview.querySelector('.desktop-scroll');
  const choices = desktopPreview.querySelectorAll('[data-view]');
  const strip = document.createElement('div');
  scroller.append(strip);
  // A narrow desktop browser can drag the same enlarged image as on a phone.
  let drag;
  scroller.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target === scroller) return;
    e.preventDefault();
    scroller.setPointerCapture(e.pointerId);
    drag = {x: e.clientX + scroller.scrollLeft, y: e.clientY + scroller.scrollTop};
  });
  scroller.addEventListener('pointermove', e => {
    if (!drag || !scroller.hasPointerCapture(e.pointerId)) return;
    scroller.scrollLeft = drag.x - e.clientX;
    scroller.scrollTop = drag.y - e.clientY;
  });
  scroller.addEventListener('lostpointercapture', () => { drag = null; });
  function show(state) {
    const photo = stage.querySelector('.is-' + state + ' img');
    const low = new Image(), full = new Image();
    low.alt = full.alt = photo.alt;
    low.src = photo.currentSrc || photo.src;
    strip.replaceChildren(low);
    // Keep the already-decoded foreground until the sharper layer is usable.
    full.src = photo.src;
    full.decode().then(() => low.replaceWith(full), () => {});
    choices.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.view === state)));
    if (state === 'off') scroller.scrollLeft = 0; // All unsorted icons are on the left.
  }
  open.addEventListener('click', () => {
    desktopPreview.showModal();
    const sky = stage.querySelector('.wall-still img');
    strip.style.backgroundImage = 'url("' + (sky.currentSrc || sky.src) + '")';
    scroller.scrollTo(0, 0);
    show(stage.dataset.state);
    desktopPreview.dispatchEvent(new Event('previewchange'));
  });
  choices.forEach(btn => btn.addEventListener('click', () => show(btn.dataset.view)));
  desktopPreview.querySelector('.dismiss').addEventListener('click', () => desktopPreview.close());
  desktopPreview.addEventListener('click', e => { if (e.target === desktopPreview) desktopPreview.close(); });
  desktopPreview.addEventListener('close', () => {
    drag = null;
    strip.replaceChildren();
    strip.style.backgroundImage = '';
    desktopPreview.dispatchEvent(new Event('previewchange'));
    open.focus({preventScroll:true});
  });
})();

// The link of the part of the page being read is lit, like the current tab of a box.
(function () {
  const links = [...document.querySelectorAll('.tabs a[href^="#"]')];
  const parts = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  if (!parts.length) return;
  const tabs = links[0].parentElement;
  let active, queued = false, resized = false;
  function update() {
    queued = false;
    const line = Math.max(100, Math.min(220, innerHeight * .32));
    const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
    const current = atEnd ? parts[parts.length - 1] : parts.filter(part => part.getBoundingClientRect().top <= line).pop();
    const selected = links.find(link => current && link.hash === '#' + current.id);
    if (!resized && selected === active) return;
    resized = false;
    active?.removeAttribute('aria-current');
    active = selected;
    if (active) {
      active.setAttribute('aria-current', 'true');
      tabs.style.setProperty('--tab-x', active.offsetLeft + 'px');
      tabs.style.setProperty('--tab-w', active.offsetWidth + 'px');
    }
    tabs.classList.toggle('has-selection', !!active);
  }
  const schedule = () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  };
  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', schedule);
  if (window.ResizeObserver) {
    const resize = new ResizeObserver(() => { resized = true; schedule(); });
    resize.observe(tabs);
    parts.forEach(part => resize.observe(part));
  }
  update();
})();

// The same navigation links are used on both sides of the mobile breakpoint.
(function () {
  const toggle = document.querySelector('.nav-toggle');
  if (!toggle) return;
  const panel = document.getElementById(toggle.getAttribute('aria-controls'));
  const lang = document.querySelector('.lang');
  const name = toggle.getAttribute('aria-label');
  const links = [...panel.querySelectorAll('a')];
  function setOpen(open) {
    if (open && lang) lang.open = false;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? toggle.dataset.close : name);
    panel.classList.toggle('expanded', open);
  }
  const expanded = () => panel.classList.contains('expanded');
  toggle.addEventListener('click', e => {
    setOpen(!expanded());
    if (expanded() && !e.detail) links[0].focus({preventScroll:true});
  });
  document.addEventListener('click', e => {
    if (expanded() && !toggle.contains(e.target)) setOpen(false);
  });
  document.addEventListener('focusin', e => {
    if (expanded() && !toggle.contains(e.target) && !panel.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (!expanded()) return;
    if (e.key === 'Escape') {
      setOpen(false);
      toggle.focus({preventScroll: true});
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const i = links.indexOf(document.activeElement);
      const next = e.key === 'ArrowDown' ? i + 1 : (i <= 0 ? links.length - 1 : i - 1);
      links[next % links.length].focus({preventScroll: true});
    }
  });
  narrow.addEventListener('change', () => setOpen(false));
})();

// Things come into view once.
(function () {
  const items = document.querySelectorAll('.reveal');
  if (!items.length || !MOVING) return;
  const watcher = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      watcher.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 72px 0px' });
  items.forEach(item => watcher.observe(item));
})();

// The local overview costs no bandwidth until requested. The original link is
// also a direct MP4 for new tabs, browsers without dialog support and no JS.
(function () {
  const link = document.querySelector('a[data-overview]');
  if (!link || !overview?.showModal) return;
  const player = overview.querySelector('video');
  const loading = overview.querySelector('[role="status"]');
  const failure = overview.querySelector('[role="alert"]');
  const retry = failure.querySelector('button');
  const supportsRanges = new Set();
  let pending, objectUrl;
  function release() {
    pending?.abort();
    pending = null;
    player.pause();
    player.removeAttribute('src');
    player.removeAttribute('poster');
    player.load();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = null;
    loading.hidden = true;
  }
  function showFailure() {
    if (!overview.open) return;
    loading.hidden = true;
    failure.hidden = false;
    retry.focus({preventScroll: true});
  }
  async function play() {
    release();
    pending = new AbortController();
    const {signal} = pending;
    failure.hidden = true;
    loading.hidden = false;
    player.controls = false;
    const small = compact() && link.dataset.compactSrc;
    const src = small || link.href;
    failure.querySelector('a').href = src;
    player.poster = small && player.dataset.compactPoster || player.dataset.poster;
    // A 200 response to a Range request can play but Chromium may ignore
    // seeks. Reuse that full response as a seekable Blob. A 206 costs one
    // byte once per page, then the native player streams and seeks directly.
    if (!supportsRanges.has(src)) {
      try {
        const response = await fetch(src, {headers: {Range: 'bytes=0-0'}, signal});
        if (signal.aborted || !overview.open) return;
        if (response.status === 206) supportsRanges.add(src);
        else if (response.status === 200) {
          const file = await response.blob();
          if (signal.aborted || !overview.open) return;
          objectUrl = URL.createObjectURL(file);
        } else return showFailure();
      } catch {
        if (!signal.aborted) showFailure();
        return;
      }
    }
    player.src = objectUrl || src;
    player.controls = true;
    loading.hidden = true;
    player.focus({preventScroll: true});
    if (!document.hidden) player.play().catch(() => {}); // Keep native controls for manual playback.
  }
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (overview.open) return;
    overview.showModal();
    overview.dispatchEvent(new Event('previewchange'));
    play();
  });
  player.addEventListener('error', showFailure);
  retry.addEventListener('click', play);
  overview.querySelector('header button').addEventListener('click', () => overview.close());
  overview.addEventListener('click', e => { if (e.target === overview) overview.close(); });
  overview.addEventListener('close', () => {
    if (overview.open) return;
    release();
    overview.dispatchEvent(new Event('previewchange'));
    link.focus({preventScroll: true});
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && document.pictureInPictureElement !== player) player.pause();
  });
})();

// The original language pages still use the subtitled YouTube film.
(function () {
  const opener = document.querySelector('a[data-film-id]');
  if (!opener || typeof HTMLDialogElement === 'undefined') return;
  let dialog;
  opener.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'cinema';
      const close = document.createElement('button');
      close.className = 'cinema-close';
      close.textContent = opener.dataset.close || 'Close';
      close.addEventListener('click', () => dialog.close());
      dialog.append(close);
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
      dialog.addEventListener('close', () => { const frame = dialog.querySelector('iframe'); if (frame) frame.remove(); });
      document.body.append(dialog);
    }
    const frame = document.createElement('iframe');
    // The film's words are English; on the other language pages YouTube's subtitles in that language come on by
    // themselves (the caption tracks are named with the same codes as <html lang>: de, pt-BR, zh-Hans...).
    const lang = document.documentElement.lang || 'en';
    const captions = lang === 'en' ? '' : '&cc_load_policy=1&cc_lang_pref=' + encodeURIComponent(lang) + '&hl=' + encodeURIComponent(lang);
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(opener.dataset.filmId) + '?autoplay=1&rel=0' + captions;
    frame.title = opener.dataset.title || 'SpringDesk';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    dialog.append(frame);
    dialog.showModal();
  });
})();

// Use native disclosure semantics, plus keyboard navigation and section-aware
// home page links. Articles retain their own translated destinations.
(function () {
  const menu = document.querySelector('.lang');
  if (!menu) return;
  const trigger = menu.querySelector('summary');
  const links = [...menu.querySelectorAll('a[data-lang]')];
  const close = () => { menu.open = false; trigger.focus({preventScroll:true}); };
  menu.addEventListener('toggle', () => {
    if (!menu.open || !document.body.hasAttribute('data-home')) return;
    const active = document.querySelector('.tabs a[aria-current]');
    const hash = active && ['#features', '#price', '#faq'].includes(active.hash) ? active.hash : '';
    for (const link of links) link.hash = hash;
  });
  menu.addEventListener('focusout', e => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
  });
  document.addEventListener('click', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.open) close();
  });
  menu.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || !links.length) return;
    const down = e.key === 'ArrowDown', up = e.key === 'ArrowUp';
    if (!down && !up && !(menu.open && ['Home', 'End'].includes(e.key))) return;
    e.preventDefault();
    menu.open = true;
    const i = links.indexOf(document.activeElement);
    let next = e.key === 'End' || up ? links.length - 1 : 0;
    if (i >= 0 && (down || up)) next = (i + (down ? 1 : -1) + links.length) % links.length;
    const item = links[next], list = item.parentElement;
    item.focus({preventScroll:true});
    // scrollIntoView would also scroll the page underneath the sticky header.
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
    }
  });
  links.forEach(link => link.addEventListener('click', e => {
    try { localStorage.setItem('springdesk-lang', link.dataset.lang); } catch (e) { /* storage blocked */ }
    if (link.hasAttribute('aria-current') && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      close();
      document.querySelector('.lang-hint')?.remove();
    }
  }));
})();
