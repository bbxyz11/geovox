/**
 * GEOVOX Beams Background — vanilla JS adaptation of BeamsBackground React component
 * Animated light beams with GEOVOX warm gold palette
 */

function createBeam(width, height) {
  var angle = -35 + Math.random() * 10;
  return {
    x: Math.random() * width * 1.5 - width * 0.25,
    y: Math.random() * height * 1.5 - height * 0.25,
    width: 30 + Math.random() * 60,
    length: height * 2.5,
    angle: angle,
    speed: 0.6 + Math.random() * 1.2,
    opacity: 0.12 + Math.random() * 0.16,
    hue: 35 + Math.random() * 25,        // warm gold hues (35-60) instead of blue (190-260)
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.02 + Math.random() * 0.03,
  };
}

function resetBeam(beam, index, totalBeams, canvas) {
  var column = index % 3;
  var spacing = canvas.width / 3;
  beam.y = canvas.height + 100;
  beam.x = column * spacing + spacing / 2 + (Math.random() - 0.5) * spacing * 0.5;
  beam.width = 100 + Math.random() * 100;
  beam.speed = 0.5 + Math.random() * 0.4;
  beam.hue = 35 + (index * 25) / totalBeams;   // warm gold range
  beam.opacity = 0.15 + Math.random() * 0.08;
  return beam;
}

function drawBeam(ctx, beam, intensity) {
  ctx.save();
  ctx.translate(beam.x, beam.y);
  ctx.rotate((beam.angle * Math.PI) / 180);

  var pulsingOpacity = beam.opacity * (0.8 + Math.sin(beam.pulse) * 0.2) * intensity;
  var gradient = ctx.createLinearGradient(0, 0, 0, beam.length);

  // Gold-tinted beams: hsl(35-60, 75%, 55%)
  gradient.addColorStop(0, 'hsla(' + beam.hue + ', 75%, 55%, 0)');
  gradient.addColorStop(0.1, 'hsla(' + beam.hue + ', 75%, 55%, ' + (pulsingOpacity * 0.5) + ')');
  gradient.addColorStop(0.4, 'hsla(' + beam.hue + ', 75%, 55%, ' + pulsingOpacity + ')');
  gradient.addColorStop(0.6, 'hsla(' + beam.hue + ', 75%, 55%, ' + pulsingOpacity + ')');
  gradient.addColorStop(0.9, 'hsla(' + beam.hue + ', 75%, 55%, ' + (pulsingOpacity * 0.5) + ')');
  gradient.addColorStop(1, 'hsla(' + beam.hue + ', 75%, 55%, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
  ctx.restore();
}

/**
 * Initialize beams background on a canvas element
 * @param {HTMLCanvasElement} canvas
 * @param {object} opts - { intensity: number (0-1), beamCount: number }
 * @returns {function} cleanup function
 */
function initWaveBackground(canvas, opts) {
  var parent = canvas.parentElement;
  if (!parent) return function(){};

  var ctx = canvas.getContext('2d');
  if (!ctx) return function(){};

  var intensity = (opts && opts.intensity) || 0.8;
  var beamCount = (opts && opts.beamCount) || 25;
  var beams = [];
  var frame = 0;

  function updateSize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = parent.clientWidth, h = parent.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(dpr, dpr);
    beams = [];
    for (var i = 0; i < beamCount; i++) {
      beams.push(createBeam(w, h));
    }
  }

  updateSize();
  window.addEventListener('resize', updateSize);

  function animate() {
    var w = parent.clientWidth, h = parent.clientHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.filter = 'blur(35px)';

    var total = beams.length;
    for (var i = 0; i < total; i++) {
      var beam = beams[i];
      beam.y -= beam.speed;
      beam.pulse += beam.pulseSpeed;

      if (beam.y + beam.length < -100) {
        resetBeam(beam, i, total, { width: w, height: h });
      }

      drawBeam(ctx, beam, intensity);
    }

    frame = requestAnimationFrame(animate);
  }

  animate();

  return function() {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', updateSize);
  };
}
