/* ---- brillos que sigue al ratón (oscuros en modo claro, claros en modo oscuro) ---- */
(function () {
  if (!window.matchMedia('(pointer:fine)').matches) return;
  var lightPal = ['#1b1320', '#2f2a24', '#4a4350', '#6a6470'];
  var darkPal = ['#ffffff', '#f1f1f7', '#d9dbe6', '#bfc3d1'];
  var sparks = [], lx = null, ly = null, last = 0;
  function spark(px, py) {
    if (sparks.length > 40) return;
    var el = document.createElement('span');
    el.className = 'fairy-spark';
    el.textContent = '\u2726';
    var night = document.body.classList.contains('dusk'), pal = night ? darkPal : lightPal;
    var c = pal[(Math.random() * pal.length) | 0];
    el.style.color = c;
    el.style.fontSize = (7 + Math.random() * 7) + 'px';
    el.style.textShadow = night ? '0 0 6px rgba(255,255,255,.85)' : '0 0 3px rgba(0,0,0,.25)';
    document.body.appendChild(el);
    sparks.push({ el: el, x: px, y: py, vx: (Math.random() - 0.5) * 1.6, vy: -0.8 - Math.random() * 1.2,
      floor: py + 18 + Math.random() * 36, life: 1, bounced: 0, rot: Math.random() * 90 });
  }
  window.addEventListener('pointermove', function (e) {
    var now = performance.now();
    if (lx !== null && Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly) > 8 && now - last > 40) {
      last = now;
      spark(e.clientX + (Math.random() - 0.5) * 10, e.clientY + (Math.random() - 0.5) * 10);
    }
    lx = e.clientX; ly = e.clientY;
  });
  function loop() {
    for (var i = sparks.length - 1; i >= 0; i--) {
      var s = sparks[i];
      s.vy += 0.09; s.x += s.vx; s.y += s.vy; s.rot += 2;
      if (s.y > s.floor && s.vy > 0) { s.y = s.floor; s.vy *= -0.55; s.vx *= 0.7; s.bounced++; }
      s.life -= 0.012 + s.bounced * 0.006;
      if (s.life <= 0) { s.el.remove(); sparks.splice(i, 1); continue; }
      s.el.style.opacity = Math.min(1, s.life * 1.6);
      s.el.style.transform = 'translate(' + s.x + 'px,' + s.y + 'px) translate(-50%,-50%) rotate(' + s.rot + 'deg)';
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
