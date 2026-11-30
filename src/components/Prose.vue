<!--
  Long-form text (legal pages, help): readable line length, spacing between
  paragraphs, and the guide's heading sizes (h1 2xl, h2 lg). Links inside are
  Keston UI's Link, which brings its own colour, underline and focus ring.
-->
<template>
  <div
    class="max-w-prose space-y-4 text-base leading-relaxed [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-6"
  >
    <slot />
  </div>
</template>
