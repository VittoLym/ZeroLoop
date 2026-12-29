<template>
  <section id="about" class="scroll-mt-16 border-y border-white/[0.06] bg-[#07070A]">
    <div class="mx-auto max-w-[1240px] px-6 py-24 lg:px-8 lg:py-28">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <!-- Custom team emblem icon -->
        <div class="lg:col-span-5">
          <div class="relative mx-auto max-w-[420px] overflow-hidden rounded-xl border border-white/[0.1] bg-[#0A0A0D] lg:mx-0">
            <div class="aspect-square w-full overflow-hidden bg-[#0A0A0D]">
              <img
                v-show="!emblemFailed"
                src="/images/team_emblem_icon.jpg"
                alt="Zeroloop interlocking geometric emblem representing a collaborative engineering team"
                referrerpolicy="no-referrer"
                class="h-full w-full object-cover object-center transition-transform duration-700 ease-settle hover:scale-[1.03]"
                @error="emblemFailed = true"
              >
              <div
                v-if="emblemFailed"
                class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161124] via-[#0B0B0F] to-[#050505] p-8 text-center"
              >
                <img src="/logo_zl-cropped.svg" alt="Zeroloop emblem" class="mb-4 h-16 w-auto opacity-85">
                <p class="font-display text-lg font-semibold text-[#F4F4F6]">Zeroloop Team</p>
              </div>
            </div>
            <div class="flex items-center justify-between gap-4 border-t border-white/[0.08] bg-[#0B0B0F] px-5 py-4 text-xs">
              <span class="font-medium text-[#F4F4F6]">Zeroloop Team</span>
              <span class="text-[#8B93A1]">Engineering &amp; Automation · Buenos Aires</span>
            </div>
          </div>
        </div>

        <!-- Executive narrative -->
        <div class="lg:col-span-7">
          <p class="mb-3 text-[13px] font-medium text-[#A78BFA]">
            Behind Zeroloop
          </p>
          <h2 class="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#F4F4F6]">
            Senior engineering team. Zero agency overhead.
          </h2>

          <p class="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-[#9CA3AF]">
            Zeroloop is a specialized software and automation team based in Buenos Aires. We partner directly with founders and operations leaders to replace manual processes with predictable, scalable systems—combining backend engineering, product craft, and applied AI.
          </p>

          <dl class="mt-9 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            <div
              v-for="principle in principles"
              :key="principle.title"
              class="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
            >
              <dt class="font-display text-sm font-semibold text-[#F4F4F6] sm:col-span-4">
                {{ principle.title }}
              </dt>
              <dd class="text-sm leading-relaxed text-[#9CA3AF] sm:col-span-8">
                {{ principle.body }}
              </dd>
            </div>
          </dl>

          <div class="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="https://www.linkedin.com/in/devvitto/"
              target="_blank"
              rel="noopener noreferrer"
              class="nav-underline inline-flex items-center gap-1.5 text-sm font-medium text-[#D1D5DB] transition-colors hover:text-white"
            >
              LinkedIn <span aria-hidden="true" class="text-[#A78BFA]">↗</span>
            </a>
            <a
              href="https://github.com/vittolym"
              target="_blank"
              rel="noopener noreferrer"
              class="nav-underline inline-flex items-center gap-1.5 text-sm font-medium text-[#D1D5DB] transition-colors hover:text-white"
            >
              GitHub <span aria-hidden="true" class="text-[#A78BFA]">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const emblemFailed = ref(false)

const principles = [
  {
    title: 'Direct access',
    body: 'Collaborate straight with the engineers designing, building, and deploying your system.',
  },
  {
    title: 'Outcome-first scope',
    body: 'Every technical decision ties back to hours saved, error reduction, or faster turnaround.',
  },
  {
    title: 'Built to hand over',
    body: 'Clean repositories, clear documentation, and standard stacks your future team can maintain.',
  },
]
</script>
