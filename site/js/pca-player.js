/* PCA trajectories from the tutorial's published Figure 3b preview. */
(function () {
  'use strict';
  document.querySelectorAll('[data-pca-player]').forEach(function (player) {
    var data;
    try { data = JSON.parse(player.querySelector('.pca-player__data').textContent); }
    catch (_) { return; }
    var lines = Array.from(player.querySelectorAll('path.live'));
    var dots = Array.from(player.querySelectorAll('circle'));
    var slider = player.querySelector('input[type="range"]');
    var output = player.querySelector('output');
    var button = player.querySelector('[data-pca-play]');
    if (!Array.isArray(data.ms) || !data.ms.length || data.paths.length !== lines.length || dots.length !== lines.length || data.paths.some(function (path) { return path.length !== data.ms.length; })) return;
    var last = data.ms.length - 1;
    var index = last;
    var frame = null;
    var duration = 9000;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function show(next) {
      index = Math.max(0, Math.min(last, next));
      data.paths.forEach(function (points, k) {
        lines[k].setAttribute('d', 'M' + points.slice(0, index + 1).join(' L'));
        var xy = points[index].split(' ');
        dots[k].setAttribute('cx', xy[0]);
        dots[k].setAttribute('cy', xy[1]);
      });
      var ms = data.ms[index];
      var label = ms < 0 ? -ms + ' ms before image onset' : ms === 0 ? 'Image onset' : ms + ' ms after image onset';
      output.textContent = label;
      slider.value = index;
      slider.setAttribute('aria-valuetext', label);
    }
    function stop() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      button.textContent = 'Play';
      button.setAttribute('aria-label', 'Play the trajectory animation');
    }
    function play() {
      if (index === last) show(0);
      var start = performance.now() - index / last * duration;
      button.textContent = 'Pause';
      button.setAttribute('aria-label', 'Pause the trajectory animation');
      function step(now) {
        show(Math.min(last, Math.round((now - start) / duration * last)));
        if (index < last) frame = requestAnimationFrame(step);
        else stop();
      }
      frame = requestAnimationFrame(step);
    }
    button.addEventListener('click', function () { if (frame === null) play(); else stop(); });
    slider.addEventListener('input', function () { stop(); show(Number(slider.value)); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
    reducedMotion.addEventListener('change', function (event) { if (event.matches) stop(); });
    lines.concat(dots).forEach(function (element) { element.removeAttribute('hidden'); });
    slider.max = last;
    player.classList.add('is-enhanced');
    show(last);
    player.querySelector('.pca-player__controls').hidden = false;
    // Play once on page load; keep the complete still figure for reduced motion.
    if (!reducedMotion.matches && !document.hidden) play();
  });
}());
