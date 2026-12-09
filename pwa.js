(() => {
  const installButton = document.getElementById('installAppButton');
  let installPrompt;

  window.addEventListener('beforeinstallprompt', event => {
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });

  installButton.addEventListener('click', async () => {
    const prompt = installPrompt;
    installPrompt = undefined;
    installButton.hidden = true;
    if (prompt) {
      try {
        await prompt.prompt();
      } catch (error) {
        console.warn('Unable to open the app install prompt.', error);
      }
    }
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = undefined;
    installButton.hidden = true;
  });

  if ('serviceWorker' in navigator && ['http:', 'https:'].includes(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.warn('Offline support could not start.', error);
    });
  }
})();
