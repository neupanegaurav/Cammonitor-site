(() => {
  const byId = id => document.getElementById(id);
  const menu = byId('menu');
  const nav = byId('links');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });

  function bindGroup(attribute, onSelect) {
    const buttons = document.querySelectorAll('[data-' + attribute + ']');
    for (const button of buttons) {
      button.addEventListener('click', () => {
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
        onSelect(button);
      });
    }
  }

  const shot = (device, mode) => './assets/shots/' + device + '-' + mode + '.webp';
  const frame = document.querySelector('.device');
  const preview = byId('preview');
  const active = key => document.querySelector('[data-' + key + '][aria-pressed="true"]');

  function showPreview() {
    const mode = active('mode');
    const device = active('device');
    frame.dataset.screen = device.dataset.device;
    preview.src = shot(device.dataset.device, mode.dataset.mode);
    preview.alt = mode.textContent.trim() + ' on ' + device.textContent;
    byId('caption').textContent = mode.dataset.info;
  }
  bindGroup('device', showPreview);
  bindGroup('mode', showPreview);

  const slider = byId('split');
  const compare = document.querySelector('.compare');
  slider.addEventListener('input', () => {
    compare.style.setProperty('--position', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '% original');
  });

  bindGroup('overlay', button => {
    const zebra = button.dataset.overlay === '3';
    const filtered = byId('filtered');
    filtered.src = shot('ipad', button.dataset.overlay);
    filtered.alt = zebra ? 'Zebra stripes over bright highlights' : 'False colour exposure map';
    byId('exposure').textContent = zebra
      ? 'Stripes show where bright areas risk losing detail.'
      : 'Blue marks deep shadows. Red marks the brightest highlights.';
  });

  bindGroup('source', button => {
    const source = button.dataset.source;
    document.querySelector('.diagram').dataset.input = source;
    for (const instructions of document.querySelectorAll('.directions > div')) {
      instructions.hidden = instructions.id !== source;
    }
  });
  byId('year').textContent = new Date().getFullYear();
})();
