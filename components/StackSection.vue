<template>
  <section class="mx-auto max-w-[1240px] px-6 py-24 lg:px-8">
    <div class="mb-12 max-w-2xl">
      <p class="mb-3 text-[13px] font-medium text-[#A78BFA]">
        Technical foundation
      </p>
      <h2 class="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#F4F4F6]">
        Proven tools chosen for longevity
      </h2>
    </div>

    <div class="grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
      <div
        v-for="(group, idx) in stackGroups"
        :key="group.title"
        class="py-8 md:py-10"
        :class="[
          idx === 0 ? 'md:pr-10' : '',
          idx === 1 ? 'md:px-10' : '',
          idx === 2 ? 'md:pl-10' : '',
        ]"
      >
        <h3 class="font-display text-base font-semibold tracking-[-0.015em] text-[#F4F4F6]">
          {{ group.title }}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[#8B93A1]">
          {{ group.summary }}
        </p>

        <ul class="mt-6 space-y-2.5">
          <li
            v-for="item in group.items"
            :key="item"
            class="font-mono text-sm text-[#D1D5DB]"
          >
            {{ item }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stackGroups = [
  {
    title: 'Automation & AI',
    summary: 'Browser automation, document pipelines, and intelligent messaging workflows.',
    items: ['Python', 'Selenium', 'WhatsApp API', 'OCR & LLM Agents', 'GitHub API'],
  },
  {
    title: 'Frontend & Portals',
    summary: 'Fast, responsive interfaces built for internal teams and customer operations.',
    items: ['React', 'Next.js', 'Vue / Nuxt', 'Tailwind CSS', 'Flutter'],
  },
  {
    title: 'Backend & Infrastructure',
    summary: 'Relational databases, containerized deployments, and reliable cloud execution.',
    items: ['Node.js', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS & Git'],
  },
]
</script>
