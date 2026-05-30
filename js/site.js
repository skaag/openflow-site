/*
 * Openflow — tiny site script.
 * Just enough JS to make the copy buttons work. No framework, no bundle.
 */
(function () {
  'use strict';

  // Copy-to-clipboard on any element with [data-copy="<text>"].
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';
      var prev = btn.textContent;
      var done = function () {
        btn.classList.add('copied');
        btn.textContent = 'copied';
        setTimeout(function () {
          btn.classList.remove('copied');
          btn.textContent = prev;
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      } else {
        // Older-browser fallback: ephemeral textarea + execCommand.
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });
})();
