<template>
  <section class="border-b border-white/[0.06] bg-[#08080B]" aria-label="Operational impact metrics">
    <div class="mx-auto max-w-[1240px] px-6 lg:px-8">
      <div class="grid grid-cols-2 divide-y divide-white/[0.06] md:grid-cols-4 md:divide-x md:divide-y-0">
        <div
          v-for="(metric, idx) in metrics"
          :key="metric.label"
          class="py-8 md:py-10"
          :class="[
            idx % 2 === 1 ? 'pl-6 md:pl-8' : 'pr-4 md:pr-8',
            idx > 0 ? 'md:pl-8' : 'md:pl-0',
            idx === 3 ? 'md:pr-0' : 'md:pr-8',
          ]"
        >
          <p class="font-mono text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-[-0.03em] text-[#F4F4F6] tabular-nums">
            {{ metric.value }}
          </p>
          <p class="mt-2 text-sm font-medium text-[#D1D5DB]">
            {{ metric.label }}
          </p>
          <p class="mt-1 text-xs leading-relaxed text-[#7E8694]">
            {{ metric.context }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const metrics = [
  {
    value: '100k+',
    label: 'Records processed',
    context: 'Automated client data pipelines',
  },
  {
    value: '95%',
    label: 'Time reduction',
    context: 'On recurring quoting & reporting',
  },
  {
    value: '2h → 2m',
    label: 'Quote turnaround',
    context: '100+ monthly client proposals',
  },
  {
    value: '24/7',
    label: 'Unattended runs',
    context: 'Monitored background workflows',
  },
]
</script>
