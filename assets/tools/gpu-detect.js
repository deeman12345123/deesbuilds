/* "I don't know, check for me" for the Which AI fits tool.
   Reads the graphics card NAME the browser already shares with every web page
   (WebGL), then looks up how much memory that card has. Runs in the browser only:
   nothing is downloaded, installed or sent anywhere.
   It only ever suggests. The visitor always confirms or picks it themselves. */
(function () {
  // Card memory in GB. Two numbers = the card was sold in two sizes, so we ask.
  // Laptop chips are listed separately: they often have less memory than the desktop card.
  var NVIDIA = {
    'gt 710': [1, 2], 'gt 730': [2, 4], 'gt 1030': [2],
    'gtx 1050': [2, 3], 'gtx 1050 ti': [4], 'gtx 1060': [3, 6], 'gtx 1070': [8], 'gtx 1070 ti': [8],
    'gtx 1080': [8], 'gtx 1080 ti': [11], 'gtx 1650': [4], 'gtx 1650 super': [4], 'gtx 1660': [6],
    'gtx 1660 super': [6], 'gtx 1660 ti': [6],
    'rtx 2060': [6, 12], 'rtx 2060 super': [8], 'rtx 2070': [8], 'rtx 2070 super': [8], 'rtx 2080': [8],
    'rtx 2080 super': [8], 'rtx 2080 ti': [11],
    'rtx 3050': [6, 8], 'rtx 3060': [8, 12], 'rtx 3060 ti': [8], 'rtx 3070': [8], 'rtx 3070 ti': [8],
    'rtx 3080': [10, 12], 'rtx 3080 ti': [12], 'rtx 3090': [24], 'rtx 3090 ti': [24],
    'rtx 4060': [8], 'rtx 4060 ti': [8, 16], 'rtx 4070': [12], 'rtx 4070 super': [12], 'rtx 4070 ti': [12],
    'rtx 4070 ti super': [16], 'rtx 4080': [16], 'rtx 4080 super': [16], 'rtx 4090': [24],
    'rtx 5050': [8], 'rtx 5060': [8], 'rtx 5060 ti': [8, 16], 'rtx 5070': [12], 'rtx 5070 ti': [16],
    'rtx 5080': [16], 'rtx 5090': [32],
    // laptops
    'gtx 1650 laptop': [4], 'gtx 1660 ti laptop': [6], 'rtx 2060 laptop': [6], 'rtx 2070 laptop': [8],
    'rtx 2080 laptop': [8], 'rtx 3050 laptop': [4, 6], 'rtx 3050 ti laptop': [4], 'rtx 3060 laptop': [6],
    'rtx 3070 laptop': [8], 'rtx 3070 ti laptop': [8], 'rtx 3080 laptop': [8, 16], 'rtx 3080 ti laptop': [16],
    'rtx 4050 laptop': [6], 'rtx 4060 laptop': [8], 'rtx 4070 laptop': [8], 'rtx 4080 laptop': [12],
    'rtx 4090 laptop': [16], 'rtx 5050 laptop': [8], 'rtx 5060 laptop': [8], 'rtx 5070 laptop': [8],
    'rtx 5070 ti laptop': [12], 'rtx 5080 laptop': [16], 'rtx 5090 laptop': [24]
  };
  var AMD = {
    'rx 470': [4, 8], 'rx 480': [4, 8], 'rx 570': [4, 8], 'rx 580': [4, 8], 'rx 590': [8],
    'rx 5500 xt': [4, 8], 'rx 5600 xt': [6], 'rx 5700': [8], 'rx 5700 xt': [8],
    'rx 6400': [4], 'rx 6500 xt': [4, 8], 'rx 6600': [8], 'rx 6600 xt': [8], 'rx 6650 xt': [8],
    'rx 6700': [10], 'rx 6700 xt': [12], 'rx 6750 xt': [12], 'rx 6800': [16], 'rx 6800 xt': [16],
    'rx 6900 xt': [16], 'rx 6950 xt': [16],
    'rx 7600': [8], 'rx 7600 xt': [16], 'rx 7700 xt': [12], 'rx 7800 xt': [16], 'rx 7900 gre': [16],
    'rx 7900 xt': [20], 'rx 7900 xtx': [24],
    'rx 9060 xt': [8, 16], 'rx 9070': [16], 'rx 9070 xt': [16]
  };
  var INTEL = { 'arc a380': [6], 'arc a580': [8], 'arc a750': [8], 'arc a770': [8, 16], 'arc b570': [10], 'arc b580': [12] };

  // The name the browser reports, e.g.
  // "ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 (0x00002504) Direct3D11 vs_5_0 ps_5_0, D3D11)"
  function readRenderer() {
    try {
      var c = document.createElement('canvas');
      var gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!gl) return '';
      var ext = gl.getExtension('WEBGL_debug_renderer_info');
      var name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      return String(name || '');
    } catch (e) { return ''; }
  }

  function tidy(name) {
    var n = name;
    if (/^ANGLE \(/.test(n)) n = n.replace(/^ANGLE \(/, '').replace(/^[^,]+,\s*/, '');   // drop "ANGLE (Vendor, "
    return n.replace(/ANGLE Metal Renderer:\s*/i, '').replace(/\(0x[0-9a-f]+\)/ig, '')
      .replace(/\s*(Direct3D|D3D|OpenGL|Vulkan|Metal|, Unspecified).*$/i, '').replace(/\/PCIe.*$/i, '')
      .replace(/\(TM\)|\(R\)|®|™/gi, '').replace(/\s*\([^)]*\)?\s*$/, '').replace(/\s+/g, ' ').trim();
  }

  function look(table, key) { return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : null; }

  // Returns { kind, name, sizes } where kind is one of:
  //   'card' (we know it; sizes = [gb] or [gb, gb]), 'builtin', 'mac', 'rough', 'unknown'
  function identify(renderer, isMac) {
    var raw = String(renderer || '');
    var low = raw.toLowerCase().replace(/\(tm\)|\(r\)|®|™/g, '');
    var name = tidy(raw) || raw;
    if (!raw) return { kind: isMac ? 'mac' : 'unknown', name: '' };
    if (/apple/.test(low) || isMac) return { kind: 'mac', name: name };
    if (/or similar/.test(low)) return { kind: 'rough', name: name.replace(/,?\s*or similar.*$/i, '') };
    var laptop = /laptop|max-q|mobile/.test(low) ? ' laptop' : '';
    var m;
    if ((m = low.match(/\b(gtx|rtx|gt)\s?(\d{3,4})(\s?ti)?(\s?super)?/))) {
      var key = m[1] + ' ' + m[2] + (m[3] ? ' ti' : '') + (m[4] ? ' super' : '');
      var sizes = look(NVIDIA, key + laptop) || (laptop ? null : look(NVIDIA, key));
      if (sizes) { var said = low.match(/\b(\d{1,2})\s?gb\b/); if (said && sizes.indexOf(+said[1]) !== -1) sizes = [+said[1]]; }
      return sizes ? { kind: 'card', name: name, sizes: sizes } : { kind: 'unknown', name: name };
    }
    if ((m = low.match(/\brx\s?(\d{3,4})(m|s)?\s?(xtx|xt|gre)?\b/))) {
      if (m[2]) return { kind: 'unknown', name: name };              // laptop chips like RX 6700M: ask
      var akey = 'rx ' + m[1] + (m[3] ? ' ' + m[3] : '');
      var asizes = look(AMD, akey);
      return asizes ? { kind: 'card', name: name, sizes: asizes } : { kind: 'unknown', name: name };
    }
    if ((m = low.match(/\barc\s?(a|b)(\d{3})(m)?\b/))) {
      if (m[3]) return { kind: 'unknown', name: name };              // laptop Arc chips: ask
      var isizes = look(INTEL, 'arc ' + m[1] + m[2]);
      return isizes ? { kind: 'card', name: name, sizes: isizes } : { kind: 'unknown', name: name };
    }
    // Built-in graphics that share the computer's normal memory
    if (/(uhd|iris|hd graphics|intel.*graphics|radeon\(?\)? graphics|radeon \d{3}m|vega \d+ graphics|radeon vega|mali|adreno|llvmpipe|swiftshader|microsoft basic)/.test(low)
        || /^amd radeon graphics/.test(name.toLowerCase()) || /^radeon graphics/.test(name.toLowerCase())) {
      return { kind: 'builtin', name: name };
    }
    return { kind: 'unknown', name: name };
  }

  function check() {
    var ua = navigator.userAgent || '';
    var isMac = /Macintosh/.test(ua) && !/Windows|Linux/.test(ua);
    var result = identify(readRenderer(), isMac);
    var mem = navigator.deviceMemory;                 // Chrome and Edge only, capped at 8
    result.ram = typeof mem === 'number' ? mem : null;
    return result;
  }

  window.DB_GPU = { check: check, identify: identify };
})();
