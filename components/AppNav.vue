<template>
  <header
    class="sticky top-0 z-40 w-full border-b transition-colors duration-200"
    :class="scrolled ? 'border-white/[0.08] bg-[#050505]/90 backdrop-blur-xl' : 'border-white/[0.04] bg-[#050505]/70 backdrop-blur-md'"
  >
    <div class="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-6 lg:px-8">
      <!-- Zone 1: Single-line brand mark & wordmark -->
      <a
        href="#top"
        class="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-[17px] font-bold tracking-[-0.03em] text-[#F4F4F6] transition-opacity duration-150 hover:opacity-85"
      >
        <img
          src="/images/team_emblem_icon.jpg"
          alt="Zeroloop emblem"
          class="h-7 w-7 shrink-0 rounded-md border border-white/10 object-cover"
          width="28"
          height="28"
        >
        <span>Zeroloop</span>
      </a>

      <!-- Zone 2: 4 concise single-line links -->
      <nav class="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="nav-underline shrink-0 whitespace-nowrap text-sm font-medium text-[#9CA3AF] transition-colors duration-150 hover:text-[#F4F4F6]"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- Zone 3: 1 primary action -->
      <div class="flex shrink-0 items-center gap-3">
        <a
          href="#contact"
          class="hidden shrink-0 whitespace-nowrap rounded-md bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8B5CF6] md:inline-flex"
        >
          Book a Call
        </a>
        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-[#9CA3AF] transition-colors duration-150 hover:border-white/20 hover:text-white md:hidden"
          :aria-expanded="mobileOpen"
          aria-label="Toggle navigation menu"
          @click="mobileOpen = !mobileOpen"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="!mobileOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <Transition name="fade">
      <div
        v-if="mobileOpen"
        class="border-t border-white/[0.08] bg-[#08080B] px-6 py-4 md:hidden"
      >
        <nav class="flex flex-col space-y-1" aria-label="Mobile navigation">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="flex min-h-[44px] items-center text-[15px] font-medium text-[#D1D5DB] transition-colors hover:text-white"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </a>
          <a
            href="#contact"
            class="mt-3 flex min-h-[44px] items-center justify-center rounded-md bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8B5CF6]"
            @click="mobileOpen = false"
          >
            Book a Call
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)
const scrolled = ref(false)

const navLinks = [
  { label: 'Capabilities', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
]

const onScroll = () => {
  scrolled.value = window.scrollY > 16
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>