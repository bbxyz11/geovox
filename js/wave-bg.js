/**
 * GEOVOX Isometric Wave Grid Background
 * Animated topographic grid, GEOVOX gold palette
 */

function initWaveBackground(canvas, opts) {
  var parent = canvas.parentElement;
  if (!parent) return function(){};
  var ctx = canvas.getContext('2d');
  if (!ctx) return function(){};

  var color = (opts && opts.color) || '201,162,64';
  var speed = (opts && opts.speed) || 1;
  var density = (opts && opts.density) || 45;
  var width = 0, height = 0;
  var time = 0;
  var running = true;

  function resize() {
    width = parent.clientWidth;
    height = parent.clientHeight;
    canvas.width = width;
    canvas.height = height;
  }

  function drawFrame() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    time += 0.01 * speed;

    var rows = Math.ceil(height / density) + 5;
    var cols = Math.ceil(width / density) + 5;

    ctx.beginPath();

    for (var y = 0; y <= rows; y++) {
      var isFirst = true;
      for (var x = 0; x <= cols; x++) {
        var baseX = x * density - density * 2;
        var baseY = y * density - density * 2;
        var wave = Math.sin(x * 0.15 + time) * Math.cos(y * 0.15 + time) * 10;
        var finalX = baseX;
        var finalY = baseY + wave;

        if (isFirst) {
          ctx.moveTo(finalX, finalY);
          isFirst = false;
        } else {
          ctx.lineTo(finalX, finalY);
        }
      }
    }

    var gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, 'rgba(' + color + ', 0)');
    gradient.addColorStop(0.3, 'rgba(' + color + ', 0.35)');
    gradient.addColorStop(0.5, 'rgba(' + color + ', 0.5)');
    gradient.addColorStop(0.7, 'rgba(' + color + ', 0.35)');
    gradient.addColorStop(1, 'rgba(' + color + ', 0)');

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function loop() {
    if (!running) return;
    drawFrame();
    requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', function() { resize(); drawFrame(); });

  // Handle tab visibility — redraw immediately on return
  document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
      resize();
      drawFrame();
    }
  });

  // Also handle window focus (some browsers don't fire visibilitychange)
  window.addEventListener('focus', function() {
    resize();
    drawFrame();
  });

  loop();

  return function() { running = false; };
}
