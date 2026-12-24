// The canonical link advertises the wide card. Image actions use the selected PNG.
(() => {
  const $ = (id) => document.getElementById(id);
  const mark = (name, size) => window.guideShare?.icons?.[name] ?? icon(name, size);
  function addTrigger(parent, home) {
    if (!parent) return;
    const trigger = document.createElement('button');
    trigger.id = home ? 'share-all' : 'share-open';
    trigger.className = 'share-trigger';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', home ? 'Share all 11 guidelines' : 'Share guideline');
    trigger.innerHTML = mark('share-2', 18) + '<span>Share</span>';
    trigger.onclick = () => openDialog(home);
    if (home) parent.append(trigger);
    else parent.after(trigger);
  }
  addTrigger(document.querySelector('#guideline-index thead th'), true);
  addTrigger($('number'), false);

  const pages = ['All 11 guidelines by topic', 'All 11 guidelines with supporting charts'];
  function gallery() {
    return `<div class="share-gallery" role="group" aria-label="Guideline images">
      <div class="share-pages">
        ${pages.map((label) => `<button aria-label="Enlarge: ${label}"><img hidden draggable="false" alt="${label}"></button>`).join('')}
      </div>
      <div class="share-pager">
        <button aria-label="Previous image">${mark('chevron-right', 20)}</button>
        ${pages.map((label) => `<button class="share-dot" aria-label="${label}"></button>`).join('')}
        <button aria-label="Next image">${mark('chevron-right', 20)}</button>
      </div>
    </div>`;
  }

  function setupGallery(dialog, select) {
    const strip = dialog.querySelector('.share-pages');
    const slides = [...strip.children];
    const dots = [...dialog.querySelectorAll('.share-dot')];
    const pager = dialog.querySelector('.share-pager');
    let current = -1;
    function update() {
      const index = Math.round(strip.scrollLeft / strip.clientWidth);
      if (current === index || !slides[index]) return;
      current = index;
      pager.firstElementChild.disabled = index === 0;
      pager.lastElementChild.disabled = index === slides.length - 1;
      slides.forEach((slide, i) => {
        dots[i].setAttribute('aria-current', String(i === index));
        slide.inert = i !== index;
      });
      select(index);
    }
    function go(index) {
      strip.scrollTo({ left: index * strip.clientWidth, behavior: 'instant' });
      update();
    }
    pager.firstElementChild.onclick = () => go(0);
    pager.lastElementChild.onclick = () => go(1);
    dots.forEach((dot, i) => (dot.onclick = () => go(i)));
    slides.forEach((slide, i) => {
      slide.onclick = () => {
        const large = slide.classList.toggle('enlarged');
        slide.setAttribute('aria-label', (large ? 'Fit: ' : 'Enlarge: ') + pages[i]);
        slide.scrollTop = 0;
      };
    });
    dialog.onkeydown = (event) => {
      if (event.target.tagName === 'INPUT' || !['ArrowLeft', 'ArrowRight'].includes(event.key))
        return;
      event.preventDefault();
      const inSlide = strip.contains(event.target);
      go(event.key === 'ArrowRight' ? 1 : 0);
      if (inSlide) slides[current].focus({ preventScroll: true });
    };
    strip.onscroll = update;
    update();
  }

  const formats = [
    ['Wide', 'wide'],
    ['Square', 'square'],
    ['Story', '9x16'],
  ];
  function openDialog(home) {
    const card = home ? window.guideShare : activeCard();
    const phone = matchMedia(
      '(max-width: 600px), (pointer: coarse) and (max-height: 500px)',
    ).matches;
    let selected = phone ? 2 : 1;
    const dialog = document.createElement('dialog');
    dialog.id = 'share-dialog';
    dialog.setAttribute('aria-labelledby', 'share-title');
    dialog.innerHTML = `
      <form method="dialog"><button aria-label="Close">${mark('x')}</button></form>
      <h2 id="share-title">${home ? 'Share guidelines' : 'Share guideline ' + g}</h2>
      <div class="share-url">
        <input aria-label="${home ? 'Guide' : 'Guideline'} link" readonly>
        <button id="copy-link">${mark('link', 18)} Copy link</button>
      </div>
      ${
        home
          ? gallery()
          : `<button class="share-preview" type="button" aria-label="Show next card format" aria-describedby="share-description">
        <img hidden alt="">
      </button>
      <span class="sr" id="share-description"></span>`
      }
      <div class="share-status" role="status"></div>
      <div class="share-actions" id="image-actions">
        <button id="send-card" hidden></button>
        <a id="save-card">${mark('download', 19)} Download PNG</a>
      </div>`;
    document.body.append(dialog);
    const input = dialog.querySelector('.share-url input');
    input.value = card.url;
    input.onclick = () => input.select();
    const status = dialog.querySelector('.share-status');
    const copyLink = $('copy-link');
    const stage = dialog.querySelector('.share-preview');
    if (!home) {
      $('share-description').textContent = card.alt;
      stage.onclick = () => {
        selected = (selected + formats.length - 1) % formats.length;
        loadCard(selected);
      };
    }
    const save = $('save-card');
    const send = $('send-card');
    const request = new AbortController();
    const { signal } = request;
    const cache = new Map();
    const urls = [];
    let generation = 0;
    async function prepare(index) {
      const response = await fetch(card.images[index], { signal });
      if (!response.ok) throw Error();
      const blob = await response.blob();
      if (signal.aborted) return;
      const url = URL.createObjectURL(blob);
      urls.push(url);
      if (home) {
        const img = dialog.querySelectorAll('.share-pages img')[index];
        img.src = url;
        await img.decode();
        img.hidden = false;
      }
      return { url, blob };
    }
    function getImage(index) {
      if (!cache.has(index))
        cache.set(
          index,
          prepare(index).catch((error) => {
            cache.delete(index);
            throw error;
          }),
        );
      return cache.get(index);
    }
    const close = () => dialog.close();
    window.addEventListener('hashchange', close);
    dialog.onclose = () => {
      request.abort();
      urls.forEach((url) => URL.revokeObjectURL(url));
      window.removeEventListener('hashchange', close);
      dialog.remove();
    };
    dialog.onclick = (e) => {
      const b = dialog.getBoundingClientRect();
      if (
        e.target === dialog &&
        (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
      )
        close();
    };
    copyLink.onclick = async () => {
      try {
        await navigator.clipboard.writeText(card.url);
        copyLink.innerHTML = mark('check', 18) + ' Copied';
        status.textContent = 'Link copied';
      } catch {
        input.focus();
        input.select();
        status.textContent = 'Copy the selected link';
      }
    };
    async function loadCard(index) {
      const id = ++generation;
      const stale = () => signal.aborted || id !== generation;
      const [label, key] = home ? ['Guidelines', '9x16'] : formats[index];
      const suffix = card.example ? '-' + card.example.id : '';
      const filename = home
        ? index === 0
          ? 'llm-persona-guidelines-list.png'
          : 'llm-persona-guidelines.png'
        : `llm-persona-g${g}${suffix}-${key}.png`;
      status.textContent = 'Loading image…';
      send.hidden = true;
      save.removeAttribute('href');
      save.download = filename;
      if (!home) {
        stage.querySelector('img').hidden = true;
        stage.dataset.format = key;
        stage.setAttribute('aria-label', `${label} card. Show next format`);
      }
      try {
        const data = await getImage(index);
        if (stale()) return;
        const { url, blob } = data;
        const file = new File([blob], filename, { type: 'image/png' });
        if (!home) {
          const preview = stage.querySelector('img');
          preview.src = url;
          await preview.decode();
          if (stale()) return;
          preview.hidden = false;
        }
        save.href = url;
        status.textContent = '';
        // Prepare the file before the click so the system share sheet has user activation.
        const native = navigator.share && navigator.canShare?.({ files: [file] });
        if (!native && !(window.ClipboardItem && navigator.clipboard?.write)) return;
        send.hidden = false;
        send.innerHTML = native
          ? mark('share-2', 18) + ' Share image'
          : mark('copy', 18) + ' Copy image';
        send.onclick = async () => {
          try {
            if (native) await navigator.share({ files: [file] });
            else {
              await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]);
              if (!stale()) status.textContent = label + ' image copied';
            }
          } catch (e) {
            if (!stale() && e.name !== 'AbortError') status.textContent = 'Please use Download PNG';
          }
        };
      } catch {
        if (!stale()) status.textContent = 'Image unavailable. Reopen to retry.';
      }
    }
    dialog.showModal();
    if (home) {
      setupGallery(dialog, loadCard);
      // Prepare the neighboring page for a swipe. Selection retries a failed preload.
      getImage(1).catch(() => {});
    } else loadCard(selected);
  }
})();
