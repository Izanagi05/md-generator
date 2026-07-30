<template>
  <div class="app-shell">
    <NuxtPage />
  </div>
</template>

<style>
:root {
  color-scheme: dark;
  --bg: #0b0f17;
  --panel: #111827;
  --panel-2: #0f172a;
  --card: #131c2b;
  --line: rgba(148, 163, 184, 0.16);
  --text: #e5eefb;
  --muted: #8ea0bb;
  --accent: #7c3aed;
  --accent-2: #22c55e;
  --danger: #ef4444;
  --warning: #f59e0b;
}

html, body, #__nuxt {
  min-height: 100%;
  margin: 0;
}

body {
  background: radial-gradient(circle at top, #111827 0%, var(--bg) 45%, #05070d 100%);
  color: var(--text);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* {
  box-sizing: border-box;
}

button, input, select, textarea {
  font: inherit;
}

a {
  color: inherit;
}

.app-shell {
  min-height: 100vh;
}
</style>
