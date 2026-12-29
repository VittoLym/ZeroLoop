<template>
  <section id="contact" class="scroll-mt-16 mx-auto max-w-[1240px] px-6 py-24 lg:px-8 lg:py-28">
    <div class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
      <!-- Left contact column -->
      <div class="flex flex-col justify-between lg:col-span-5">
        <div>
          <p class="mb-3 text-[13px] font-medium text-[#A78BFA]">
            Start a project
          </p>
          <h2 class="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F4F4F6]">
            Let’s build your next operational advantage.
          </h2>
          <p class="mt-5 max-w-[44ch] text-[16px] leading-[1.68] text-[#9CA3AF]">
            Share the workflow you want to automate or the internal tool you need to launch. You will receive a clear technical response directly from our engineering team.
          </p>

          <!-- Direct Email + One-click Copy -->
          <div class="mt-10 border-t border-white/[0.08] pt-8">
            <p class="text-xs font-medium text-[#7E8694]">Direct email</p>
            <div class="mt-2 flex flex-wrap items-center gap-4">
              <a
                href="mailto:Devsinsights@gmail.com"
                class="font-display text-xl font-semibold tracking-[-0.02em] text-[#F4F4F6] transition-colors hover:text-[#A78BFA] sm:text-2xl"
              >
                Devsinsights@gmail.com
              </a>
              <button
                type="button"
                class="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-md border border-white/[0.12] px-3 py-1.5 text-xs font-medium text-[#D1D5DB] transition-colors duration-150 hover:border-white/25 hover:text-white"
                @click="copyEmail"
              >
                {{ emailCopied ? 'Copied' : 'Copy' }}
              </button>
            </div>
            <p class="mt-4 text-xs text-[#8B93A1]">
              Buenos Aires (ART · UTC-3) · Working asynchronously with international teams
            </p>
          </div>
        </div>

        <div class="mt-10 flex items-center gap-6 border-t border-white/[0.08] pt-6 lg:mt-0">
          <a
            href="https://www.linkedin.com/in/devvitto/"
            target="_blank"
            rel="noopener noreferrer"
            class="nav-underline text-sm font-medium text-[#9CA3AF] transition-colors hover:text-white"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/vittolym"
            target="_blank"
            rel="noopener noreferrer"
            class="nav-underline text-sm font-medium text-[#9CA3AF] transition-colors hover:text-white"
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <!-- Right interactive inquiry form -->
      <div class="lg:col-span-7">
        <div class="rounded-xl border border-white/[0.09] bg-[#0B0B0F] p-7 sm:p-9">
          <Transition name="fade" mode="out-in">
            <form
              v-if="!submitted"
              novalidate
              class="space-y-6"
              @submit.prevent="handleSubmit"
            >
              <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label for="contact-name" class="mb-2 block text-xs font-medium text-[#D1D5DB]">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    v-model.trim="form.name"
                    type="text"
                    autocomplete="name"
                    placeholder="Alex Morgan"
                    class="w-full rounded-md border bg-[#060608] px-4 py-3 text-sm text-[#F4F4F6] placeholder-[#5F6673] transition-colors focus:border-[#8B5CF6] focus:outline-none"
                    :class="errors.name ? 'border-red-500/70' : 'border-white/[0.1] hover:border-white/[0.2]'"
                  >
                  <p v-if="errors.name" class="mt-1.5 text-xs text-red-400">{{ errors.name }}</p>
                </div>

                <div>
                  <label for="contact-email" class="mb-2 block text-xs font-medium text-[#D1D5DB]">
                    Work email
                  </label>
                  <input
                    id="contact-email"
                    v-model.trim="form.email"
                    type="email"
                    autocomplete="email"
                    placeholder="alex@company.com"
                    class="w-full rounded-md border bg-[#060608] px-4 py-3 text-sm text-[#F4F4F6] placeholder-[#5F6673] transition-colors focus:border-[#8B5CF6] focus:outline-none"
                    :class="errors.email ? 'border-red-500/70' : 'border-white/[0.1] hover:border-white/[0.2]'"
                  >
                  <p v-if="errors.email" class="mt-1.5 text-xs text-red-400">{{ errors.email }}</p>
                </div>
              </div>

              <div>
                <label class="mb-2.5 block text-xs font-medium text-[#D1D5DB]">
                  Primary focus
                </label>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="option in focusOptions"
                    :key="option"
                    type="button"
                    class="min-h-[38px] shrink-0 whitespace-nowrap rounded-md border px-3.5 py-2 text-xs font-medium transition-colors duration-150"
                    :class="form.focus === option
                      ? 'border-[#8B5CF6] bg-[#1C162F] text-white'
                      : 'border-white/[0.1] bg-[#060608] text-[#9CA3AF] hover:border-white/[0.22] hover:text-white'"
                    @click="form.focus = option"
                  >
                    {{ option }}
                  </button>
                </div>
              </div>

              <div>
                <label for="contact-message" class="mb-2 block text-xs font-medium text-[#D1D5DB]">
                  Project context
                </label>
                <textarea
                  id="contact-message"
                  v-model.trim="form.message"
                  rows="4"
                  placeholder="Describe the manual workflow, bottleneck, or tool you are looking to build..."
                  class="w-full resize-y rounded-md border bg-[#060608] px-4 py-3 text-sm leading-relaxed text-[#F4F4F6] placeholder-[#5F6673] transition-colors focus:border-[#8B5CF6] focus:outline-none"
                  :class="errors.message ? 'border-red-500/70' : 'border-white/[0.1] hover:border-white/[0.2]'"
                />
                <p v-if="errors.message" class="mt-1.5 text-xs text-red-400">{{ errors.message }}</p>
              </div>

              <div class="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                <p class="text-xs text-[#7E8694]">
                  Opens a pre-filled brief ready to send to our team.
                </p>
                <button
                  type="submit"
                  class="inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8B5CF6]"
                >
                  Prepare Project Brief
                </button>
              </div>
            </form>

            <!-- Confirmation State -->
            <div v-else class="space-y-6 py-4">
              <div>
                <p class="font-mono text-xs text-[#A78BFA]">Brief ready</p>
                <h3 class="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F6]">
                  Thanks, {{ form.name }}.
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  Your inquiry regarding <span class="text-[#F4F4F6]">{{ form.focus }}</span> is formatted below. Send it directly with your email client or copy the summary.
                </p>
              </div>

              <div class="rounded-lg border border-white/[0.08] bg-[#060608] p-5 text-sm leading-relaxed text-[#D1D5DB]">
                <p class="font-mono text-xs text-[#8B93A1]">From: {{ form.name }} ({{ form.email }})</p>
                <p class="mt-3 whitespace-pre-wrap">{{ form.message }}</p>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <a
                  :href="mailtoHref"
                  class="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-md bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8B5CF6]"
                >
                  Open in Email Client
                </a>
                <button
                  type="button"
                  class="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-md border border-white/[0.12] px-4 py-2.5 text-sm font-medium text-[#D1D5DB] transition-colors hover:border-white/25 hover:text-white"
                  @click="copyBrief"
                >
                  {{ briefCopied ? 'Brief copied' : 'Copy brief' }}
                </button>
                <button
                  type="button"
                  class="ml-auto text-sm font-medium text-[#9CA3AF] transition-colors hover:text-white"
                  @click="resetForm"
                >
                  Edit details
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  presetFocus?: string
}>()

const focusOptions = [
  'Process Automation',
  'Full-Stack Internal Tool',
  'AI & Integration',
  'Technical Advisory',
]

const form = reactive({
  name: '',
  email: '',
  focus: props.presetFocus || 'Process Automation',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  message: '',
})

const submitted = ref(false)
const emailCopied = ref(false)
const briefCopied = ref(false)

watch(() => props.presetFocus, (next) => {
  if (next && focusOptions.includes(next)) {
    form.focus = next
    submitted.value = false
  }
})

const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

const handleSubmit = () => {
  errors.name = form.name.length < 2 ? 'Please enter your name.' : ''
  errors.email = !validateEmail(form.email) ? 'Please enter a valid work email.' : ''
  errors.message = form.message.length < 15 ? 'Please include a short description of your project.' : ''

  if (!errors.name && !errors.email && !errors.message) {
    submitted.value = true
  }
}

const mailtoHref = computed(() => {
  const subject = encodeURIComponent(`[Zeroloop Inquiry] ${form.focus} — ${form.name}`)
  const body = encodeURIComponent(
    `Hi Zeroloop team,\n\nName: ${form.name}\nEmail: ${form.email}\nFocus: ${form.focus}\n\nProject context:\n${form.message}\n`
  )
  return `mailto:Devsinsights@gmail.com?subject=${subject}&body=${body}`
})

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText('Devsinsights@gmail.com')
    emailCopied.value = true
    setTimeout(() => { emailCopied.value = false }, 2200)
  } catch {
    emailCopied.value = false
  }
}

const copyBrief = async () => {
  const text = `Subject: [Zeroloop Inquiry] ${form.focus} — ${form.name}\nFrom: ${form.name} (${form.email})\n\n${form.message}`
  try {
    await navigator.clipboard.writeText(text)
    briefCopied.value = true
    setTimeout(() => { briefCopied.value = false }, 2200)
  } catch {
    briefCopied.value = false
  }
}

const resetForm = () => {
  submitted.value = false
}
</script>
