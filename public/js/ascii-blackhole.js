/**
 * ASCII Black Hole Animation
 * Inspired by the WebGL blackhole shader from reference portfolio
 * Renders as animated ASCII characters on canvas
 */

(() => {
  const CFG = {
    yaw: 0.6,
    pitch: 0.12,
    dist: 38,
    autoRotate: 0.025,
    diskSpeed: 1.0,
    maxDPR: 2,
    respectReducedMotion: true,
    // ASCII character ramp from dark to bright
    ramp: " `.-':_,^=;><+!rc*/z?sLTv)J7(|Fi{C}fI31tlu[neoZ5Yxjya]2ESwqkP6h9d4VpOGbUAKXHm8RD#$Bg0MNWQ%&@",
  };

  const canvas = document.getElementById('ascii-bh-canvas');
  if (!canvas) { console.error('Canvas #ascii-bh-canvas not found'); return; }

  const ctx = canvas.getContext('2d');
  if (!ctx) { console.error('Could not get 2d context'); return; }

  console.log('ASCII Blackhole: Canvas found, initializing...');

  // ASCII rendering settings
  const FONT_SIZE = 8;
  const LINE_HEIGHT = 10;
  const CHAR_WIDTH = 4.8;
  let cols = 0, rows = 0;
  let dpr = 1;

  // Camera state
  const cam = { yaw: CFG.yaw, pitch: CFG.pitch };
  const tgt = { ...cam };
  let vyaw = 0, vpitch = 0, lastInput = performance.now(), drag = null;
  let simTime = 0, sway = 0;
  let raf = 0, last = performance.now(), ema = 16.7, frames = 0, q = 1;

  const reduce = CFG.respectReducedMotion && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Force initial resize
  function init() {
    resize();
    console.log('ASCII Blackhole: Initial resize, canvas size:', canvas.width, 'x', canvas.height, 'cols:', cols, 'rows:', rows);
    if (cols > 0 && rows > 0) {
      last = performance.now();
      raf = requestAnimationFrame(drawFrame);
    } else {
      console.warn('ASCII Blackhole: Canvas has zero size, retrying in 100ms');
      setTimeout(init, 100);
    }
  }

  // Noise functions (ported from shader)
  function hash2(p) {
    let x = p[0], y = p[1];
    x = (x * 123.34 + y * 456.21) % 1;
    y = (x * 456.21 + y * 123.34) % 1;
    const n = Math.sin(x * 45.32 + y * 123.45) * 43758.5453;
    return n - Math.floor(n);
  }

  function hash3(x, y, z) {
    x = (x * 0.1031) % 1;
    y = (y * 0.1031) % 1;
    z = (z * 0.1031) % 1;
    const n = Math.sin((x + y) * z + 31.32) * 43758.5453;
    return n - Math.floor(n);
  }

  function pn(x, y, P) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);

    const a = hash2([(ix % P + P) % P, iy]);
    const b = hash2([((ix + 1) % P + P) % P, iy]);
    const c = hash2([(ix % P + P) % P, iy + 1]);
    const d = hash2([((ix + 1) % P + P) % P, iy + 1]);

    return mix(mix(a, b, ux), mix(c, d, ux), uy);
  }

  function fbm(x, y) {
    let s = 0, a = 0.55, P = 28;
    let qx = x * P, qy = y * 4;
    for (let i = 0; i < 4; i++) {
      s += a * pn(qx, qy, P);
      const nx = qx * 2;
      const ny = qy * 2 + 3.1;
      qx = nx;
      qy = ny;
      P *= 2;
      a *= 0.5;
    }
    return s;
  }

  function mix(a, b, t) { return a + (b - a) * t; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function smoothstep(e0, e1, t) {
    const u = clamp((t - e0) / (e1 - e0), 0, 1);
    return u * u * (3 - 2 * u);
  }

  // Heat color ramp (returning brightness 0-1 for ASCII)
  function heat(t) {
    t = clamp(t, 0, 2);
    // Simplified: just return brightness value
    if (t < 1) return mix(0.3, 0.8, smoothstep(0, 1, t));
    return mix(0.8, 1, smoothstep(1, 2, t));
  }

  // Doppler beaming factor
  function beam(px, py, pz, vx, vy, vz, r) {
    const btX = pz, btY = 0, btZ = -px;
    const btLen = Math.sqrt(btX*btX + btZ*btZ);
    if (btLen === 0) return 1;
    const beta = Math.sqrt(0.5 / r);
    const vLen = Math.sqrt(vx*vx + vy*vy + vz*vz);
    if (vLen === 0) return 1;
    const dotProd = (btX * -vx + btZ * -vz) / (btLen * vLen);
    const D = 1 / ((1 / Math.sqrt(1 - beta*beta)) * (1 - beta * dotProd));
    return D * Math.sqrt(Math.max(1 - 1/r, 0));
  }

  // Star field
  function stars(vx, vy, vz) {
    let col = 0;
    for (let k = 0; k < 2; k++) {
      const scale = k === 0 ? 60 : 130;
      const px = vx * scale, py = vy * scale, pz = vz * scale;
      const ix = Math.floor(px), iy = Math.floor(py), iz = Math.floor(pz);
      const fx = px - ix - 0.5, fy = py - iy - 0.5, fz = pz - iz - 0.5;
      const h = hash3(ix + k * 17, iy + k * 17, iz + k * 17);
      if (h > 0.985) {
        const ox = (hash3(ix+1, iy, iz) - 0.5) * 0.6;
        const oy = (hash3(ix, iy+1, iz) - 0.5) * 0.6;
        const oz = (hash3(ix, iy, iz+1) - 0.5) * 0.6;
        const dist = Math.sqrt((fx-ox)**2 + (fy-oy)**2 + (fz-oz)**2);
        const val = smoothstep(0.14, 0, dist) * (h - 0.985) / 0.015 * (k === 0 ? 1.2 : 0.7);
        col += val;
      }
    }
    return col;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const s = Math.min(window.devicePixelRatio || 1, CFG.maxDPR) * q;
    dpr = s;
    canvas.width = Math.max(1, Math.round(rect.width * s));
    canvas.height = Math.max(1, Math.round(rect.height * s));
    cols = Math.max(1, Math.floor(canvas.width / (CHAR_WIDTH * s)));
    rows = Math.max(1, Math.floor(canvas.height / (LINE_HEIGHT * s)));
    ctx.font = `${FONT_SIZE}px "IBM Plex Mono", monospace`;
    ctx.textBaseline = 'top';
  }

  function drawFrame(now) {
    const ms = now - last; last = now;
    ema += (ms - ema) * 0.05;
    if (++frames % 30 === 0 && ema > 26 && q > 0.5) { q *= 0.85; resize(); }

    // Camera smoothing
    if (!drag) {
      tgt.yaw += vyaw; tgt.pitch = clamp(tgt.pitch + vpitch, -1.45, 1.45);
      vyaw *= 0.95; vpitch *= 0.95;
      if (!reduce && CFG.autoRotate && now - lastInput > 3000) tgt.yaw += CFG.autoRotate;
    } else {
      vyaw *= 0.85; vpitch *= 0.85;
    }
    cam.yaw += (tgt.yaw - cam.yaw) * 0.12;
    cam.pitch += (tgt.pitch - cam.pitch) * 0.12;
    if (!reduce) simTime += Math.min(ms, 50) / 1000 * CFG.diskSpeed;

    // Sway
    sway += ((!drag && !reduce && now - lastInput > 1500 ? 1 : 0) - sway) * 0.03;
    const t = now / 1000;
    const pe = cam.pitch + sway * Math.sin(t * 0.5) * 0.12;
    const ye = cam.yaw + sway * Math.sin(t * 0.3) * 0.3;

    const cp = Math.cos(pe), sp = Math.sin(pe);
    const cy = Math.cos(ye), sy = Math.sin(ye);
    const d = CFG.dist;

    // Camera vectors
    const camX = d * cp * sy, camY = d * sp, camZ = d * cp * cy;
    const fwdX = -cp * sy, fwdY = -sp, fwdZ = -cp * cy;
    const rightX = cy, rightY = 0, rightZ = -sy;
    const upX = -sy * sp, upY = cp, upZ = -cy * sp;

    // Clear
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render ASCII
    const RAMP = CFG.ramp;
    const RAMP_LEN = RAMP.length - 1;

    for (let row = 0; row < rows; row++) {
      const uvY = (row - rows * 0.5) / (rows * 0.5);
      let line = '';
      for (let col = 0; col < cols; col++) {
        const uvX = (col - cols * 0.5) / (rows * 0.5);

        // Ray direction
        const velX = fwdX * 2.2 + rightX * uvX + upX * uvY;
        const velY = fwdY * 2.2 + rightY * uvX + upY * uvY;
        const velZ = fwdZ * 2.2 + rightZ * uvX + upZ * uvY;
        const velLen = Math.sqrt(velX*velX + velY*velY + velZ*velZ);
        const rdx = velX / velLen, rdy = velY / velLen, rdz = velZ / velLen;

        // Ray marching
        let posX = camX, posY = camY, posZ = camZ;
        const hvX = posY * rdz - posZ * rdy;
        const hvY = posZ * rdx - posX * rdz;
        const hvZ = posX * rdy - posY * rdx;
        const h2 = hvX*hvX + hvY*hvY + hvZ*hvZ;

        let colAcc = 0;
        let T = 1;
        let esc = false;
        let rmin = 99;

        for (let i = 0; i < 120; i++) {
          const r = Math.sqrt(posX*posX + posY*posY + posZ*posZ);
          if (r < 1) break;
          if (r > 60 && posX*rdx + posY*rdy + posZ*rdz > 0) { esc = true; break; }

          const dt = clamp(0.05 * (r - 0.8), 0.02, 0.6);

          // Gravity
          const r5 = r*r*r*r*r;
          const gx = -1.5 * h2 * posX / r5 * dt;
          const gy = -1.5 * h2 * posY / r5 * dt;
          const gz = -1.5 * h2 * posZ / r5 * dt;
          rdx += gx; rdy += gy; rdz += gz;
          const vLen2 = Math.sqrt(rdx*rdx + rdy*rdy + rdz*rdz);
          rdx /= vLen2; rdy /= vLen2; rdz /= vLen2;

          const npX = posX + rdx * dt;
          const npY = posY + rdy * dt;
          const npZ = posZ + rdz * dt;

          const rr = Math.sqrt(posX*posX + posZ*posZ);
          const env = smoothstep(3 - 0.3, 3 + 1, rr) * (1 - smoothstep(7.5 - 3, 7.5, rr));
          const k = Math.pow(3 / Math.max(rr, 3), 1.2);

          if (env > 0.001) {
            const H = 0.10 + 0.04 * rr;
            const bm = beam(posX, posY, posZ, rdx, rdy, rdz, Math.max(rr, 3));
            const heatVal = heat(0.9 * k * bm);
            colAcc += T * heatVal * Math.exp(-Math.abs(posY) / H) * env * k * bm * bm * dt * 0.05;
          }

          rmin = Math.min(rmin, r);

          // Disk intersection
          if (posY * npY < 0) {
            const tHit = posY / (posY - npY);
            const hitX = posX + rdx * dt * tHit;
            const hitZ = posZ + rdz * dt * tHit;
            const rh = Math.sqrt(hitX*hitX + hitZ*hitZ);
            if (rh > 3 && rh < 7.5) {
              const om = Math.sqrt(0.5 / (rh*rh*rh));
              const ang = Math.atan2(hitZ, hitX);
              const u = ((ang + om * simTime) / (2*Math.PI) + 0.012 * Math.sin(rh * 2.3 - simTime * 0.35)) % 1;
              const u2 = ((ang + om * simTime * 0.8 + 1.7) / (2*Math.PI)) % 1;
              const n = 0.6 * fbm(u, rh) + 0.4 * fbm(u2, rh * 1.7 + 5);
              const e = smoothstep(3, 3.4, rh) * (1 - smoothstep(7.5 - 3, 7.5, rh));
              const a = clamp(e * mix(0.4, 1, smoothstep(0.15, 0.7, n)), 0, 1);

              const sh = beam(hitX, 0, hitZ, rdx, rdy, rdz, rh);
              const I = Math.pow(3/rh, 1.2) * sh*sh*sh * (0.55 + 0.9 * n);
              const heatVal = heat(Math.pow(3/rh, 0.75) * sh);
              colAcc += T * a * heatVal * I * 1.8;
              T *= 1 - a;
              if (T < 0.02) break;
            }
          }

          posX = npX; posY = npY; posZ = npZ;
        }

        // Photon ring
        if (esc) colAcc += T * 0.95 * Math.exp(-Math.pow((rmin - 1.5) * 8, 2)) * 0.35;

        // Stars
        if (esc) colAcc += T * stars(rdx, rdy, rdz);

        // Tonemap + dither
        colAcc = 1 - Math.exp(-colAcc * 2.2);
        const mask = 1 - smoothstep(0.4, 0.5, Math.sqrt(uvX*uvX + uvY*uvY));
        const alpha = esc ? Math.max(colAcc, Math.max(colAcc, colAcc)) : 1;
        colAcc = Math.max(colAcc + (Math.random() - 0.5) / 255 * alpha, 0) * mask;

        // Map to ASCII
        const idx = Math.floor(colAcc * RAMP_LEN);
        line += RAMP[clamp(idx, 0, RAMP_LEN)];
      }
      // Draw line
      ctx.fillStyle = '#1a1a2e';
      ctx.fillText(line, 0, row * LINE_HEIGHT * dpr);
    }

    raf = requestAnimationFrame(drawFrame);
  }

  // Input handlers
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    lastInput = performance.now();
    canvas.style.cursor = 'grabbing';
  });

  canvas.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    lastInput = performance.now();
    vyaw = -(e.clientX - drag.x) * 0.006;
    vpitch = (e.clientY - drag.y) * 0.006;
    tgt.yaw += vyaw;
    tgt.pitch = clamp(tgt.pitch + vpitch, -1.45, 1.45);
    drag.x = e.clientX;
    drag.y = e.clientY;
  });

  ['pointerup', 'pointercancel'].forEach(ev =>
    canvas.addEventListener(ev, () => {
      drag = null;
      canvas.style.cursor = 'grab';
    })
  );

  canvas.addEventListener('dblclick', () => {
    tgt.yaw = CFG.yaw;
    tgt.pitch = CFG.pitch;
    vyaw = vpitch = 0;
  });

  canvas.addEventListener('keydown', e => {
    const s = 0.12;
    switch (e.key) {
      case 'ArrowLeft': tgt.yaw -= s; break;
      case 'ArrowRight': tgt.yaw += s; break;
      case 'ArrowUp': tgt.pitch = clamp(tgt.pitch + s, -1.45, 1.45); break;
      case 'ArrowDown': tgt.pitch = clamp(tgt.pitch - s, -1.45, 1.45); break;
      default: return;
    }
    e.preventDefault();
    lastInput = performance.now();
  });

  canvas.style.cursor = 'grab';
  canvas.tabIndex = 0;

  // Observers
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([en]) => {
    cancelAnimationFrame(raf);
    if (en.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(drawFrame); }
  }).observe(canvas);

  // Initialize
  init();
})();