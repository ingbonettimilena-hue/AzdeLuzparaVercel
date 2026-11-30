(function () {
  var input = document.getElementById('txt');
  var preview = document.getElementById('preview');
  var buttons = document.querySelectorAll('.swatches button');

  input.addEventListener('input', function () {
    preview.textContent = input.value.trim() || 'Tu texto';
  });

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      preview.style.setProperty('--neon', btn.dataset.c);
    });
  });
})();
