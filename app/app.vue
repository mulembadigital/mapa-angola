<template>
  <NuxtPage />
</template>

<style>
:root {
  --ink: #171310;
  --paper: #fffdf7;
  --red: #cc092f;
  --yellow: #f6c945;
  --sand: #f0e8d8;
  --muted: #6b5e52;
  --line: #171310;
}

* { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
}

html, body {
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Archivo', 'Helvetica Neue', Arial, sans-serif;
  background: var(--paper);
  color: var(--ink);
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
}

a:focus-visible,
button:focus-visible,
summary:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 2px;
}

/* Barras de scroll no tom da tinta, discretas. */
* {
  scrollbar-width: thin;
  scrollbar-color: #b9aa95 transparent;
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-thumb {
  background: #b9aa95;
  border: 3px solid var(--paper);
  border-radius: 999px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
</style>
