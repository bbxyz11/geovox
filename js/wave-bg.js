/**
 * GEOVOX Isometric Wave Grid Background
 * Vanilla JS adaptation of IsoLevelWarp React component
 * Animated topographic grid with mouse interaction, GEOVOX gold palette
 */

function initWaveBackground(canvas, opts) {
  var parent = canvas.parentElement;
  if (!parent) return function(){};
  var ctx = canvas.getContext('2d');
  if (!ctx) return function(){};

  var color = (opts && opts.color) || '201,162,64';  // GEOVOX gold RGB
  var speed = (opts && opts.speed) || 1;
  var density = (opts && opts.density) || 45;
  var width = 0, height = 0;
  var frame = 0, time = 0;
  var mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };

  function resize() {
    width = parent.clientWidth;
    height = parent.clientHeight;
    canvas.width = width;
    canvas.height = height;
  }

  function onMove(e) {
    var rect = canvas.getBoundingClientRect();
    mouse.targetX = e.clientX - rect.left;
    mouse.targetY = e.clientY - rect.top;
  }

  function onLeave() {
    mouse.targetX = -1000;
    mouse.targetY = -1000;
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;
    time += 0.01 * speed;

    var rows = Math.ceil(height / density) + 5;
    var cols = Math.ceil(width / density) + 5;

    ctx.beginPath();

    for (var y = 0; y <= rows; y++) {
      var isFirst = true;
      for (var x = 0; x <= cols; x++) {
        var baseX = x * density - density * 2;
        var baseY = y * density - density * 2;

        // Ambient wave
        var wave = Math.sin(x * 0.15 + time) * Math.cos(y * 0.15 + time) * 10;

        // Mouse repulsion
        var dx = baseX - mouse.x;
        var dy = baseY - mouse.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var maxDist = 300;
        var force = Math.max(0, (maxDist - dist) / maxDist);
        var interactionY = -(force * force) * 80;

        var finalX = baseX;
        var finalY = baseY + wave + interactionY;

        if (isFirst) {
          ctx.moveTo(finalX, finalY);
          isFirst = false;
        } else {
          ctx.lineTo(finalX, finalY);
        }
      }
    }

    // Gradient stroke in GEOVOX gold
    var gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, 'rgba(' + color + ', 0)');
    gradient.addColorStop(0.3, 'rgba(' + color + ', 0.35)');
    gradient.addColorStop(0.5, 'rgba(' + color + ', 0.5)');
    gradient.addColorStop(0.7, 'rgba(' + color + ', 0.35)');
    gradient.addColorStop(1, 'rgba(' + color + ', 0)');

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1;
    ctx.stroke();

    frame = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  parent.addEventListener('mousemove', onMove);
  parent.addEventListener('mouseleave', onLeave);
  draw();

  return function() {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    parent.removeEventListener('mousemove', onMove);
    parent.removeEventListener('mouseleave', onLeave);
  };
}
