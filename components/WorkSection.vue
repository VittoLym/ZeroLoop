<template>
  <section id="work" class="scroll-mt-16 border-y border-white/[0.06] bg-[#07070A]">
    <div class="mx-auto max-w-[1240px] px-6 py-24 lg:px-8 lg:py-28">
      <!-- Header + Functional Category Filter -->
      <div class="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="mb-3 text-[13px] font-medium text-[#A78BFA]">
            Selected work
          </p>
          <h2 class="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#F4F4F6]">
            Proven systems in production
          </h2>
          <p class="mt-3 max-w-xl text-[15px] leading-relaxed text-[#9CA3AF]">
            Real deployments with measurable operational impact. Client identities remain confidential.
          </p>
        </div>

        <div
          class="inline-flex w-fit shrink-0 flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0D0D12] p-1"
          role="tablist"
          aria-label="Filter case studies by category"
        >
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            role="tab"
            :aria-selected="activeCategory === cat"
            class="shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150"
            :class="activeCategory === cat
              ? 'bg-[#7C3AED] text-white'
              : 'text-[#9CA3AF] hover:text-white'"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Featured Flagship Card (when showing All or Automation) -->
      <div v-if="featuredProject" class="mb-6">
        <button
          type="button"
          class="group grid w-full grid-cols-1 items-stretch overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0D12] text-left transition-colors duration-200 hover:border-[#8B5CF6]/40 lg:grid-cols-12"
          @click="openCase(featuredProject)"
        >
          <div class="relative min-h-[240px] overflow-hidden bg-[#101016] lg:col-span-7 lg:min-h-[360px]">
            <img
              v-show="!failedImages[featuredProject.id]"
              :src="featuredProject.image"
              :alt="featuredProject.imageAlt"
              referrerpolicy="no-referrer"
              class="h-full w-full object-cover object-center transition-transform duration-700 ease-settle group-hover:scale-[1.03]"
              @error="failedImages[featuredProject.id] = true"
            >
            <div
              v-if="failedImages[featuredProject.id]"
              class="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#161124] to-[#0B0B0F] p-8"
            >
              <span class="font-display text-lg font-semibold text-[#F4F4F6]">{{ featuredProject.title }}</span>
            </div>
          </div>

          <div class="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
            <div>
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#9CA3AF]">
                <span class="text-[#A78BFA]">{{ featuredProject.category }}</span>
                <span aria-hidden="true" class="text-white/20">·</span>
                <span>{{ featuredProject.industry }}</span>
              </div>

              <h3 class="mt-4 font-display text-2xl font-semibold tracking-[-0.025em] text-[#F4F4F6] transition-colors group-hover:text-white lg:text-[28px]">
                {{ featuredProject.title }}
              </h3>

              <p class="mt-4 text-[15px] leading-[1.68] text-[#9CA3AF]">
                {{ featuredProject.description }}
              </p>

              <div class="mt-7 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-6">
                <div v-for="stat in featuredProject.highlights" :key="stat.label">
                  <p class="font-mono text-xl font-medium text-[#F4F4F6] tabular-nums">{{ stat.value }}</p>
                  <p class="mt-1 text-xs text-[#7E8694]">{{ stat.label }}</p>
                </div>
              </div>
            </div>

            <div class="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
              <span class="font-mono text-xs text-[#7E8694]">{{ featuredProject.stack.join(' · ') }}</span>
              <span class="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#A78BFA] transition-transform duration-150 group-hover:translate-x-0.5">
                View case
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </div>
        </button>
      </div>

      <!-- Remaining Projects Grid -->
      <div
        class="grid grid-cols-1 gap-6"
        :class="gridProjects.length === 1 ? 'md:grid-cols-1 max-w-2xl' : gridProjects.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'"
      >
        <button
          v-for="project in gridProjects"
          :key="project.id"
          type="button"
          class="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0D12] text-left transition-colors duration-200 hover:border-[#8B5CF6]/40"
          @click="openCase(project)"
        >
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#101016]">
            <img
              v-show="!failedImages[project.id]"
              :src="project.image"
              :alt="project.imageAlt"
              referrerpolicy="no-referrer"
              class="h-full w-full object-cover object-center transition-transform duration-700 ease-settle group-hover:scale-[1.04]"
              @error="failedImages[project.id] = true"
            >
            <div
              v-if="failedImages[project.id]"
              class="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#161124] to-[#0B0B0F] p-6"
            >
              <span class="font-display text-base font-semibold text-[#F4F4F6]">{{ project.title }}</span>
            </div>
          </div>

          <div class="flex flex-1 flex-col justify-between p-6 lg:p-7">
            <div>
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#9CA3AF]">
                <span class="text-[#A78BFA]">{{ project.category }}</span>
                <span aria-hidden="true" class="text-white/20">·</span>
                <span>{{ project.metricBadge }}</span>
              </div>

              <h3 class="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#F4F4F6]">
                {{ project.title }}
              </h3>

              <p class="mt-2.5 text-sm leading-[1.65] text-[#9CA3AF]">
                {{ project.description }}
              </p>
            </div>

            <div class="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
              <span class="truncate pr-3 font-mono text-[11px] text-[#7E8694]">{{ project.stack.slice(0, 3).join(' · ') }}</span>
              <span class="shrink-0 text-xs font-medium text-[#D1D5DB] transition-colors group-hover:text-[#A78BFA]">
                Details →
              </span>
            </div>
          </div>
        </button>
      </div>
    </div>

    <!-- Interactive Case Study Detail Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="selectedProject"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`case-title-${selectedProject.id}`"
          @click.self="closeCase"
        >
          <div class="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/[0.12] bg-[#0B0B0F]">
            <div class="relative aspect-[16/8] w-full overflow-hidden bg-[#101016]">
              <img
                v-show="!failedImages[selectedProject.id]"
                :src="selectedProject.image"
                :alt="selectedProject.imageAlt"
                referrerpolicy="no-referrer"
                class="h-full w-full object-cover object-center"
              >
              <div
                class="pointer-events-none absolute inset-0"
                style="background: linear-gradient(180deg, rgba(11,11,15,0.2) 0%, rgba(11,11,15,0.92) 100%);"
              />
              <button
                type="button"
                class="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#050505]/80 text-[#F4F4F6] transition-colors hover:border-white/30 hover:bg-[#14141B]"
                aria-label="Close case study"
                @click="closeCase"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div class="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-8">
                <p class="font-mono text-xs text-[#A78BFA]">
                  {{ selectedProject.category }} · {{ selectedProject.industry }}
                </p>
                <h3
                  :id="`case-title-${selectedProject.id}`"
                  class="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl"
                >
                  {{ selectedProject.title }}
                </h3>
              </div>
            </div>

            <div class="space-y-8 p-6 sm:p-8">
              <!-- Key impact metrics -->
              <div class="grid grid-cols-2 gap-6 border-b border-white/[0.08] pb-6 sm:grid-cols-3">
                <div v-for="stat in selectedProject.highlights" :key="stat.label">
                  <p class="font-mono text-xl font-medium text-[#F4F4F6] tabular-nums">{{ stat.value }}</p>
                  <p class="mt-1 text-xs text-[#8B93A1]">{{ stat.label }}</p>
                </div>
              </div>

              <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 class="font-display text-sm font-semibold text-[#F4F4F6]">The Challenge</h4>
                  <p class="mt-2 text-sm leading-[1.68] text-[#9CA3AF]">{{ selectedProject.challenge }}</p>
                </div>
                <div>
                  <h4 class="font-display text-sm font-semibold text-[#F4F4F6]">The Architecture</h4>
                  <p class="mt-2 text-sm leading-[1.68] text-[#9CA3AF]">{{ selectedProject.solution }}</p>
                </div>
              </div>

              <div class="border-t border-white/[0.08] pt-6">
                <p class="text-xs font-medium text-[#7E8694]">Technology stack</p>
                <p class="mt-2 font-mono text-sm text-[#D1D5DB]">{{ selectedProject.stack.join(' · ') }}</p>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <a
                  v-if="selectedProject.link"
                  :href="selectedProject.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#D1D5DB] transition-colors hover:text-white"
                >
                  Inspect source on GitHub
                  <span aria-hidden="true">↗</span>
                </a>
                <span v-else class="text-xs text-[#7E8694]">Private client deployment</span>

                <button
                  type="button"
                  class="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8B5CF6]"
                  @click="inquireSimilar(selectedProject.inquiryFocus)"
                >
                  Discuss a similar project
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
interface Highlight {
  value: string
  label: string
}

interface Project {
  id: string
  title: string
  category: 'Automation' | 'Internal Apps' | 'AI & Bots'
  industry: string
  metricBadge: string
  image: string
  imageAlt: string
  description: string
  challenge: string
  solution: string
  highlights: Highlight[]
  stack: string[]
  link: string | null
  inquiryFocus: string
  featured?: boolean
}

const emit = defineEmits<{
  (e: 'inquire', focus: string): void
}>()

const categories = ['All Work', 'Automation', 'Internal Apps', 'AI & Bots'] as const
const activeCategory = ref<(typeof categories)[number]>('All Work')
const selectedProject = ref<Project | null>(null)
const failedImages = reactive<Record<string, boolean>>({})

const projects: Project[] = [
  {
    id: 'budget-automation',
    title: 'Budget Automation System',
    category: 'Automation',
    industry: 'Catering & Events',
    metricBadge: '2h → <2m per quote',
    image: '/images/case_budget_automation.jpg',
    imageAlt: 'Layered smoked glass plates with violet beam representing automated financial quoting workflows',
    description: 'Reduced quote generation from 2 hours to under 2 minutes for a catering and events company processing 100+ custom quotes every month.',
    challenge: 'Sales teams manually assembled menus, staffing rates, and logistics across disconnected spreadsheets for every event proposal, creating delays and pricing errors.',
    solution: 'Built a centralized quoting engine with dynamic pricing rules, automated cost rollups, and instant client-ready PDF exports connected directly to live supplier rates.',
    highlights: [
      { value: '<2 min', label: 'Quote generation time' },
      { value: '100+', label: 'Monthly proposals' },
      { value: '98%', label: 'Reduction in manual effort' },
    ],
    stack: ['Python', 'Node.js', 'React', 'PostgreSQL'],
    link: null,
    inquiryFocus: 'Process Automation',
    featured: true,
  },
  {
    id: 'stock-management',
    title: 'Stock & Cost Management App',
    category: 'Internal Apps',
    industry: 'Events Operations',
    metricBadge: 'Real-time visibility',
    image: '/images/case_stock_management.jpg',
    imageAlt: 'Dark isometric modular cubes symbolizing real-time inventory and cost tracking architecture',
    description: 'Real-time inventory tracking and live event cost visibility across multiple venues, eliminating spreadsheet reconciliation chaos entirely.',
    challenge: 'Warehouse and event teams lacked a single source of truth for stock quantities, rental equipment returns, and actual per-event margin leakage.',
    solution: 'Engineered a full-stack internal platform with role-based permissions, barcode-friendly check-in/out flows, and automated cost variance reporting in PostgreSQL.',
    highlights: [
      { value: '100%', label: 'Spreadsheets replaced' },
      { value: 'Real-time', label: 'Margin & stock ledger' },
      { value: 'Multi-site', label: 'Concurrent event tracking' },
    ],
    stack: ['React', 'Node.js', 'PostgreSQL'],
    link: null,
    inquiryFocus: 'Full-Stack Internal Tool',
  },
  {
    id: 'ai-internal-bot',
    title: 'AI-Powered Internal Bot',
    category: 'AI & Bots',
    industry: 'Operations Support',
    metricBadge: 'Instant query answers',
    image: '/images/case_ai_internal_bot.jpg',
    imageAlt: 'Precision concentric dark optical rings around a calm violet core representing an internal AI assistant',
    description: 'Natural language assistant connected via WhatsApp API that answers operational queries instantly and drastically reduces internal team interruptions.',
    challenge: 'Managers fielded dozens of repetitive daily questions about schedules, SOPs, and stock availability across chat threads, pulling focus from execution.',
    solution: 'Deployed an LLM-powered routing assistant wired directly to internal knowledge docs and live structured data, responding in seconds right inside WhatsApp.',
    highlights: [
      { value: '24/7', label: 'Operational coverage' },
      { value: 'Seconds', label: 'Median response time' },
      { value: 'Zero', label: 'New app training needed' },
    ],
    stack: ['Python', 'WhatsApp API', 'LLM'],
    link: null,
    inquiryFocus: 'AI & Integration',
  },
  {
    id: 'caengine',
    title: 'CAEngine',
    category: 'Automation',
    industry: 'Developer Tooling',
    metricBadge: 'Open source pipeline',
    image: '/images/case_caengine_content.jpg',
    imageAlt: 'Dark smoked-glass optical prism splitting a single violet beam into three parallel rays',
    description: 'Analyzes any GitHub repository automatically and generates and publishes high-signal technical content across X, LinkedIn, and Bluesky.',
    challenge: 'Engineering teams ship valuable improvements every week but rarely have time to distill commit history and architecture updates into consistent public posts.',
    solution: 'Created an automated repository analysis engine using the GitHub API to detect meaningful milestones and syndicate tailored posts to three social platforms.',
    highlights: [
      { value: '3 channels', label: 'Simultaneous publishing' },
      { value: 'Automated', label: 'GitHub diff analysis' },
      { value: 'Open source', label: 'Inspectable codebase' },
    ],
    stack: ['Python', 'GitHub API', 'X', 'LinkedIn', 'Bluesky'],
    link: 'https://github.com/VittoLym/insights_engine',
    inquiryFocus: 'AI & Integration',
  },
]

const filteredProjects = computed(() => {
  if (activeCategory.value === 'All Work') return projects
  return projects.filter(p => p.category === activeCategory.value)
})

const featuredProject = computed(() => {
  if (activeCategory.value === 'All Work') {
    return projects.find(p => p.featured) ?? null
  }
  return null
})

const gridProjects = computed(() => {
  if (featuredProject.value) {
    return filteredProjects.value.filter(p => p.id !== featuredProject.value?.id)
  }
  return filteredProjects.value
})

const openCase = (project: Project) => {
  selectedProject.value = project
  document.body.style.overflow = 'hidden'
}

const closeCase = () => {
  selectedProject.value = null
  document.body.style.overflow = ''
}

const inquireSimilar = (focus: string) => {
  closeCase()
  emit('inquire', focus)
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && selectedProject.value) {
    closeCase()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>
