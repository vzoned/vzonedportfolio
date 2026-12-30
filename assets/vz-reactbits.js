/* ============================================================================
   VZONED x ReactBits Shared Runtime (Pure Vanilla JS + WebGL2 Ports)
   - window.VZReactBits.initVzGlassFilters
   - window.VZReactBits.initSpecularButton / enhanceSpecularButtons / disposeSpecularButtons
   - window.VZReactBits.initPillNav
   - window.VZReactBits.initTiltedCard / enhanceTiltedCards
   - window.VZReactBits.initReflectiveCard
============================================================================ */
(function (global) {
  'use strict';

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const wrap01 = (v) => v - Math.floor(v);

  /* -------------------------------------------------------------------------
     1. @react-bits/GlassSurface-JS-CSS (Chromatic RGB Displacement Filters)
  ------------------------------------------------------------------------- */
  function buildGlassDisplacementUrl(width, height, borderRadius, opts) {
    const o = Object.assign({
      borderWidth: 0.07,
      brightness: 50,
      opacity: 0.93,
      blur: 11,
      mixBlendMode: 'difference'
    }, opts || {});

    const w = Math.max(40, Math.round(width));
    const h = Math.max(24, Math.round(height));
    const r = Math.min(borderRadius, Math.min(w, h) * 0.5);
    const edge = Math.min(w, h) * (o.borderWidth * 0.5);
    const uid = Math.random().toString(36).slice(2, 8);

    const svg =
      '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
      '<linearGradient id="rg-' + uid + '" x1="100%" y1="0%" x2="0%" y2="0%">' +
      '<stop offset="0%" stop-color="#0000"/>' +
      '<stop offset="100%" stop-color="red"/>' +
      '</linearGradient>' +
      '<linearGradient id="bg-' + uid + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#0000"/>' +
      '<stop offset="100%" stop-color="blue"/>' +
      '</linearGradient>' +
      '<filter id="sf-' + uid + '" filterUnits="userSpaceOnUse" x="0" y="0" width="' + w + '" height="' + h + '" color-interpolation-filters="sRGB">' +
      '<feGaussianBlur stdDeviation="' + o.blur + '"/>' +
      '</filter>' +
      '</defs>' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="black"/>' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="' + r + '" fill="url(#rg-' + uid + ')"/>' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="' + r + '" fill="url(#bg-' + uid + ')" style="mix-blend-mode:' + o.mixBlendMode + '"/>' +
      '<rect x="' + edge + '" y="' + edge + '" width="' + Math.max(2, w - edge * 2) + '" height="' + Math.max(2, h - edge * 2) + '" rx="' + r + '" fill="hsl(0 0% ' + o.brightness + '% / ' + o.opacity + ')" filter="url(#sf-' + uid + ')"/>' +
      '</svg>';

    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  function createChromaticGlassFilterMarkup(id, width, height, radius, cfg) {
    const o = Object.assign({
      distortionScale: -180,
      redOffset: 0,
      greenOffset: 10,
      blueOffset: 20,
      displace: 0.5,
      borderWidth: 0.07,
      brightness: 50,
      opacity: 0.93,
      blur: 11
    }, cfg || {});

    const href = buildGlassDisplacementUrl(width, height, radius, o);
    const scaleR = o.distortionScale + o.redOffset;
    const scaleG = o.distortionScale + o.greenOffset;
    const scaleB = o.distortionScale + o.blueOffset;

    return (
      '<filter id="' + id + '" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%">' +
      '<feImage href="' + href + '" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scaleR + '" xChannelSelector="R" yChannelSelector="G" result="dispRed"/>' +
      '<feColorMatrix in="dispRed" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scaleG + '" xChannelSelector="R" yChannelSelector="G" result="dispGreen"/>' +
      '<feColorMatrix in="dispGreen" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + scaleB + '" xChannelSelector="R" yChannelSelector="G" result="dispBlue"/>' +
      '<feColorMatrix in="dispBlue" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue"/>' +
      '<feBlend in="red" in2="green" mode="screen" result="rg"/>' +
      '<feBlend in="rg" in2="blue" mode="screen" result="output"/>' +
      '<feGaussianBlur in="output" stdDeviation="' + o.displace + '"/>' +
      '</filter>'
    );
  }

  function initVzGlassFilters() {
    let defs = document.querySelector('#vzGlassSvgDefs');
    if (!defs) {
      let svg = document.querySelector('svg[color-interpolation-filters="sRGB"]');
      if (!svg) {
        svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('color-interpolation-filters', 'sRGB');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none;opacity:0;';
        document.body.prepend(svg);
      }
      defs = svg.querySelector('defs');
      if (!defs) {
        defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        svg.appendChild(defs);
      }
      defs.id = 'vzGlassSvgDefs';
    }

    const vw = Math.max(320, Math.min(1240, global.innerWidth || 1200));
    const markup = [
      createChromaticGlassFilterMarkup('vzLiquidGlassFilter', 360, 220, 22, {
        distortionScale: -48,
        redOffset: 0,
        greenOffset: 6,
        blueOffset: 12,
        displace: 0.4,
        borderWidth: 0.05,
        brightness: 50,
        opacity: 0.95,
        blur: 11
      }),
      createChromaticGlassFilterMarkup('vzGlassFilterNav', vw, 72, 36, {
        distortionScale: -48,
        redOffset: 0,
        greenOffset: 6,
        blueOffset: 12,
        displace: 0.4,
        borderWidth: 0.04,
        brightness: 50,
        opacity: 0.96,
        blur: 11
      }),
      createChromaticGlassFilterMarkup('vzGlassFilterCard', 340, 260, 24, {
        distortionScale: -64,
        redOffset: 0,
        greenOffset: 8,
        blueOffset: 16,
        displace: 0.45,
        borderWidth: 0.06,
        brightness: 50,
        opacity: 0.95,
        blur: 11
      }),
      createChromaticGlassFilterMarkup('vzGlassFilterSection', vw, 520, 38, {
        distortionScale: -72,
        redOffset: 0,
        greenOffset: 8,
        blueOffset: 16,
        displace: 0.45,
        borderWidth: 0.06,
        brightness: 50,
        opacity: 0.95,
        blur: 11
      })
    ].join('');

    ['vzLiquidGlassFilter', 'vzGlassFilterNav', 'vzGlassFilterCard', 'vzGlassFilterSection'].forEach((id) => {
      const old = document.getElementById(id);
      if (old) old.remove();
    });
    defs.insertAdjacentHTML('beforeend', markup);

    document.querySelectorAll('main > section:not(#hero):not(#clients):not([data-no-section-glass])').forEach((sec) => {
      sec.classList.add('vz-section-glass');
    });
  }

  /* -------------------------------------------------------------------------
     2. @react-bits/SpecularButton-JS-CSS (Pure WebGL2 Rim Specular Pool)
  ------------------------------------------------------------------------- */
  const SB_PAD = 24;
  const SB_TAU = Math.PI * 2;
  const SB_VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;
  const SB_FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uRadius;
uniform float uPx;
uniform float uSpot;
uniform vec2 uEntry;
uniform vec3 uLineColor;
uniform vec3 uBaseColor;
uniform float uIntensity;
uniform vec2 uWindow;
uniform float uThickness;
uniform float uGlow;
out vec4 outColor;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float loopPosition(vec2 p, vec2 b, float r) {
  vec2 inner = b - r;
  float arc = 1.5707963 * r;
  float quarter = inner.x + inner.y + arc;
  vec2 a = abs(p);
  vec2 q = a - inner;
  float s = q.x > 0.0 && q.y > 0.0
    ? inner.y + atan(q.y, q.x) * r
    : (q.x > q.y ? min(a.y, inner.y) : inner.y + arc + inner.x - min(a.x, inner.x));
  if (p.x < 0.0) s = p.y >= 0.0 ? 2.0 * quarter - s : 2.0 * quarter + s;
  else if (p.y < 0.0) s = 4.0 * quarter - s;
  return s / max(4.0 * quarter, 0.0001);
}

float lobe(float position, float center) {
  float gap = abs(fract(position - center + 0.5) - 0.5);
  return 1.0 - smoothstep(uWindow.x, uWindow.x + uWindow.y, gap);
}

void main() {
  vec2 p = gl_FragCoord.xy - uCenter;
  float d = roundedBox(p, uHalf, uRadius);
  float position = loopPosition(p, uHalf, uRadius);
  float key = lobe(position, uSpot);
  float back = lobe(position, uSpot + 0.5);
  float streak = key + back * 0.45;
  float width = max(uThickness * uPx * mix(1.0, max(key, back), 0.6), 0.35);
  float band = smoothstep(-width - 0.6, -width + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float hair = smoothstep(-uPx - 0.6, -uPx + 0.6, d) * (1.0 - smoothstep(-0.6, 0.6, d));
  float inside = 1.0 - smoothstep(-0.6, 0.6, d);
  vec2 pool = (p - uEntry) / (uHalf.y * vec2(1.6, 1.1));
  float glow = streak * 0.2 * exp(-abs(d + width * 0.5) / (5.0 * uPx)) + inside * 0.08 * exp(-dot(pool, pool));
  float light = clamp((band * streak + glow * uGlow) * uIntensity, 0.0, 1.0);
  vec4 base = vec4(uBaseColor, 1.0) * hair * 0.6;
  outColor = vec4(uLineColor, 1.0) * light + base * (1.0 - light);
}`;

  const sbInstances = new WeakMap();
  const sbRegistry = new Set();

  function sbLoopPosition(x, y, halfX, halfY, r) {
    const innerX = halfX - r;
    const innerY = halfY - r;
    const arc = (Math.PI / 2) * r;
    const quarter = innerX + innerY + arc;
    const ax = Math.abs(x);
    const ay = Math.abs(y);
    const qx = ax - innerX;
    const qy = ay - innerY;
    let s;
    if (qx > 0 && qy > 0) s = innerY + Math.atan2(qy, qx) * r;
    else if (qx > qy) s = Math.min(ay, innerY);
    else s = innerY + arc + innerX - Math.min(ax, innerX);
    if (x < 0) s = y >= 0 ? 2 * quarter - s : 2 * quarter + s;
    else if (y < 0) s = 4 * quarter - s;
    return wrap01(s / Math.max(4 * quarter, 0.0001));
  }

  function sbRimPoint(position, halfX, halfY, r) {
    const innerX = halfX - r;
    const innerY = halfY - r;
    const arc = (Math.PI / 2) * r;
    const quarter = innerX + innerY + arc;
    let s = wrap01(position) * 4 * quarter;
    let signX = 1;
    let signY = 1;
    if (s > 3 * quarter) { s = 4 * quarter - s; signY = -1; }
    else if (s > 2 * quarter) { s -= 2 * quarter; signX = -1; signY = -1; }
    else if (s > quarter) { s = 2 * quarter - s; signX = -1; }
    let x = innerX - (s - innerY - arc);
    let y = halfY;
    if (s <= innerY) { x = halfX; y = s; }
    else if (s <= innerY + arc) {
      const angle = (s - innerY) / Math.max(r, 0.0001);
      x = innerX + Math.cos(angle) * r;
      y = innerY + Math.sin(angle) * r;
    }
    return [x * signX, y * signY];
  }

  function sbLinkProgram(gl) {
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
      gl.deleteShader(sh);
      return null;
    };
    const v = compile(gl.VERTEX_SHADER, SB_VERTEX);
    const f = compile(gl.FRAGMENT_SHADER, SB_FRAGMENT);
    const prog = v && f ? gl.createProgram() : null;
    if (!v || !f || !prog) {
      if (v) gl.deleteShader(v);
      if (f) gl.deleteShader(f);
      return null;
    }
    gl.attachShader(prog, v);
    gl.attachShader(prog, f);
    gl.bindAttribLocation(prog, 0, 'aPosition');
    gl.linkProgram(prog);
    gl.deleteShader(v);
    gl.deleteShader(f);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) return prog;
    gl.deleteProgram(prog);
    return null;
  }

  function initSpecularButton(button, opts) {
    if (!button) return null;
    if (sbInstances.has(button)) return sbInstances.get(button);

    const s = Object.assign({
      size: 'md',
      radius: 18,
      tint: '#ffffff',
      tintOpacity: 0.04,
      blur: 11,
      textColor: '#f5f5f5',
      lineColor: '#ffffff',
      baseColor: '#525252',
      intensity: 1,
      idleIntensity: 0.35,
      shineSize: 10,
      shineFade: 34,
      thickness: 1.2,
      glow: 1,
      speed: 0.35,
      followMouse: true,
      proximity: 250,
      autoAnimate: false,
      primary: false
    }, opts || {});

    if (!button.querySelector('.specular-button__label')) {
      const labelSpan = document.createElement('span');
      labelSpan.className = 'specular-button__label';
      while (button.firstChild) labelSpan.appendChild(button.firstChild);
      const glCanvas = document.createElement('canvas');
      glCanvas.className = 'specular-button__light';
      glCanvas.setAttribute('aria-hidden', 'true');
      button.appendChild(glCanvas);
      button.appendChild(labelSpan);
    }

    button.classList.add('specular-button', 'specular-button--' + s.size);
    if (s.primary) button.classList.add('specular-button--primary');
    button.style.setProperty('--sb-radius', s.radius + 'px');
    button.style.setProperty('--sb-tint', s.tint);
    button.style.setProperty('--sb-tint-opacity', String(s.tintOpacity));
    button.style.setProperty('--sb-blur', s.blur + 'px');
    button.style.setProperty('--sb-text-color', s.textColor);

    const canvas = button.querySelector('.specular-button__light');
    const gl = canvas && canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false
    });

    if (!gl) {
      const stub = { update: () => {}, dispose: () => {} };
      sbInstances.set(button, stub);
      return stub;
    }

    const program = sbLinkProgram(gl);
    if (!program) {
      const stub = { update: () => {}, dispose: () => {} };
      sbInstances.set(button, stub);
      return stub;
    }

    const uniforms = {};
    ['uCenter', 'uHalf', 'uRadius', 'uPx', 'uSpot', 'uEntry', 'uLineColor', 'uBaseColor', 'uIntensity', 'uWindow', 'uThickness', 'uGlow'].forEach((n) => {
      uniforms[n] = gl.getUniformLocation(program, n);
    });

    const buffer = gl.createBuffer();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    const probeCanvas = document.createElement('canvas');
    probeCanvas.width = 1;
    probeCanvas.height = 1;
    const probe = probeCanvas.getContext('2d', { willReadFrequently: true });
    const reduce = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
    const colorCache = new Map();
    const view = { width: 1, height: 1, ratio: 1 };
    const pointer = { x: 0, y: 0, known: false };
    const state = { spot: 0, level: 0, press: 0, ready: false };
    let raf = 0;
    let last = 0;
    let visible = true;
    let disposed = false;

    const toRgb = (val) => {
      if (colorCache.has(val)) return colorCache.get(val);
      let rgb = [1, 1, 1];
      if (probe) {
        probe.clearRect(0, 0, 1, 1);
        probe.fillStyle = '#000000';
        probe.fillStyle = val;
        probe.fillRect(0, 0, 1, 1);
        const px = probe.getImageData(0, 0, 1, 1).data;
        rgb = [px[0] / 255, px[1] / 255, px[2] / 255];
      }
      colorCache.set(val, rgb);
      return rgb;
    };

    const cornerRadius = () => Math.min(s.radius, view.width / 2, view.height / 2);
    const restSpot = () => {
      const r = cornerRadius();
      const inset = r * (1 - Math.SQRT1_2);
      return sbLoopPosition(inset - view.width / 2, view.height / 2 - inset, view.width / 2, view.height / 2, r);
    };

    const aim = () => {
      if (!s.followMouse || button.disabled || !pointer.known) return null;
      const rect = button.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      const scale = rect.width / view.width || 1;
      const halfX = view.width / 2;
      const halfY = view.height / 2;
      const x = (pointer.x - rect.left - rect.width / 2) / scale;
      const y = (rect.top + rect.height / 2 - pointer.y) / scale;
      const distance = Math.hypot(Math.max(Math.abs(x) - halfX, 0), Math.max(Math.abs(y) - halfY, 0));
      const t = clamp(1 - distance / Math.max(1, s.proximity), 0, 1);
      const near = t * t * (3 - 2 * t);
      const nearest = sbLoopPosition(x, y, halfX, halfY, cornerRadius());
      if (distance > 0) return { spot: nearest, near };
      const depth = clamp(Math.min(halfX - Math.abs(x), halfY - Math.abs(y)) / (Math.max(1, halfY) * 0.8), 0, 1);
      const sway = restSpot() - (x / Math.max(1, halfX)) * 0.06 - (y / Math.max(1, halfY)) * 0.02;
      const offset = sway - nearest - Math.round(sway - nearest);
      return { spot: wrap01(nearest + offset * depth * depth * (3 - 2 * depth)), near };
    };

    const draw = () => {
      if (disposed) return;
      const width = view.width;
      const height = view.height;
      const scaleX = canvas.width / (width + SB_PAD * 2);
      const scaleY = canvas.height / (height + SB_PAD * 2);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(uniforms.uCenter, (SB_PAD + width / 2) * scaleX, (SB_PAD + height / 2) * scaleY);
      gl.uniform2f(uniforms.uHalf, (width / 2) * scaleX, (height / 2) * scaleY);
      gl.uniform1f(uniforms.uRadius, Math.min(s.radius, width / 2, height / 2) * scaleX);
      gl.uniform1f(uniforms.uPx, view.ratio);
      const r = Math.min(s.radius, width / 2, height / 2);
      const pt = sbRimPoint(state.spot, width / 2, height / 2, r);
      const pull = 1 - Math.min(0.35 * (height / 2), Math.hypot(pt[0], pt[1])) / Math.max(Math.hypot(pt[0], pt[1]), 0.0001);
      gl.uniform1f(uniforms.uSpot, state.spot);
      gl.uniform2f(uniforms.uEntry, pt[0] * pull * scaleX, pt[1] * pull * scaleY);
      gl.uniform3fv(uniforms.uLineColor, toRgb(s.lineColor));
      gl.uniform3fv(uniforms.uBaseColor, toRgb(s.baseColor));
      gl.uniform1f(uniforms.uIntensity, s.intensity * (state.level + state.press * 0.8));
      gl.uniform2f(uniforms.uWindow, s.shineSize / 360 + state.press * 0.06, s.shineFade / 360 + 0.0001);
      gl.uniform1f(uniforms.uThickness, s.thickness);
      gl.uniform1f(uniforms.uGlow, s.glow);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
    };

    const frame = (now) => {
      raf = 0;
      if (!visible || disposed) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const target = aim();
      const spinning = s.autoAnimate && !reduce;
      const steering = Boolean(target) && target.near > 0;
      if (!state.ready) {
        state.spot = restSpot();
        state.level = s.autoAnimate ? 1 : clamp(s.idleIntensity, 0, 1);
        state.ready = true;
      }
      let diff = 0;
      if (spinning && !steering) state.spot = wrap01(state.spot + (s.speed / SB_TAU) * dt);
      else {
        diff = (steering ? target.spot : restSpot()) - state.spot;
        diff -= Math.round(diff);
        state.spot = wrap01(state.spot + diff * (1 - Math.exp(-dt * 8)));
      }
      const level = s.autoAnimate ? 1 : s.idleIntensity + (1 - s.idleIntensity) * (target ? target.near : 0);
      state.level += (level - state.level) * (1 - Math.exp(-dt * 7));
      state.press *= Math.exp(-dt * 5);
      draw();
      const settling = Math.abs(diff) > 0.0002 || Math.abs(level - state.level) > 0.001 || state.press > 0.002;
      if (settling || (spinning && !steering)) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const wake = () => {
      if (!disposed && !raf && visible) raf = requestAnimationFrame(frame);
    };

    const measure = () => {
      view.width = Math.max(1, button.offsetWidth || button.getBoundingClientRect().width || 120);
      view.height = Math.max(1, button.offsetHeight || button.getBoundingClientRect().height || 42);
      view.ratio = Math.min(global.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round((view.width + SB_PAD * 2) * view.ratio));
      canvas.height = Math.max(1, Math.round((view.height + SB_PAD * 2) * view.ratio));
      if (state.ready) draw();
      wake();
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.known = true;
      if (visible) {
        const rect = button.getBoundingClientRect();
        const margin = s.proximity + 80;
        if (
          e.clientX >= rect.left - margin &&
          e.clientX <= rect.right + margin &&
          e.clientY >= rect.top - margin &&
          e.clientY <= rect.bottom + margin
        ) {
          wake();
        }
      }
    };
    const onPointerDown = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.known = true;
      if (!button.disabled) state.press = 1;
      wake();
    };
    const onPointerEnd = (e) => {
      if (e.pointerType === 'mouse') return;
      pointer.known = false;
      wake();
    };
    const onPointerLeave = () => {
      pointer.known = false;
      wake();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(button);
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    io.observe(button);

    global.addEventListener('pointermove', onPointerMove, { passive: true });
    global.addEventListener('pointerup', onPointerEnd, { passive: true });
    global.addEventListener('pointercancel', onPointerEnd, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    button.addEventListener('pointerdown', onPointerDown);
    measure();

    const api = {
      update(nextOpts) {
        Object.assign(s, nextOpts || {});
        if (nextOpts && nextOpts.lineColor) button.style.setProperty('--sb-text-color', s.textColor);
        wake();
      },
      dispose() {
        if (disposed) return;
        disposed = true;
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        global.removeEventListener('pointermove', onPointerMove);
        global.removeEventListener('pointerup', onPointerEnd);
        global.removeEventListener('pointercancel', onPointerEnd);
        document.documentElement.removeEventListener('pointerleave', onPointerLeave);
        button.removeEventListener('pointerdown', onPointerDown);
        gl.deleteBuffer(buffer);
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        sbInstances.delete(button);
        sbRegistry.delete(api);
      }
    };
    sbInstances.set(button, api);
    sbRegistry.add(api);
    return api;
  }

  function enhanceSpecularButtons(root, opts) {
    const scope = root || document;
    const targets = scope.querySelectorAll('.btn-primary-vz, .btn-ghost-vz, .hire-btn, [data-specular-btn="true"]');
    const created = [];
    targets.forEach((el) => {
      const isPrimary = el.classList.contains('btn-primary-vz') || el.classList.contains('hire-btn') || el.dataset.specularVariant === 'primary';
      const isSm = el.classList.contains('hire-btn') || el.dataset.specularSize === 'sm';
      const ctrl = initSpecularButton(el, Object.assign({
        size: isSm ? 'sm' : 'lg',
        radius: 18,
        tint: isPrimary ? '#9d50bb' : '#ffffff',
        tintOpacity: isPrimary ? 0.42 : 0.04,
        textColor: '#f5f5f5',
        lineColor: '#ffffff',
        baseColor: isPrimary ? '#c084fc' : '#525252',
        intensity: 1,
        idleIntensity: 0.35,
        shineSize: 10,
        shineFade: 34,
        thickness: 1.2,
        glow: 1,
        followMouse: true,
        proximity: 250,
        primary: isPrimary
      }, opts || {}));
      if (ctrl) created.push(ctrl);
    });
    return created;
  }

  function disposeSpecularButtons(root) {
    const scope = root || document;
    scope.querySelectorAll('.specular-button').forEach((el) => {
      const inst = sbInstances.get(el);
      if (inst && inst.dispose) inst.dispose();
    });
  }

  /* -------------------------------------------------------------------------
     3. @react-bits/PillNav-JS-CSS (Spring Dot + Circular Fill + Responsive)
  ------------------------------------------------------------------------- */
  const PN_THEMES = {
    dark: {
      '--pn-surface': 'rgba(22, 24, 34, 0.56)',
      '--pn-solid': '#26232e',
      '--pn-edge': 'rgba(255, 255, 255, 0.14)',
      '--pn-rim': 'rgba(255, 255, 255, 0.12)',
      '--pn-shadow': '0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)',
      '--pn-text': 'rgba(244, 244, 245, 0.72)',
      '--pn-strong': '#f4f4f5',
      '--pn-pill': 'linear-gradient(180deg, #ffffff 0%, #ebebf0 100%)',
      '--pn-pill-ink': '#121016',
      '--pn-pill-shadow': 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 6px 16px -6px rgba(0, 0, 0, 0.6)',
      '--pn-dot': '#f4f4f5',
      '--pn-ring': 'rgba(244, 244, 245, 0.55)',
      '--pn-row-hover': 'rgba(255, 255, 255, 0.08)',
      '--pn-tile': 'linear-gradient(180deg, rgba(64, 58, 82, 0.68) 0%, rgba(36, 32, 48, 0.78) 100%)',
      '--pn-tile-rim': 'inset 0 0 0 1px rgba(255, 255, 255, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 4px 10px -4px rgba(0, 0, 0, 0.7)'
    },
    light: {
      '--pn-surface': 'rgba(245, 246, 250, 0.82)',
      '--pn-solid': '#f0f0f3',
      '--pn-edge': 'rgba(24, 24, 27, 0.10)',
      '--pn-rim': 'rgba(255, 255, 255, 0.95)',
      '--pn-shadow': '0 22px 44px -22px rgba(24, 24, 27, 0.25), 0 6px 16px -10px rgba(24, 24, 27, 0.12)',
      '--pn-text': 'rgba(24, 24, 27, 0.65)',
      '--pn-strong': '#18181b',
      '--pn-pill': 'linear-gradient(180deg, #2c2c31 0%, #18181b 100%)',
      '--pn-pill-ink': '#ffffff',
      '--pn-pill-shadow': 'inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 6px 14px -6px rgba(24, 24, 27, 0.45)',
      '--pn-dot': '#18181b',
      '--pn-ring': 'rgba(24, 24, 27, 0.45)',
      '--pn-row-hover': 'rgba(24, 24, 27, 0.06)',
      '--pn-tile': 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
      '--pn-tile-rim': 'inset 0 0 0 1px rgba(24, 24, 27, 0.09), inset 0 1px 0 rgba(255, 255, 255, 1), 0 4px 10px -5px rgba(24, 24, 27, 0.2)'
    }
  };

  const PN_SIZES = {
    sm: { '--pn-h': '36px', '--pn-pad': '3px', '--pn-inner': '30px', '--pn-x': '12px', '--pn-font': '13px', '--pn-gap': '6px', '--pn-mark': '18px' },
    md: { '--pn-h': '44px', '--pn-pad': '4px', '--pn-inner': '36px', '--pn-x': '15px', '--pn-font': '14px', '--pn-gap': '8px', '--pn-mark': '24px' },
    lg: { '--pn-h': '52px', '--pn-pad': '5px', '--pn-inner': '42px', '--pn-x': '18px', '--pn-font': '15px', '--pn-gap': '10px', '--pn-mark': '28px' }
  };

  function initPillNav(container, opts) {
    if (!container) return null;
    const cfg = Object.assign({
      logo: 'images/vzoned.png',
      logoAlt: 'VZONED',
      logoHref: 'index.html#hero',
      items: [],
      activeHref: '',
      theme: 'dark',
      layout: 'split',
      size: 'md',
      surface: 'glass',
      itemStyle: 'pill',
      hoverEffect: 'fill',
      indicator: 'dot',
      bounce: 0.3,
      stretch: 0.5,
      collapse: 'auto',
      intro: true,
      extraDrawerHtml: ''
    }, opts || {});

    let activeHref = cfg.activeHref;
    let activeIdx = Math.max(0, cfg.items.findIndex((it) => it.href === activeHref));
    let collapsed = false;
    let open = false;
    let currentTheme = cfg.theme;

    const nav = document.createElement('nav');
    nav.className = 'pill-nav';
    nav.setAttribute('aria-label', 'Main Navigation');
    nav.setAttribute('data-layout', cfg.layout);
    nav.setAttribute('data-items', cfg.itemStyle);

    const applyVars = () => {
      const pal = PN_THEMES[currentTheme] || PN_THEMES.dark;
      const sz = PN_SIZES[cfg.size] || PN_SIZES.md;
      Object.entries(Object.assign({}, pal, sz)).forEach(([k, v]) => nav.style.setProperty(k, v));
      if (cfg.surface === 'glass') nav.style.setProperty('--pn-blur', 'url(#vzGlassFilterNav) blur(18px) saturate(1.6)');
      else if (cfg.surface === 'solid') {
        nav.style.setProperty('--pn-surface', pal['--pn-solid']);
        nav.style.setProperty('--pn-blur', 'none');
      }
    };
    applyVars();

    // Logo bubble
    let markRef = null;
    if (cfg.logo) {
      const logoSpan = document.createElement('span');
      logoSpan.className = 'pill-nav__logo pill-nav__surface';
      const logoLink = document.createElement('a');
      logoLink.href = cfg.logoHref;
      logoLink.className = 'pill-nav__logo-link';
      logoLink.setAttribute('aria-label', cfg.logoAlt);
      markRef = document.createElement('span');
      markRef.className = 'pill-nav__mark';
      const img = document.createElement('img');
      img.src = cfg.logo;
      img.alt = cfg.logoAlt;
      img.draggable = false;
      img.onerror = function () {
        if (global.vzImgFallback) global.vzImgFallback(this, '1n9Ssh-8qKFaGhD7HdQ1XF8neUw6ea5N6', 'VZ');
      };
      markRef.appendChild(img);
      logoLink.appendChild(markRef);
      logoLink.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch' || markRef.getAnimations().length) return;
        markRef.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], {
          duration: 900,
          easing: 'cubic-bezier(0.65, 0, 0.25, 1)'
        });
      });
      logoSpan.appendChild(logoLink);
      const rim = document.createElement('span');
      rim.className = 'pill-nav__rim';
      logoSpan.appendChild(rim);
      nav.appendChild(logoSpan);
    }

    // Main horizontal pill bar
    const bar = document.createElement('div');
    bar.className = 'pill-nav__bar pill-nav__surface';
    const track = document.createElement('div');
    track.className = 'pill-nav__track';
    const list = document.createElement('ul');
    list.className = 'pill-nav__list';

    const fill = cfg.hoverEffect === 'fill';
    const glide = !fill && (cfg.hoverEffect === 'glide' || cfg.indicator === 'pill');
    const slotRefs = [];

    const makeAnchor = (item, cls, textPrefix) => {
      const isAction = !item.href || item.href === '#prompt-tool';
      const el = document.createElement(isAction && !item.href ? 'button' : 'a');
      if (isAction && !item.href) el.type = 'button';
      else el.href = item.href;
      if (item.target) el.target = item.target;
      if (item.rel) el.rel = item.rel;
      if (item.id) el.id = textPrefix ? item.id + textPrefix : item.id;
      el.className = cls;
      return el;
    };

    cfg.items.forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = 'pill-nav__slot';
      const link = makeAnchor(item, 'pill-nav__item', '');
      if (idx === activeIdx) link.setAttribute('aria-current', 'page');

      if (fill) {
        const f = document.createElement('span');
        f.className = 'pill-nav__fill';
        f.setAttribute('aria-hidden', 'true');
        link.appendChild(f);
      }

      const face = document.createElement('span');
      face.className = 'pill-nav__face';
      face.textContent = item.label;
      link.appendChild(face);

      if (fill) {
        const faceAlt = document.createElement('span');
        faceAlt.className = 'pill-nav__face-alt';
        faceAlt.setAttribute('aria-hidden', 'true');
        faceAlt.textContent = item.label;
        link.appendChild(faceAlt);
      }

      link.addEventListener('click', (e) => {
        activeIdx = idx;
        activeHref = item.href || '';
        slotRefs.forEach((s, i) => {
          const a = s.querySelector('.pill-nav__item');
          if (i === idx) a.setAttribute('aria-current', 'page');
          else a.removeAttribute('aria-current');
        });
        if (typeof cfg.onItemClick === 'function') cfg.onItemClick(item, idx, e);
        wake();
      });

      li.appendChild(link);
      list.appendChild(li);
      slotRefs.push(li);
    });

    track.appendChild(list);

    const glideEl = glide ? document.createElement('span') : null;
    if (glideEl) {
      glideEl.className = 'pill-nav__glide';
      glideEl.setAttribute('aria-hidden', 'true');
      track.appendChild(glideEl);
    }

    const dotEl = cfg.indicator === 'dot' ? document.createElement('span') : null;
    if (dotEl) {
      dotEl.className = 'pill-nav__dot';
      dotEl.setAttribute('aria-hidden', 'true');
      track.appendChild(dotEl);
    }

    bar.appendChild(track);
    const barRim = document.createElement('span');
    barRim.className = 'pill-nav__rim';
    bar.appendChild(barRim);
    nav.appendChild(bar);

    // Mobile toggle & panel
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'pill-nav__toggle pill-nav__surface';
    toggleBtn.setAttribute('aria-label', 'Toggle Navigation Menu');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.style.display = 'none';
    toggleBtn.innerHTML = '<span class="pill-nav__burger" aria-hidden="true"><span class="pill-nav__line pill-nav__line--top"></span><span class="pill-nav__line pill-nav__line--bottom"></span></span><span class="pill-nav__rim"></span>';
    nav.appendChild(toggleBtn);

    const panel = document.createElement('div');
    panel.className = 'pill-nav__panel pill-nav__surface';
    panel.style.display = 'none';
    const menu = document.createElement('ul');
    menu.className = 'pill-nav__menu';
    cfg.items.forEach((item, idx) => {
      const li = document.createElement('li');
      const row = makeAnchor(item, 'pill-nav__row', 'Mobile');
      row.textContent = item.label;
      row.addEventListener('click', (e) => {
        activeIdx = idx;
        activeHref = item.href || '';
        setOpen(false);
        if (typeof cfg.onItemClick === 'function') cfg.onItemClick(item, idx, e);
        wake();
      });
      li.appendChild(row);
      menu.appendChild(li);
    });
    panel.appendChild(menu);
    if (cfg.extraDrawerHtml) {
      const extraWrap = document.createElement('div');
      extraWrap.style.marginTop = '10px';
      extraWrap.innerHTML = cfg.extraDrawerHtml;
      panel.appendChild(extraWrap);
    }
    const panelRim = document.createElement('span');
    panelRim.className = 'pill-nav__rim';
    panel.appendChild(panelRim);
    nav.appendChild(panel);

    container.innerHTML = '';
    container.appendChild(nav);

    // Measure element for collapse="auto"
    const measureBox = document.createElement('div');
    measureBox.className = 'pill-nav__measure';
    cfg.items.forEach((it) => {
      const sp = document.createElement('span');
      sp.className = 'pill-nav__ink-item';
      sp.textContent = it.label;
      measureBox.appendChild(sp);
    });
    nav.appendChild(measureBox);

    // Spring physics state for active dot & glide
    const reduce = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
    const rects = [];
    const state = {
      dotX: 0,
      dotV: 0,
      dotAlpha: 0,
      hover: -1,
      raf: 0,
      last: 0
    };

    const measureRects = () => {
      slotRefs.forEach((slot, i) => {
        rects[i] = { left: slot.offsetLeft, width: slot.offsetWidth };
        const reach = Math.ceil(2 * Math.sqrt((slot.offsetWidth / 2) ** 2 + slot.offsetHeight ** 2)) + 2;
        slot.style.setProperty('--pn-fill', reach + 'px');
      });
    };

    const syncSlots = () => {
      slotRefs.forEach((slot, i) => {
        const hovered = state.hover === i;
        slot.toggleAttribute('data-lit', hovered);
        slot.toggleAttribute('data-hover', hovered && fill);
      });
      nav.toggleAttribute('data-dot-lit', fill && state.hover >= 0 && state.hover === activeIdx);
    };

    const renderDot = () => {
      if (!dotEl) return;
      const pull = clamp(Math.abs(state.dotV) / 700, 0, 2.2);
      dotEl.style.transform = 'translate3d(' + state.dotX.toFixed(2) + 'px, 0, 0) scaleX(' + (1 + pull).toFixed(3) + ')';
      dotEl.style.opacity = state.dotAlpha.toFixed(3);
    };

    const tick = (now) => {
      state.raf = 0;
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 1 / 60;
      state.last = now;
      let busy = false;
      const target = rects[activeIdx];
      if (target && !collapsed) {
        const center = target.left + target.width / 2;
        if (state.dotAlpha < 0.02) {
          state.dotX = center;
          state.dotV = 0;
        }
        if (reduce) {
          state.dotX = center;
          state.dotV = 0;
        } else {
          const k = 360;
          const steps = Math.ceil(dt / (1 / 240));
          const h = dt / steps;
          for (let i = 0; i < steps; i++) {
            state.dotV += (-k * (state.dotX - center) - 2 * (1 - 0.5 * cfg.bounce) * Math.sqrt(k) * state.dotV) * h;
            state.dotX += state.dotV * h;
          }
        }
        state.dotAlpha += (1 - state.dotAlpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.1));
        if (Math.abs(state.dotX - center) > 0.05 || Math.abs(state.dotV) > 0.5 || state.dotAlpha < 0.999) busy = true;
      } else {
        state.dotAlpha = 0;
      }
      renderDot();
      if (busy) state.raf = requestAnimationFrame(tick);
      else state.last = 0;
    };

    const wake = () => {
      if (!state.raf) {
        state.last = 0;
        state.raf = requestAnimationFrame(tick);
      }
    };

    slotRefs.forEach((slot, i) => {
      slot.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        state.hover = i;
        syncSlots();
        wake();
      });
    });
    track.addEventListener('pointerleave', () => {
      state.hover = -1;
      syncSlots();
      wake();
    });

    const setOpen = (next) => {
      open = Boolean(next);
      nav.toggleAttribute('data-open', open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        panel.style.display = 'block';
        if (!reduce) {
          const h = panel.offsetHeight;
          const w = panel.offsetWidth;
          panel.animate([
            { clipPath: 'inset(0px 0px ' + Math.max(0, h - 44) + 'px ' + Math.max(0, w - 44) + 'px round 22px)' },
            { clipPath: 'inset(0px 0px 0px 0px round 24px)' }
          ], { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
        }
      } else {
        panel.style.display = 'none';
      }
    };

    toggleBtn.addEventListener('click', () => setOpen(!open));
    document.addEventListener('pointerdown', (e) => {
      if (open && !nav.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (open && e.key === 'Escape') setOpen(false);
    });

    const evaluateCollapse = () => {
      if (cfg.collapse === 'always') collapsed = true;
      else if (cfg.collapse === 'never') collapsed = false;
      else collapsed = (global.innerWidth || 1200) < 1040 || (measureBox.offsetWidth + 80) > Math.max(320, container.clientWidth + 40);

      nav.toggleAttribute('data-collapsed', collapsed);
      bar.style.display = collapsed ? 'none' : 'flex';
      toggleBtn.style.display = collapsed ? 'inline-grid' : 'none';
      if (!collapsed && open) setOpen(false);
      if (!collapsed) {
        requestAnimationFrame(() => {
          measureRects();
          syncSlots();
          wake();
        });
      }
    };

    const ro = new ResizeObserver(evaluateCollapse);
    ro.observe(container);
    evaluateCollapse();

    if (cfg.intro && !reduce && !collapsed) {
      bar.animate([
        { clipPath: 'inset(0px 85% 0px 0px round 22px)' },
        { clipPath: 'inset(0px 0px 0px 0px round 22px)' }
      ], { duration: 760, delay: 90, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measureRects();
        wake();
      }).catch(() => {});
    }

    return {
      setTheme(mode) {
        currentTheme = mode === 'light' ? 'light' : 'dark';
        applyVars();
      },
      setActiveHref(href) {
        const idx = cfg.items.findIndex((it) => it.href === href);
        if (idx < 0 || idx === activeIdx) return;
        activeIdx = idx;
        activeHref = href;
        slotRefs.forEach((s, i) => {
          const a = s.querySelector('.pill-nav__item');
          if (i === idx) a.setAttribute('aria-current', 'page');
          else a.removeAttribute('aria-current');
        });
        syncSlots();
        wake();
      },
      setOpen
    };
  }

  /* -------------------------------------------------------------------------
     4. @react-bits/TiltedCard-JS-CSS (240Hz Spring Tilt, Glare, Edge & Flip)
  ------------------------------------------------------------------------- */
  const tcInstances = new WeakMap();

  function tcStep(st, key, target, omega, zeta, dt) {
    const vKey = 'v' + key;
    const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      st[vKey] += (omega * omega * (target - st[key]) - 2 * zeta * omega * st[vKey]) * h;
      st[key] += st[vKey] * h;
    }
    const settled = Math.abs(target - st[key]) < 0.001 && Math.abs(st[vKey]) < 0.01;
    if (settled) {
      st[key] = target;
      st[vKey] = 0;
    }
    return !settled;
  }

  function initTiltedCard(cardEl, opts) {
    if (!cardEl) return null;
    if (tcInstances.has(cardEl)) return tcInstances.get(cardEl);

    const s = Object.assign({
      rotateAmplitude: 12,
      scaleOnHover: 1.045,
      smoothness: 0.6,
      glare: 0.5,
      shadow: 0.5,
      parallax: 1,
      perspective: 800,
      captionText: '',
      showTooltip: true,
      backHtml: '',
      flipOnClick: false
    }, opts || {});

    cardEl.classList.add('tilted-card');
    cardEl.style.perspective = s.perspective + 'px';

    if (!cardEl.querySelector('.tilted-card__body')) {
      const shadow = document.createElement('div');
      shadow.className = 'tilted-card__shadow';
      shadow.setAttribute('aria-hidden', 'true');

      const body = document.createElement('div');
      body.className = 'tilted-card__body';

      const front = document.createElement('div');
      front.className = 'tilted-card__face tilted-card__front';

      while (cardEl.firstChild) front.appendChild(cardEl.firstChild);

      front.querySelectorAll('img').forEach((img) => img.classList.add('tilted-card__img-parallax'));

      const glareEl = document.createElement('span');
      glareEl.className = 'tilted-card__glare';
      glareEl.setAttribute('aria-hidden', 'true');

      const rimEl = document.createElement('span');
      rimEl.className = 'tilted-card__rim';
      rimEl.setAttribute('aria-hidden', 'true');

      const edgeEl = document.createElement('span');
      edgeEl.className = 'tilted-card__edge';
      edgeEl.setAttribute('aria-hidden', 'true');

      front.appendChild(glareEl);
      front.appendChild(rimEl);
      front.appendChild(edgeEl);
      body.appendChild(front);

      if (s.backHtml) {
        const back = document.createElement('div');
        back.className = 'tilted-card__face tilted-card__back';
        back.setAttribute('aria-hidden', 'true');
        back.innerHTML = s.backHtml + '<span class="tilted-card__glare" aria-hidden="true"></span><span class="tilted-card__rim" aria-hidden="true"></span><span class="tilted-card__edge" aria-hidden="true"></span>';
        body.appendChild(back);
      }

      cardEl.appendChild(shadow);
      cardEl.appendChild(body);

      if (s.showTooltip && s.captionText) {
        const cap = document.createElement('div');
        cap.className = 'tilted-card__caption';
        cap.textContent = s.captionText;
        cardEl.appendChild(cap);
      }
    }

    const body = cardEl.querySelector('.tilted-card__body');
    const shade = cardEl.querySelector('.tilted-card__shadow');
    const caption = cardEl.querySelector('.tilted-card__caption');
    const backFace = cardEl.querySelector('.tilted-card__back');
    const reduced = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

    const st = {
      rx: 0, vrx: 0, ry: 0, vry: 0, lift: 0, vlift: 0,
      flip: 0, vflip: 0, press: 0, vpress: 0, shown: 0, vshown: 0,
      tip: 0, vtip: 0, tx: 0, tyy: 0
    };
    const ptr = { nx: 0, ny: 0, x: 0, y: 0, inside: false, mouse: false, vx: 0, last: 0 };
    const clickDrag = { active: false, x: 0, y: 0, moved: false };
    let isFlipped = false;
    let raf = 0;
    let last = 0;
    let visible = true;

    const frame = (now) => {
      raf = 0;
      const dt = clamp((now - last) / 1000 || 0, 0, 0.05);
      last = Math.max(last, now);
      let busy = false;

      const amp = s.rotateAmplitude * (reduced ? 0.3 : 1);
      const hovering = ptr.inside;
      const inputX = hovering ? ptr.nx : 0;
      const inputY = hovering ? ptr.ny : 0;
      const omega = 20 * Math.pow(0.2, s.smoothness);
      const zeta = 1 - 0.3 * s.smoothness;
      const lifted = hovering ? 1 : 0;

      busy = tcStep(st, 'rx', -inputY * amp, omega, zeta, dt) || busy;
      busy = tcStep(st, 'ry', inputX * amp, omega, zeta, dt) || busy;
      busy = tcStep(st, 'lift', lifted, omega, Math.max(zeta, 0.85), dt) || busy;
      busy = tcStep(st, 'flip', isFlipped ? 180 : 0, reduced ? 18 : 9.5, 0.72, dt) || busy;
      busy = tcStep(st, 'press', clickDrag.active && !clickDrag.moved ? 1 : 0, 26, 0.8, dt) || busy;

      const active = lifted > 0 || st.lift > 0.01 || isFlipped;
      cardEl.toggleAttribute('data-active', active);

      const scale = 1 + (s.scaleOnHover - 1) * st.lift - 0.02 * st.press;
      const rx = st.rx;
      const ry = st.ry;
      const radX = (rx * Math.PI) / 180;
      const radY = (ry * Math.PI) / 180;

      body.style.transform = 'rotateX(' + rx.toFixed(3) + 'deg) rotateY(' + (ry + st.flip).toFixed(3) + 'deg) scale(' + scale.toFixed(4) + ')';
      body.style.setProperty('--tc-px', (Math.sin(radY) * s.parallax).toFixed(4));
      body.style.setProperty('--tc-py', (-Math.sin(radX) * s.parallax).toFixed(4));
      const reach = Math.max(amp, 1);
      body.style.setProperty('--tc-gx', (50 + (ry / reach) * 46).toFixed(2) + '%');
      body.style.setProperty('--tc-gy', (50 - (rx / reach) * 46).toFixed(2) + '%');
      const energy = Math.min(1, Math.hypot(rx, ry) / reach);
      body.style.setProperty('--tc-glare', (s.glare * Math.max(st.lift, energy)).toFixed(3));

      if (shade) {
        const offsetX = -Math.sin(radY) * 20;
        const offsetY = 10 + 14 * st.lift + Math.sin(radX) * 16;
        const turn = Math.abs(Math.cos((st.flip * Math.PI) / 180));
        const spread = scale * (0.88 + 0.04 * st.lift);
        shade.style.transform = 'translate3d(' + offsetX.toFixed(2) + 'px, ' + offsetY.toFixed(2) + 'px, 0) scale(' + (spread * (0.2 + 0.8 * turn)).toFixed(4) + ', ' + spread.toFixed(4) + ')';
        shade.style.opacity = (s.shadow * st.lift).toFixed(3);
      }

      if (caption) {
        const show = s.showTooltip && hovering && !isFlipped ? 1 : 0;
        busy = tcStep(st, 'shown', show, 16, 1, dt) || busy;
        const follow = 1 - Math.exp(-dt / 0.035);
        st.tx += (ptr.x - st.tx) * follow;
        st.tyy += (ptr.y - st.tyy) * follow;
        if (Math.abs(ptr.x - st.tx) + Math.abs(ptr.y - st.tyy) > 0.2) busy = true;
        ptr.vx *= Math.exp(-dt / 0.08);
        busy = tcStep(st, 'tip', reduced ? 0 : clamp(-ptr.vx * 0.012, -14, 14), 18, 0.62, dt) || busy;
        caption.style.transform = 'translate3d(' + st.tx.toFixed(1) + 'px, ' + st.tyy.toFixed(1) + 'px, 0) rotate(' + st.tip.toFixed(2) + 'deg)';
        caption.style.opacity = Math.max(0, st.shown).toFixed(3);
      }

      if (busy && visible) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const track = (e) => {
      const r = cardEl.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const now = performance.now();
      const elapsed = Math.max(8, now - (ptr.last || now - 16)) / 1000;
      ptr.vx += ((x - ptr.x) / elapsed - ptr.vx) * 0.5;
      ptr.last = now;
      ptr.x = x;
      ptr.y = y;
      ptr.nx = clamp((x - r.width / 2) / Math.max(1, r.width / 2), -1, 1);
      ptr.ny = clamp((y - r.height / 2) / Math.max(1, r.height / 2), -1, 1);
    };

    cardEl.addEventListener('pointerenter', (e) => {
      ptr.inside = true;
      ptr.mouse = e.pointerType === 'mouse' || e.pointerType === 'pen';
      const r = cardEl.getBoundingClientRect();
      st.tx = e.clientX - r.left;
      st.tyy = e.clientY - r.top;
      ptr.vx = 0;
      track(e);
      wake();
    });
    cardEl.addEventListener('pointermove', (e) => {
      ptr.inside = true;
      track(e);
      if (clickDrag.active && Math.hypot(e.clientX - clickDrag.x, e.clientY - clickDrag.y) > 6) clickDrag.moved = true;
      wake();
    }, { passive: true });
    cardEl.addEventListener('pointerleave', () => {
      ptr.inside = false;
      ptr.vx = 0;
      wake();
    });
    cardEl.addEventListener('pointerdown', (e) => {
      clickDrag.active = true;
      clickDrag.moved = false;
      clickDrag.x = e.clientX;
      clickDrag.y = e.clientY;
      wake();
    });
    global.addEventListener('pointerup', () => {
      if (!clickDrag.active) return;
      clickDrag.active = false;
      wake();
    }, { passive: true });

    if (s.flipOnClick && backFace) {
      cardEl.addEventListener('click', (e) => {
        if (clickDrag.moved || e.target.closest('a, button')) return;
        isFlipped = !isFlipped;
        cardEl.toggleAttribute('data-flipped', isFlipped);
        backFace.setAttribute('aria-hidden', isFlipped ? 'false' : 'true');
        wake();
      });
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) wake();
    });
    io.observe(cardEl);

    const api = {
      setFlipped(v) {
        if (!backFace) return;
        isFlipped = Boolean(v);
        backFace.setAttribute('aria-hidden', isFlipped ? 'false' : 'true');
        wake();
      },
      wake
    };
    tcInstances.set(cardEl, api);
    return api;
  }

  function enhanceTiltedCards(root, selector, optsFn) {
    const scope = root || document;
    const els = scope.querySelectorAll(selector);
    els.forEach((el) => {
      const o = typeof optsFn === 'function' ? optsFn(el) : (optsFn || {});
      initTiltedCard(el, o);
    });
  }

  /* -------------------------------------------------------------------------
     5. @react-bits/ReflectiveCard-JS-CSS (3-Pass PBR Metallic WebGL2 Card)
  ------------------------------------------------------------------------- */
  const RC_VIEW = 900;
  const RC_OVERSCAN = 1.2;
  const RC_INTRO_MS = 1400;
  const RC_FADE_SEC = 0.35;

  const RC_THEMES = {
    dark: {
      '--rc-base': '#1d1c22',
      '--rc-shadow': '0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)',
      '--rc-ink': '#f4f4f5',
      '--rc-muted': 'rgba(244, 244, 245, 0.62)',
      '--rc-tile': 'linear-gradient(180deg, #3a3644 0%, #27242f 100%)',
      '--rc-tile-edge': 'rgba(255, 255, 255, 0.08)',
      '--rc-tile-highlight': 'rgba(255, 255, 255, 0.14)',
      '--rc-tile-shadow': '0 4px 10px -4px rgba(0, 0, 0, 0.7)',
      '--rc-rim': 'rgba(255, 255, 255, 0.09)',
      '--rc-rim-highlight': 'rgba(255, 255, 255, 0.16)'
    },
    light: {
      '--rc-base': '#e7e7ea',
      '--rc-shadow': '0 22px 44px -22px rgba(24, 24, 27, 0.28), 0 6px 16px -10px rgba(24, 24, 27, 0.14)',
      '--rc-ink': '#18181b',
      '--rc-muted': 'rgba(24, 24, 27, 0.62)',
      '--rc-tile': 'linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)',
      '--rc-tile-edge': 'rgba(24, 24, 27, 0.08)',
      '--rc-tile-highlight': 'rgba(255, 255, 255, 1)',
      '--rc-tile-shadow': '0 4px 10px -5px rgba(24, 24, 27, 0.25)',
      '--rc-rim': 'rgba(24, 24, 27, 0.09)',
      '--rc-rim-highlight': 'rgba(255, 255, 255, 0.85)'
    }
  };

  const RC_VERTEX = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

  const RC_CAPTURE = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uVideo;
uniform sampler2D uCam;
uniform vec4 uVideoMap;
uniform vec4 uCamMap;
uniform vec2 uWeights;
uniform vec2 uLod;
float level(sampler2D source) {
  vec3 mean = pow(textureLod(source, vec2(0.5), 14.0).rgb, vec3(2.2));
  return pow(dot(mean, vec3(0.2126, 0.7152, 0.0722)), 1.0 / 2.2);
}
void main() {
  vec3 color = vec3(0.0);
  float mean = 0.0;
  if (uWeights.x > 0.0) {
    color += textureLod(uVideo, vUv * uVideoMap.xy + uVideoMap.zw, uLod.x).rgb * uWeights.x;
    mean += level(uVideo) * uWeights.x;
  }
  if (uWeights.y > 0.0) {
    color += textureLod(uCam, vUv * uCamMap.xy + uCamMap.zw, uLod.y).rgb * uWeights.y;
    mean += level(uCam) * uWeights.y;
  }
  fragColor = vec4(color, mean);
}`;

  const RC_BLUR = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTexture;
uniform vec2 uStep;
uniform float uSigma;
void main() {
  vec4 sum = texture(uTexture, vUv);
  if (uSigma < 0.35) {
    fragColor = sum;
    return;
  }
  float falloff = -0.5 / (uSigma * uSigma);
  int radius = int(min(ceil(uSigma * 2.8), 40.0));
  float total = 1.0;
  for (int i = 1; i <= 40; i++) {
    if (i > radius) break;
    float offset = float(i);
    float weight = exp(offset * offset * falloff);
    sum += (texture(uTexture, vUv + uStep * offset) + texture(uTexture, vUv - uStep * offset)) * weight;
    total += 2.0 * weight;
  }
  fragColor = sum / total;
}`;

  const RC_PLATE = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uEnv;
uniform vec2 uEnvSize;
uniform vec2 uSize;
uniform float uRadius;
uniform float uScale;
uniform mat3 uRotate;
uniform float uCapture;
uniform float uBlur;
uniform float uRough;
uniform float uMetal;
uniform vec3 uTint;
uniform float uGray;
uniform float uWarp;
uniform float uWarpScale;
uniform float uShine;
uniform float uBevel;
uniform float uGlare;
uniform vec2 uPointer;
uniform float uTheme;

const float VIEW = ${RC_VIEW.toFixed(1)};
const float OVERSCAN = ${RC_OVERSCAN.toFixed(2)};
const float CONTENT = 46.0;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}

vec3 gradientNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  vec2 ga = hash2(i);
  vec2 gb = hash2(i + vec2(1.0, 0.0));
  vec2 gc = hash2(i + vec2(0.0, 1.0));
  vec2 gd = hash2(i + vec2(1.0, 1.0));
  float va = dot(ga, f);
  float vb = dot(gb, f - vec2(1.0, 0.0));
  float vc = dot(gc, f - vec2(0.0, 1.0));
  float vd = dot(gd, f - vec2(1.0, 1.0));
  float k = va - vb - vc + vd;
  float value = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
  vec2 slope = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd) + du * (u.yx * k + vec2(vb, vc) - va);
  return vec3(value, slope);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float erf(float x) {
  float x2 = x * x;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + 0.147 * x2) / (1.0 + 0.147 * x2)));
}

float band(float x, float halfWidth, float sigma) {
  float s = 1.4142136 * max(sigma, 0.0001);
  return 0.5 * (erf((x + halfWidth) / s) - erf((x - halfWidth) / s));
}

float strip(vec2 q, vec2 center, vec2 dir, float halfWidth, vec2 sigma) {
  vec2 normal = vec2(-dir.y, dir.x);
  return band(dot(q - center, normal), halfWidth, length(sigma * normal));
}

const vec2 SWEEP = vec2(0.5, 0.86);
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

float softbox(vec2 q, vec2 sigma) {
  float key = strip(q, vec2(-0.1, -0.16), normalize(SWEEP), 0.022, sigma + 0.018);
  float top = band(q.y + 0.6, 0.12, sigma.y + 0.05);
  float side = band(q.x - 0.46, 0.05, sigma.x + 0.05);
  return key + top * 0.8 + side * 0.35;
}

float room(vec2 q, vec2 sigma) {
  float fall = smoothstep(-0.55, 0.5, q.y);
  float flag = strip(q, vec2(0.24, -0.02), normalize(SWEEP), 0.09, sigma + 0.08);
  return mix(0.85, 0.12, fall) * (1.0 - 0.6 * flag);
}

vec4 sampleEnv(vec2 uv) {
  vec2 st = uv * uEnvSize - 0.5;
  vec2 i = floor(st);
  vec2 f = st - i;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 c0 = (i + 0.5 + w1 / g0 - 1.0) / uEnvSize;
  vec2 c1 = (i + 0.5 + w3 / g1 + 1.0) / uEnvSize;
  vec4 a = texture(uEnv, c0) * g0.x + texture(uEnv, vec2(c1.x, c0.y)) * g1.x;
  vec4 b = texture(uEnv, vec2(c0.x, c1.y)) * g0.x + texture(uEnv, c1) * g1.x;
  return a * g0.y + b * g1.y;
}

vec3 toLinear(vec3 c) {
  return pow(max(c, 0.0), vec3(2.2));
}

void main() {
  vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uSize;
  vec2 halfSize = uSize * 0.5;
  float r = min(uRadius, min(halfSize.x, halfSize.y));
  vec2 corner = abs(p) - halfSize + r;
  vec2 side = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  float d;
  vec2 outward;
  if (corner.x > 0.0 && corner.y > 0.0) {
    d = length(corner) - r;
    outward = normalize(corner) * side;
  } else if (corner.x > corner.y) {
    d = corner.x - r;
    outward = vec2(side.x, 0.0);
  } else {
    d = corner.y - r;
    outward = vec2(0.0, side.y);
  }
  float coverage = clamp(0.5 - d * uScale, 0.0, 1.0);

  float chamferWidth = min(uBevel, max(r, 1.0));
  float chamfer = chamferWidth > 0.01 ? 1.0 - smoothstep(0.0, chamferWidth, -d) : 0.0;
  vec2 slope = outward * chamfer;

  vec2 wp = p / (220.0 * uWarpScale);
  vec3 w1 = gradientNoise(wp);
  vec3 w2 = gradientNoise(wp * 2.07 + 13.7);
  vec2 ripple = (w1.yz + w2.yz * 0.5) * uWarp;
  slope += ripple * 0.008;

  float grain = valueNoise(vec2(p.x * 0.008, p.y * 0.55)) * 0.45 + valueNoise(vec2(p.x * 0.019 + 3.7, p.y * 0.23)) * 0.35 + valueNoise(vec2(p.x * 0.004 + 9.2, p.y * 0.09)) * 0.2;
  float brush = uRough * uRough;
  slope.y += (grain - 0.5) * brush * 0.004;

  vec3 normal = uRotate * normalize(vec3(slope, 1.0));
  vec3 position = uRotate * vec3(p, 0.0);
  vec3 view = normalize(position - vec3(0.0, 0.0, VIEW));
  vec3 bounce = reflect(view, normal);
  vec2 q = bounce.xy / max(bounce.z, 0.2);

  vec2 footprint = fwidth(q);
  vec2 sigma = sqrt(vec2(uBlur / VIEW) * vec2(uBlur / VIEW) + footprint * footprint * 0.5);
  sigma += vec2(0.004, 0.05) * uRough;

  vec2 shift = clamp((q - p / VIEW) * CONTENT + ripple * 10.0, -uSize, uSize);
  vec2 cp = (p + shift) / (uSize * OVERSCAN);
  vec4 reflected = uCapture > 0.0 ? sampleEnv(vec2(0.5 + cp.x, 0.5 - cp.y)) : vec4(0.0, 0.0, 0.0, 1.0);
  vec3 captured = toLinear(reflected.rgb) * (0.5 / max(pow(reflected.a, 2.2), 0.02));
  captured = mix(vec3(dot(captured, LUMA)), captured, 1.0 - uGray);
  captured = pow(max(captured * 1.2, 0.0), vec3(mix(2.0, 1.5, uTheme)));

  vec3 scene = mix(vec3(room(q, sigma)), captured, uCapture * (1.0 - chamfer) * mix(1.0, 0.6, uTheme));
  scene *= 1.0 + (grain - 0.5) * brush * 0.3;

  vec2 toPointer = (uPointer - p) / (120.0 + uBlur * 4.0);
  vec2 spread = toPointer * vec2(1.0, 1.0 / (1.0 + 2.5 * uRough));
  float reach = dot(spread, spread);
  float glint = max(1.0 + 3.0 * dot(slope, toPointer), 0.0);
  float glare = (exp(-reach * 1.6) + exp(-reach * 0.35) * 0.15) * glint * uGlare * (1.0 + 0.8 * (grain - 0.5) * brush);
  float highlight = (softbox(q, sigma) * uShine + glare) * mix(0.4, 1.0, uMetal);

  vec3 dark = vec3(0.005, 0.005, 0.006) + uTint * (scene * 0.05 * uMetal + highlight * 0.36);
  vec3 light = uTint * (vec3(0.83, 0.83, 0.85) * (1.0 - 0.45 * uMetal * (1.0 - clamp(scene, 0.0, 1.0))) + highlight * 0.35);
  vec3 color = mix(dark, light, uTheme);
  color = min(color, 0.7) + 0.3 * (1.0 - exp(-max(color - 0.7, 0.0) / 0.3));
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));

  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  color = clamp(color, 0.0, 1.0);
  fragColor = vec4(color * coverage, coverage);
}`;

  function rcParseColor(val) {
    const text = String(val || '').trim();
    const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
    if (hex) {
      const full = hex[1].length === 3 ? hex[1].replace(/./g, (d) => d + d) : hex[1];
      return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
    }
    const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(text);
    if (rgb) return [rgb[1], rgb[2], rgb[3]].map((c) => clamp(parseFloat(c) / 255, 0, 1));
    return [1, 1, 1];
  }

  function rcCreateRenderer(canvas) {
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false
    });
    if (!gl) return null;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
      gl.deleteShader(sh);
      return null;
    };
    const link = (frag) => {
      const v = compile(gl.VERTEX_SHADER, RC_VERTEX);
      const f = compile(gl.FRAGMENT_SHADER, frag);
      const p = v && f ? gl.createProgram() : null;
      if (!v || !f || !p) {
        if (v) gl.deleteShader(v);
        if (f) gl.deleteShader(f);
        return null;
      }
      gl.attachShader(p, v);
      gl.attachShader(p, f);
      gl.bindAttribLocation(p, 0, 'aPosition');
      gl.linkProgram(p);
      gl.deleteShader(v);
      gl.deleteShader(f);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        gl.deleteProgram(p);
        return null;
      }
      const uniforms = {};
      const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(p, i);
        if (info) uniforms[info.name] = gl.getUniformLocation(p, info.name);
      }
      return { program: p, uniforms };
    };

    const captureProg = link(RC_CAPTURE);
    const blurProg = link(RC_BLUR);
    const plateProg = link(RC_PLATE);
    if (!captureProg || !blurProg || !plateProg) return null;

    const makeTex = (mip, wrap) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
      return t;
    };
    const makeTarget = () => {
      const t = makeTex(false, gl.MIRRORED_REPEAT);
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return { texture: t, framebuffer: fb, width: 1, height: 1 };
    };
    const allocate = (tgt, w, h) => {
      if (tgt.width === w && tgt.height === h) return;
      tgt.width = w;
      tgt.height = h;
      gl.bindTexture(gl.TEXTURE_2D, tgt.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    };

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);

    const textures = { video: makeTex(true, gl.CLAMP_TO_EDGE), cam: makeTex(true, gl.CLAMP_TO_EDGE) };
    const capture = makeTarget();
    const blurX = makeTarget();
    const blurY = makeTarget();
    const rotMat = new Float32Array(9);

    const pass = (tgt, prog) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, tgt ? tgt.framebuffer : null);
      gl.viewport(0, 0, tgt ? tgt.width : canvas.width, tgt ? tgt.height : canvas.height);
      gl.useProgram(prog.program);
      return prog.uniforms;
    };
    const bindTex = (unit, t) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
    };
    const coverMap = (w, h, aspect, mirror) => {
      const r = w / Math.max(1, h);
      const sx = r > aspect ? aspect / r : 1;
      const sy = r > aspect ? 1 : r / aspect;
      const u = mirror ? -sx : sx;
      return [u, -sy, 0.5 - u * 0.5, 0.5 + sy * 0.5];
    };
    const lodFor = (w, h, envW, aspect) => {
      const r = w / Math.max(1, h);
      const vis = w * (r > aspect ? aspect / r : 1);
      return Math.max(0, Math.log2(Math.max(1, vis / Math.max(1, envW))) - 0.5);
    };

    return {
      upload(key, el) {
        try {
          gl.bindTexture(gl.TEXTURE_2D, textures[key]);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
          gl.generateMipmap(gl.TEXTURE_2D);
          return true;
        } catch {
          return false;
        }
      },
      renderEnv({ width, height, scale, blur, roughness, video, cam }) {
        const envScale = clamp(2.5 / Math.max(blur, 0.01), 0.12, scale);
        const envW = Math.max(8, Math.ceil(width * RC_OVERSCAN * envScale));
        const envH = Math.max(8, Math.ceil(height * RC_OVERSCAN * envScale));
        allocate(capture, envW, envH);
        allocate(blurX, envW, envH);
        allocate(blurY, envW, envH);
        const aspect = width / Math.max(1, height);
        const total = 1 - (1 - video.mix) * (1 - cam.mix);
        const camW = total > 0 ? cam.mix / total : 0;

        let u = pass(capture, captureProg);
        bindTex(0, textures.video);
        bindTex(1, textures.cam);
        gl.uniform1i(u.uVideo, 0);
        gl.uniform1i(u.uCam, 1);
        gl.uniform4fv(u.uVideoMap, video.ready ? coverMap(video.width, video.height, aspect, false) : [1, 1, 0, 0]);
        gl.uniform4fv(u.uCamMap, cam.ready ? coverMap(cam.width, cam.height, aspect, true) : [1, 1, 0, 0]);
        gl.uniform2f(u.uWeights, video.ready && total > 0 ? 1 - camW : 0, cam.ready ? camW : 0);
        gl.uniform2f(
          u.uLod,
          video.ready ? lodFor(video.width, video.height, envW, aspect) : 0,
          cam.ready ? lodFor(cam.width, cam.height, envW, aspect) : 0
        );
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        u = pass(blurX, blurProg);
        bindTex(0, capture.texture);
        gl.uniform1i(u.uTexture, 0);
        gl.uniform2f(u.uStep, 1 / envW, 0);
        gl.uniform1f(u.uSigma, blur * envScale);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        u = pass(blurY, blurProg);
        bindTex(0, blurX.texture);
        gl.uniform1i(u.uTexture, 0);
        gl.uniform2f(u.uStep, 0, 1 / envH);
        gl.uniform1f(u.uSigma, (blur * (1 + 1.5 * roughness) + 10 * roughness) * envScale);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      renderPlate({ width, height, rotateX, rotateY, captureAmount, glare, pointerX, pointerY, settings }) {
        const cx = Math.cos(rotateX);
        const sx = Math.sin(rotateX);
        const cy = Math.cos(rotateY);
        const sy = Math.sin(rotateY);
        rotMat.set([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);

        const u = pass(null, plateProg);
        bindTex(0, blurY.texture);
        gl.uniform1i(u.uEnv, 0);
        gl.uniform2f(u.uEnvSize, blurY.width, blurY.height);
        gl.uniform2f(u.uSize, width, height);
        gl.uniform1f(u.uRadius, settings.radius);
        gl.uniform1f(u.uScale, canvas.width / Math.max(1, width));
        gl.uniformMatrix3fv(u.uRotate, false, rotMat);
        gl.uniform1f(u.uCapture, captureAmount);
        gl.uniform1f(u.uBlur, settings.blurStrength);
        gl.uniform1f(u.uRough, settings.roughness);
        gl.uniform1f(u.uMetal, settings.metalness);
        gl.uniform3fv(u.uTint, settings.tintLinear);
        gl.uniform1f(u.uGray, settings.grayscale);
        gl.uniform1f(u.uWarp, settings.warp);
        gl.uniform1f(u.uWarpScale, settings.warpScale);
        gl.uniform1f(u.uShine, settings.shine);
        gl.uniform1f(u.uBevel, settings.bevel);
        gl.uniform1f(u.uGlare, glare);
        gl.uniform2f(u.uPointer, pointerX, pointerY);
        gl.uniform1f(u.uTheme, settings.themeNum);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  }

  function initReflectiveCard(container, opts) {
    if (!container) return null;
    const cfg = Object.assign({
      name: 'Vaibhav Patil',
      role: 'Visual Director · VZONED',
      badge: 'Verified Creator',
      status: 'Available',
      statusColor: '#22c55e',
      idLabel: 'DIGITAL ID · INDORE, IN',
      idValue: 'VZ-2022 1122 5619',
      avatarSrc: 'assets/photos/vaibhav-portrait.webp',
      theme: 'dark',
      webcam: false,
      tint: '#ffffff',
      metalness: 1,
      roughness: 0.3,
      blurStrength: 6,
      shine: 1,
      glare: 0.5,
      grayscale: 1,
      warp: 0.6,
      warpScale: 1,
      bevel: 3,
      tiltStrength: 12,
      radius: 24,
      enableTilt: true,
      intro: true,
      width: 340,
      height: 510
    }, opts || {});

    const badgeSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.3 1.4 2.7-.2 1.2 2.4 2.2 1.5-.2 2.7L21.5 12l-1.3 2.2.2 2.7-2.2 1.5-1.2 2.4-2.7-.2L12 22l-2.3-1.4-2.7.2-1.2-2.4-2.2-1.5.2-2.7L2.5 12l1.3-2.2-.2-2.7 2.2-1.5 1.2-2.4 2.7.2z"/><path d="M9 12l2 2 4-4"/></svg>';
    const fingerprintSvg = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/></svg>';

    const root = document.createElement('div');
    root.className = 'reflective-card';
    const applyCardVars = () => {
      const pal = RC_THEMES[cfg.theme === 'light' ? 'light' : 'dark'];
      Object.entries(pal).forEach(([k, v]) => root.style.setProperty(k, v));
      root.style.setProperty('--rc-width', cfg.width + 'px');
      root.style.setProperty('--rc-height', cfg.height + 'px');
      root.style.setProperty('--rc-radius', cfg.radius + 'px');
      root.style.setProperty('--rc-pad', Math.round(clamp(cfg.radius * 0.85, 18, 24)) + 'px');
      root.style.setProperty('--rc-tile-radius', Math.round(clamp(cfg.radius * 0.5, 8, 14)) + 'px');
      root.style.setProperty('--rc-status', cfg.statusColor);
    };
    applyCardVars();

    root.innerHTML =
      '<div class="reflective-card__body">' +
      '<canvas class="reflective-card__canvas" aria-hidden="true"></canvas>' +
      '<div class="reflective-card__content">' +
      '<div class="reflective-card__header">' +
      '<span class="reflective-card__badge">' + badgeSvg + '<span>' + cfg.badge + '</span></span>' +
      '<span class="reflective-card__status"><span class="reflective-card__dot"></span><span>' + cfg.status + '</span></span>' +
      '</div>' +
      '<div class="reflective-card__avatar-wrap">' +
      '<img class="reflective-card__avatar" src="' + cfg.avatarSrc + '" alt="' + cfg.name + '" onerror="vzImgFallback && vzImgFallback(this, \'1mM896YbFnxQ4O67gG90j7bBQYrqdtye1\', \'VP\')" />' +
      '<div><div style="font-family:\'JetBrains Mono\',monospace;font-size:9.5px;letter-spacing:0.14em;opacity:0.75;text-transform:uppercase;">Visual Director</div>' +
      '<div style="font-size:12px;opacity:0.9;margin-top:2px;">CGI · Motion · Creative AI</div></div>' +
      '</div>' +
      '<div class="reflective-card__identity">' +
      '<h3 class="reflective-card__name">' + cfg.name + '</h3>' +
      '<p class="reflective-card__role">' + cfg.role + '</p>' +
      '</div>' +
      '<div class="reflective-card__footer">' +
      '<div class="reflective-card__id"><span class="reflective-card__label">' + cfg.idLabel + '</span><span class="reflective-card__value">' + cfg.idValue + '</span></div>' +
      '<span class="reflective-card__tile" title="Biometric Creator Pass">' + fingerprintSvg + '</span>' +
      '</div>' +
      '</div>' +
      '<span class="reflective-card__rim"></span>' +
      '</div>' +
      '<video class="reflective-card__media" muted playsinline aria-hidden="true"></video>';

    container.innerHTML = '';
    container.appendChild(root);

    const body = root.querySelector('.reflective-card__body');
    const canvas = root.querySelector('.reflective-card__canvas');
    const camElement = root.querySelector('.reflective-card__media');
    const renderer = rcCreateRenderer(canvas);

    // Offscreen synthetic reflection studio canvas (renders live softbox + portrait glint)
    const studioCanvas = document.createElement('canvas');
    studioCanvas.width = 256;
    studioCanvas.height = 384;
    const sctx = studioCanvas.getContext('2d');
    const portraitImg = new Image();
    let portraitReady = false;
    portraitImg.onload = () => { portraitReady = true; };
    portraitImg.src = cfg.avatarSrc;

    const settings = {
      tintLinear: rcParseColor(cfg.tint).map((c) => Math.pow(c, 2.2)),
      metalness: clamp(cfg.metalness, 0, 1),
      roughness: clamp(cfg.roughness, 0, 1),
      blurStrength: clamp(cfg.blurStrength, 0, 40),
      grayscale: clamp(cfg.grayscale, 0, 1),
      warp: clamp(cfg.warp, 0, 2),
      warpScale: clamp(cfg.warpScale, 0.2, 4),
      shine: clamp(cfg.shine, 0, 3),
      bevel: clamp(cfg.bevel, 0, 16),
      radius: Math.max(0, cfg.radius),
      themeNum: cfg.theme === 'light' ? 1 : 0
    };

    const reduced = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
    const xAxis = { p: 0, v: 0, target: 0 };
    const yAxis = { p: 0, v: 0, target: 0 };
    const light = { p: 0, target: 0 };
    const pointer = { x: 0, y: 0 };
    const size = { width: cfg.width, height: cfg.height, scale: 1 };
    const studioSrc = { ready: false, width: studioCanvas.width, height: studioCanvas.height, mix: 0 };
    const camSrc = { element: camElement, src: '', time: -1, ready: false, failed: false, width: 0, height: 0, mix: 0 };

    let camStream = null;
    let presence = cfg.intro && !reduced ? 0 : 1;
    let presenceStart = performance.now();
    let slowUntil = cfg.intro && !reduced ? presenceStart + RC_INTRO_MS : 0;
    if (cfg.intro && !reduced) {
      xAxis.p = 0.62;
      yAxis.p = -0.55;
      light.p = 1;
      pointer.x = 0.62 * size.width * 0.5;
      pointer.y = -0.55 * size.height * 0.5;
    }

    let raf = 0;
    let last = 0;
    let visible = true;
    let touchId = null;

    const drawStudioReflection = (tSec) => {
      if (!sctx) return;
      const w = studioCanvas.width;
      const h = studioCanvas.height;
      sctx.fillStyle = '#080b12';
      sctx.fillRect(0, 0, w, h);
      if (portraitReady) {
        sctx.save();
        sctx.globalAlpha = 0.42;
        sctx.drawImage(portraitImg, 0, 0, w, h);
        sctx.restore();
      }
      const g1 = sctx.createRadialGradient(
        w * (0.5 + 0.25 * Math.sin(tSec * 0.6)),
        h * (0.3 + 0.12 * Math.cos(tSec * 0.45)),
        10,
        w * 0.5,
        h * 0.45,
        w * 0.85
      );
      g1.addColorStop(0, 'rgba(255,255,255,0.65)');
      g1.addColorStop(0.4, 'rgba(192,132,252,0.22)');
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      sctx.fillStyle = g1;
      sctx.fillRect(0, 0, w, h);
    };

    const writeVars = () => {
      const ang = cfg.enableTilt && !reduced ? cfg.tiltStrength : 0;
      root.style.setProperty('--rc-rotate-x', (yAxis.p * ang).toFixed(3) + 'deg');
      root.style.setProperty('--rc-rotate-y', (-xAxis.p * ang).toFixed(3) + 'deg');
      const eased = 1 - Math.pow(1 - presence, 3);
      root.style.setProperty('--rc-presence', eased.toFixed(4));
      root.style.setProperty('--rc-lift', ((1 - eased) * 14).toFixed(2) + 'px');
    };

    const applyResize = () => {
      size.width = body.offsetWidth || cfg.width;
      size.height = body.offsetHeight || cfg.height;
      size.scale = Math.min(global.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(size.width * size.scale));
      const h = Math.max(1, Math.round(size.height * size.scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const frame = (now) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const slow = now < slowUntil;
      const stiffness = slow ? 24 : 120;
      const damping = slow ? 9 : 16;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        [xAxis, yAxis].forEach((ax) => {
          ax.v += (stiffness * (ax.target - ax.p) - damping * ax.v) * h;
          ax.p += ax.v * h;
        });
      }
      const tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45;
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));
      if (presence < 1) presence = clamp((now - presenceStart) / 650, 0, 1);

      const moving =
        Math.abs(xAxis.target - xAxis.p) > 0.0005 ||
        Math.abs(yAxis.target - yAxis.p) > 0.0005 ||
        Math.abs(xAxis.v) > 0.0005 ||
        Math.abs(yAxis.v) > 0.0005 ||
        Math.abs(light.target - light.p) > 0.002 ||
        presence < 1;

      writeVars();

      if (renderer) {
        drawStudioReflection(now * 0.001);
        if (renderer.upload('video', studioCanvas)) {
          studioSrc.ready = true;
          studioSrc.mix += (1 - studioSrc.mix) * (1 - Math.exp(-dt / RC_FADE_SEC));
        }

        if (camStream && camElement.readyState >= 2 && camElement.videoWidth) {
          if (camElement.currentTime !== camSrc.time && renderer.upload('cam', camElement)) {
            camSrc.time = camElement.currentTime;
            camSrc.width = camElement.videoWidth;
            camSrc.height = camElement.videoHeight;
            camSrc.ready = true;
          }
          camSrc.mix += (1 - camSrc.mix) * (1 - Math.exp(-dt / RC_FADE_SEC));
        } else {
          camSrc.mix += (0 - camSrc.mix) * (1 - Math.exp(-dt / RC_FADE_SEC));
        }

        renderer.renderEnv({
          width: size.width,
          height: size.height,
          scale: size.scale,
          blur: settings.blurStrength,
          roughness: settings.roughness,
          video: studioSrc,
          cam: camSrc
        });

        const rad = (cfg.enableTilt && !reduced ? cfg.tiltStrength : 0) * (Math.PI / 180);
        renderer.renderPlate({
          width: size.width,
          height: size.height,
          rotateX: yAxis.p * rad,
          rotateY: -xAxis.p * rad,
          captureAmount: 1 - (1 - studioSrc.mix) * (1 - camSrc.mix),
          glare: cfg.glare * light.p,
          pointerX: pointer.x,
          pointerY: pointer.y,
          settings
        });
      }

      if (moving || !reduced) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const aimAt = (e) => {
      const r = root.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      pointer.x = nx * size.width * 0.5;
      pointer.y = ny * size.height * 0.5;
      xAxis.target = clamp(nx, -1, 1);
      yAxis.target = clamp(ny, -1, 1);
      light.target = 1;
      slowUntil = 0;
      wake();
    };

    const release = () => {
      xAxis.target = 0;
      yAxis.target = 0;
      light.target = 0;
      slowUntil = 0;
      wake();
    };

    root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') aimAt(e); });
    root.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.pointerId === touchId) aimAt(e); });
    root.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') release(); });
    root.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      touchId = e.pointerId;
      aimAt(e);
    });
    root.addEventListener('pointerup', (e) => { if (e.pointerId === touchId) { touchId = null; release(); } });
    root.addEventListener('pointercancel', (e) => { if (e.pointerId === touchId) { touchId = null; release(); } });

    new ResizeObserver(() => { applyResize(); wake(); }).observe(body);
    new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      wake();
    }).observe(root);

    applyResize();
    writeVars();
    wake();

    return {
      setTheme(mode) {
        cfg.theme = mode === 'light' ? 'light' : 'dark';
        settings.themeNum = cfg.theme === 'light' ? 1 : 0;
        applyCardVars();
        wake();
      },
      async toggleWebcam(on) {
        if (!on) {
          if (camStream) camStream.getTracks().forEach((t) => t.stop());
          camStream = null;
          camElement.srcObject = null;
          camSrc.ready = false;
          return false;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('Webcam is unavailable in this browser.');
        }
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
        camStream = stream;
        camElement.srcObject = stream;
        await camElement.play();
        wake();
        return true;
      }
    };
  }

  global.VZReactBits = {
    initVzGlassFilters,
    initSpecularButton,
    enhanceSpecularButtons,
    disposeSpecularButtons,
    initPillNav,
    initTiltedCard,
    enhanceTiltedCards,
    initReflectiveCard
  };
})(window);
