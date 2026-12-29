<template>
  <footer class="relative z-10 border-t border-white/[0.06] bg-[#050505]">
    <div class="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 px-6 py-12 sm:flex-row sm:items-center lg:px-8">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span class="font-display font-semibold tracking-[-0.02em] text-[#F4F4F6]">Zeroloop</span>
        <span aria-hidden="true" class="text-white/20">·</span>
        <span class="text-[#7E8694]">© 2026</span>
        <span aria-hidden="true" class="text-white/20">·</span>
        <span class="text-[#7E8694]">Software automation &amp; internal tools</span>
      </div>

      <nav class="flex flex-wrap items-center gap-7 text-sm text-[#8B93A1]" aria-label="Footer navigation">
        <a
          v-for="link in footerLinks"
          :key="link.label"
          :href="link.href"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
          class="transition-colors duration-150 hover:text-white"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
  </footer>
</template>

<script setup lang="ts">
const footerLinks = [
  { label: 'Capabilities', href: '#services', external: false },
  { label: 'Work', href: '#work', external: false },
  { label: 'Process', href: '#process', external: false },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devvitto/', external: true },
  { label: 'GitHub', href: 'https://github.com/vittolym', external: true },
]
</script>