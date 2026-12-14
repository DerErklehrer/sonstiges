const button = document.querySelector('#load-source-video');
button.addEventListener('click', () => {
  const iframe = document.createElement('iframe');
  iframe.className = 'source-video';
  iframe.src = 'https://www.youtube-nocookie.com/embed/pEXq-mpHQ0g';
  iframe.title = 'Bayerische Staatskanzlei – Pressekonferenz vom 20. Januar 2022';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  document.querySelector('#source-video').append(iframe);
  button.hidden = true;
}, { once: true });
