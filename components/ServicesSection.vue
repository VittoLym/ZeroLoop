<template>
  <section id="services" class="mx-auto max-w-[1240px] px-6 py-24 lg:px-8 lg:py-28">
    <div class="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div class="max-w-2xl">
        <p class="mb-3 text-[13px] font-medium text-[#A78BFA]">
          Capabilities
        </p>
        <h2 class="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#F4F4F6]">
          Engineering built to remove operational bottlenecks
        </h2>
      </div>
      <p class="max-w-md text-[15px] leading-relaxed text-[#9CA3AF]">
        Every engagement starts with the workflow slowing your team down—and ships production code designed to run quietly at scale.
      </p>
    </div>

    <!-- Asymmetric 12-column Bento Grid -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <!-- 01. Marquee capability (7 cols) -->
      <article class="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0B0F] p-8 transition-colors duration-200 hover:border-white/[0.15] lg:col-span-7 lg:p-10">
        <div>
          <p class="font-mono text-xs text-[#A78BFA]">01. Process Automation</p>
          <h3 class="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F6]">
            Eliminate manual entry and fragile handoffs
          </h3>
          <p class="mt-4 max-w-[58ch] text-[15px] leading-[1.68] text-[#9CA3AF]">
            We connect your existing ERP, spreadsheets, email, and web portals using Python, Selenium, OCR pipelines, and scheduled bots so critical work completes without human babysitting.
          </p>
        </div>

        <ul class="mt-8 grid grid-cols-1 divide-y divide-white/[0.06] border-t border-white/[0.06] text-sm sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
          <li
            v-for="item in automationDeliverables"
            :key="item"
            class="flex items-start justify-between py-3.5 text-[#D1D5DB] sm:border-b sm:border-white/[0.06]"
          >
            <span>{{ item }}</span>
          </li>
        </ul>
      </article>

      <!-- 02. Full-Stack Internal Tools (5 cols) -->
      <article class="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0B0F] p-8 transition-colors duration-200 hover:border-white/[0.15] lg:col-span-5 lg:p-10">
        <div>
          <p class="font-mono text-xs text-[#A78BFA]">02. Full-Stack Development</p>
          <h3 class="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F6]">
            Internal apps your team actually wants to use
          </h3>
          <p class="mt-4 text-[15px] leading-[1.68] text-[#9CA3AF]">
            Purpose-built quoting tools, inventory trackers, admin portals, and executive dashboards engineered in React, Vue, Nuxt, and Node.js with clean, maintainable architecture.
          </p>
        </div>

        <div class="mt-8 border-t border-white/[0.06] pt-5 text-[13px] text-[#8B93A1]">
          <span>Web portals</span>
          <span aria-hidden="true" class="mx-2 text-white/20">·</span>
          <span>Live dashboards</span>
          <span aria-hidden="true" class="mx-2 text-white/20">·</span>
          <span>Role-based systems</span>
        </div>
      </article>

      <!-- 03. AI & Integrations (5 cols) -->
      <article class="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0B0F] p-8 transition-colors duration-200 hover:border-white/[0.15] lg:col-span-5 lg:p-10">
        <div>
          <p class="font-mono text-xs text-[#A78BFA]">03. AI &amp; Integrations</p>
          <h3 class="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F6]">
            Applied AI wired into real business data
          </h3>
          <p class="mt-4 text-[15px] leading-[1.68] text-[#9CA3AF]">
            Deploy LLM-powered assistants, WhatsApp operational bots, document summarization pipelines, and cross-platform API bridges that turn unstructured inputs into immediate decisions.
          </p>
        </div>

        <div class="mt-8 border-t border-white/[0.06] pt-5 text-[13px] text-[#8B93A1]">
          <span>LLM agents</span>
          <span aria-hidden="true" class="mx-2 text-white/20">·</span>
          <span>WhatsApp API</span>
          <span aria-hidden="true" class="mx-2 text-white/20">·</span>
          <span>Custom API sync</span>
        </div>
      </article>

      <!-- 04. Interactive Delivery Process (7 cols) -->
      <article
        id="process"
        class="scroll-mt-24 flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0E0E13] p-8 lg:col-span-7 lg:p-10"
      >
        <div>
          <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p class="font-mono text-xs text-[#A78BFA]">How we engage</p>
            <!-- Functional segmented control -->
            <div
              class="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/[0.08] bg-[#07070A] p-1"
              role="tablist"
              aria-label="Delivery process phases"
            >
              <button
                v-for="step in processSteps"
                :key="step.id"
                type="button"
                role="tab"
                :aria-selected="activeStep === step.id"
                class="shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150"
                :class="activeStep === step.id
                  ? 'bg-[#1D1830] text-white'
                  : 'text-[#9CA3AF] hover:text-white'"
                @click="activeStep = step.id"
              >
                {{ step.tab }}
              </button>
            </div>
          </div>

          <Transition name="fade" mode="out-in">
            <div :key="currentStep.id" class="mt-7">
              <h3 class="font-display text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F6]">
                {{ currentStep.title }}
              </h3>
              <p class="mt-3 max-w-[58ch] text-[15px] leading-[1.68] text-[#9CA3AF]">
                {{ currentStep.description }}
              </p>

              <div class="mt-7 grid grid-cols-1 gap-6 border-t border-white/[0.06] pt-6 sm:grid-cols-2">
                <div>
                  <p class="text-xs font-medium text-[#7E8694]">Typical timeline</p>
                  <p class="mt-1 font-mono text-sm font-medium text-[#F4F4F6] tabular-nums">{{ currentStep.timeline }}</p>
                </div>
                <div>
                  <p class="text-xs font-medium text-[#7E8694]">Key deliverable</p>
                  <p class="mt-1 text-sm font-medium text-[#D1D5DB]">{{ currentStep.deliverable }}</p>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const automationDeliverables = [
  'Document OCR & data extraction',
  'Automated quote & PDF engines',
  'Multi-tool webhook orchestration',
  'Scheduled reconciliation bots',
]

const processSteps = [
  {
    id: 'audit',
    tab: '01 Audit',
    title: 'Map the bottleneck & quantify ROI',
    description: 'We review the exact manual process, spreadsheet chain, or integration gap costing your team hours each week—and define clear scope, success metrics, and fixed delivery milestones.',
    timeline: 'Week 1',
    deliverable: 'Technical blueprint & impact estimate',
  },
  {
    id: 'build',
    tab: '02 Build',
    title: 'Ship tested software in short cycles',
    description: 'You work directly with the engineers writing the code. Progress is shared through working staging builds every week—no account managers, no surprise handoffs.',
    timeline: 'Weeks 2 – 5',
    deliverable: 'Production-ready application & APIs',
  },
  {
    id: 'operate',
    tab: '03 Operate',
    title: 'Deploy, document & scale smoothly',
    description: 'We handle rollout, logging, error alerts, and clean team handoff documentation so the system runs reliably around the clock—with optional ongoing iteration as volume grows.',
    timeline: 'Post-launch',
    deliverable: 'Live monitoring & team handover docs',
  },
]

const activeStep = ref('audit')
const currentStep = computed(() => processSteps.find(s => s.id === activeStep.value) ?? processSteps[0])
</script>
