// The canonical link advertises the wide card. Image actions use the selected PNG.
(() => {
  const trigger = document.createElement('button');
  trigger.id = 'share-open';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-label', 'Share guideline');
  trigger.innerHTML = icon('share-2', 18) + '<span>Share</span>';
  $('number').after(trigger);

  const formats = [
    ['Wide', 'wide'],
    ['Square', 'square'],
    ['Story', '9x16'],
  ];
  trigger.onclick = () => {
    const card = activeCard();
    const phone = matchMedia('(max-width: 600px), (pointer: coarse) and (max-height: 500px)').matches;
    let selected = phone ? 2 : 1;
    const dialog = document.createElement('dialog');
    dialog.id = 'share-dialog';
    dialog.setAttribute('aria-labelledby', 'share-title');
    dialog.innerHTML = `
      <form method="dialog"><button aria-label="Close">${icon('x')}</button></form>
      <h2 id="share-title">Share guideline ${g}</h2>
      <div class="share-url">
        <input aria-label="Guideline link" readonly>
        <button id="copy-link">${icon('link', 18)} Copy link</button>
      </div>
      <button class="share-preview" type="button" aria-label="Show next card format" aria-describedby="share-description">
        <img hidden alt="">
      </button>
      <span class="sr" id="share-description"></span>
      <div class="share-status" role="status"></div>
      <div class="share-actions">
        <button id="send-card" hidden></button>
        <a id="save-card">${icon('download', 19)} Download PNG</a>
      </div>`;
    document.body.append(dialog);
    const input = dialog.querySelector('.share-url input');
    input.value = card.url;
    input.onclick = () => input.select();
    const status = dialog.querySelector('.share-status');
    const copyLink = $('copy-link');
    const preview = dialog.querySelector('img');
    $('share-description').textContent = card.alt;
    const stage = dialog.querySelector('.share-preview');
    stage.onclick = () => {
      selected = (selected + formats.length - 1) % formats.length;
      loadCard();
    };
    const save = $('save-card');
    const send = $('send-card');
    let url, request;
    function reset() {
      request?.abort();
      if (url) URL.revokeObjectURL(url);
      url = null;
    }
    const close = () => dialog.close();
    window.addEventListener('hashchange', close);
    dialog.onclose = () => {
      reset();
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
        copyLink.innerHTML = icon('check', 18) + ' Copied';
        status.textContent = 'Link copied';
      } catch {
        input.focus();
        input.select();
        status.textContent = 'Copy the selected link';
      }
    };
    async function loadCard() {
      reset();
      request = new AbortController();
      const { signal } = request;
      const [label, key] = formats[selected];
      const suffix = card.example ? '-' + card.example.id : '';
      const filename = `llm-persona-g${g}${suffix}-${key}.png`;
      status.textContent = 'Loading image…';
      preview.hidden = send.hidden = true;
      save.removeAttribute('href');
      save.download = filename;
      stage.dataset.format = key;
      stage.setAttribute('aria-label', `${label} card. Show next format`);
      try {
        const response = await fetch(card.images[selected], { signal });
        if (!response.ok) throw Error();
        const blob = await response.blob();
        if (signal.aborted) return;
        const file = new File([blob], filename, { type: 'image/png' });
        url = URL.createObjectURL(file);
        preview.src = url;
        await preview.decode();
        if (signal.aborted) return;
        preview.hidden = false;
        save.href = url;
        status.textContent = '';
        // Prepare the file before the click so the system share sheet has user activation.
        const native = navigator.share && navigator.canShare?.({ files: [file] });
        if (!native && !(window.ClipboardItem && navigator.clipboard?.write)) return;
        send.hidden = false;
        send.innerHTML = native
          ? icon('share-2', 18) + ' Share image'
          : icon('copy', 18) + ' Copy image';
        send.onclick = async () => {
          try {
            if (native) await navigator.share({ files: [file] });
            else {
              await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]);
              if (!signal.aborted) status.textContent = label + ' image copied';
            }
          } catch (e) {
            if (!signal.aborted && e.name !== 'AbortError')
              status.textContent = 'Please use Download PNG';
          }
        };
      } catch {
        if (!signal.aborted) status.textContent = 'Image unavailable. Reopen to retry.';
      }
    }
    dialog.showModal();
    loadCard();
  };
})();
