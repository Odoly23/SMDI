module.exports = {
  content: [
    '/home/claude/smdi/website/templates/website/v2/*.html',
    '/home/claude/smdi/website/static/website/js/main.js',
    '/home/claude/smdi/website/static/website/js/mdi-v2.js',
    '/home/claude/smdi/website/static/website/js/impact.js',
    '/home/claude/smdi/website/static/website/js/home-map.js',
  ],
  css: ['/home/claude/smdi/website/static/website/vendor/bootstrap/css/bootstrap.min.css'],
  safelist: {
    standard: [/^(show|showing|hiding|collapse|collapsing|collapsed|active|disabled|fade|open|dropdown-menu-end|dropdown-menu-show|carousel-item-(next|prev|start|end)|carousel-fade|slide|visually-hidden|focus-ring)$/, /^:root$/, /^\[data-bs-theme/ ],
    deep: [/^dropdown/, /^carousel/, /^nav(bar)?(-|$)/, /^tab-/, /^btn-close/, /^alert/, /^collaps/, /^tooltip/, /^popover/],
    greedy: [/data-bs/, /aria-/],
  },
  variables: false, keyframes: true, fontFace: true,
};
