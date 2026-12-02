'use strict';
const url = new URL(location.href); url.hash = ''; url.search = '';
const message = 'El Niño de Belén — Vino por amor. Volverá en gloria.';
const status = document.querySelector('#status');
document.querySelector('#whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(message + '\n' + url.href);
document.querySelector('#share').addEventListener('click', async () => {
  try {
    if (navigator.share) await navigator.share({title: document.title, text: message, url: url.href});
    else if (navigator.clipboard) { await navigator.clipboard.writeText(url.href); status.textContent = 'Enlace copiado.'; }
    else status.textContent = 'Copia el enlace desde la barra de direcciones.';
  } catch (error) { if (error.name !== 'AbortError') status.textContent = 'No se pudo compartir. Puedes copiar el enlace desde la barra de direcciones.'; }
});
