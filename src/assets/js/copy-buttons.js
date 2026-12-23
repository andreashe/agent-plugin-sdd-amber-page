// Copy buttons of the command blocks. Only the button used last shows a changed label.
(function () {
  'use strict';

  var buttons = Array.prototype.slice.call(document.querySelectorAll('.code button.copy'));
  var lastUsed = null;

  function show(button, label) {
    if (button === lastUsed) button.textContent = label;
  }

  buttons.forEach(function (button) {
    var commands = button.closest('.code').querySelector('pre');
    button.addEventListener('click', function () {
      var text = commands.textContent.replace(/\r\n?/g, '\n').replace(/\n+$/, '');
      var failed = function () {
        show(button, 'Select text');
      };
      lastUsed = button;
      buttons.forEach(function (other) {
        if (other !== button) other.textContent = 'Copy';
      });
      try {
        navigator.clipboard.writeText(text).then(function () {
          show(button, 'Copied');
        }, failed);
      } catch (error) {
        failed();
      }
    });
  });
})();
