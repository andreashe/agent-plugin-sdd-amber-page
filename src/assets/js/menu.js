// Menu button of narrow screens. This file is loaded blocking in the head, so that the class
// "js" is set before the page is first shown and the open menu never flashes. Without this
// script the class is missing and the stylesheet leaves all menu entries visible.
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  function setOpen(button, open) {
    button.setAttribute('aria-expanded', String(open));
    button.parentElement.querySelector('nav').classList.toggle('open', open);
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('button.burger');
    if (button) setOpen(button, button.getAttribute('aria-expanded') !== 'true');
  });

  // A page restored from the history is shown with its menu closed, like a freshly loaded one.
  window.addEventListener('pageshow', function (event) {
    var button = document.querySelector('button.burger');
    if (event.persisted && button) setOpen(button, false);
  });
})();
