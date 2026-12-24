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

  // Read the same groups and sentences that appear in the homepage table.
  function guidelineList(list) {
    const lines = ['LLM Persona Guide'];
    for (const section of $('guideline-index').tBodies) {
      const title = section.querySelector('.topic strong').textContent.trim();
      lines.push('', title);
      const heading = document.createElement('h3');
      heading.textContent = title;
      list.append(heading);
      for (const link of section.querySelectorAll('.guideline-row a')) {
        const label = link.querySelector('span').textContent;
        const sentence = link.textContent.slice(label.length).trim();
        lines.push(label + '  ' + sentence);
        const row = document.createElement('p');
        const number = document.createElement('strong');
        number.textContent = label;
        row.append(number, sentence);
        list.append(row);
      }
    }
    return [...lines, '', window.guideShare.url].join('\n');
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
          ? `
        <div id="share-mode" role="group" aria-label="Share format">
          <button aria-pressed="true">Text list</button>
          <button aria-pressed="false">Chart</button>
        </div>
        <div id="share-list" tabindex="0" role="region" aria-label="11 guidelines"></div>`
          : ''
      }
      <button class="share-preview" type="button" aria-label="Show next card format" aria-describedby="share-description">
        <img hidden alt="">
      </button>
      <span class="sr" id="share-description"></span>
      <div class="share-status" role="status"></div>
      ${
        home
          ? `<div class="share-actions" id="text-actions">
        <button id="send-text" hidden>${mark('share-2', 18)} Share text</button>
        <button id="copy-text">${mark('copy', 18)} Copy text</button>
      </div>`
          : ''
      }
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
    const preview = dialog.querySelector('img');
    $('share-description').textContent = home
      ? 'All 11 guidelines and their supporting charts in two columns and six rows.'
      : card.alt;
    const stage = dialog.querySelector('.share-preview');
    if (home) {
      stage.setAttribute('aria-label', 'Enlarge chart');
      stage.onclick = () => {
        const large = stage.classList.toggle('enlarged');
        stage.setAttribute('aria-label', large ? 'Fit chart' : 'Enlarge chart');
        stage.scrollTop = 0;
      };
    } else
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
        copyLink.innerHTML = mark('check', 18) + ' Copied';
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
      const [label, key] = home ? ['Chart', '9x16'] : formats[selected];
      const suffix = card.example ? '-' + card.example.id : '';
      const filename = home
        ? 'llm-persona-guidelines.png'
        : `llm-persona-g${g}${suffix}-${key}.png`;
      status.textContent = 'Loading image…';
      preview.hidden = send.hidden = true;
      save.removeAttribute('href');
      save.download = filename;
      stage.dataset.format = key;
      if (!home) stage.setAttribute('aria-label', `${label} card. Show next format`);
      try {
        const response = await fetch(home ? card.image : card.images[selected], { signal });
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
          ? mark('share-2', 18) + ' Share image'
          : mark('copy', 18) + ' Copy image';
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
    if (home) {
      const list = $('share-list');
      const text = guidelineList(list);
      const [asText, asChart] = $('share-mode').children;
      const sendText = $('send-text');
      if (navigator.share && (!navigator.canShare || navigator.canShare({ text }))) {
        sendText.hidden = false;
        sendText.onclick = async () => {
          try {
            await navigator.share({ text });
          } catch (e) {
            if (e.name !== 'AbortError') status.textContent = 'Please use Copy text';
          }
        };
      }
      $('copy-text').onclick = async () => {
        try {
          await navigator.clipboard.writeText(text);
          status.textContent = 'All 11 guidelines copied';
        } catch {
          list.focus();
          window.getSelection().selectAllChildren(list);
          status.textContent = 'Copy the selected guidelines';
        }
      };
      function choose(chart) {
        asText.setAttribute('aria-pressed', String(!chart));
        asChart.setAttribute('aria-pressed', String(chart));
        list.hidden = $('text-actions').hidden = chart;
        stage.hidden = $('image-actions').hidden = !chart;
        status.textContent = '';
        if (chart && !save.hasAttribute('href')) loadCard();
        if (!chart && !save.hasAttribute('href')) reset();
      }
      asText.onclick = () => choose(false);
      asChart.onclick = () => choose(true);
      choose(false);
    }
    dialog.showModal();
    if (!home) loadCard();
  }
})();
