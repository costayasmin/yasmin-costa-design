// Yasmin Costa Design — interações
// Pausa as animações quando a aba não está visível (economiza bateria no celular).
document.addEventListener('visibilitychange', function () {
  document.documentElement.style.setProperty('--yc-play', document.hidden ? 'paused' : 'running');
});
// Fecha as outras perguntas quando uma é aberta.
document.querySelectorAll('#duvidas details').forEach(function (item, _, all) {
  item.addEventListener('toggle', function () {
    if (!item.open) return;
    all.forEach(function (other) { if (other !== item) other.open = false; });
  });
});
