<template>
  <section ref="heroEl" class="relative overflow-hidden border-b border-white/[0.06]">
    <!-- Subtle slow-moving constellation confined strictly to the hero -->
    <div
      class="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
      style="mask-image: linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.65) 70%, transparent 100%); -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.65) 70%, transparent 100%);"
    >
      <canvas ref="canvasEl" class="h-full w-full" />
    </div>

    <div class="relative z-10 mx-auto max-w-[1240px] px-6 pb-16 pt-14 lg:px-8 lg:pb-24 lg:pt-20">
      <div class="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
        <!-- Left narrative column -->
        <div class="flex flex-col justify-center lg:col-span-6">
          <p class="mb-5 text-[13px] font-medium tracking-[0.01em] text-[#A78BFA]">
            Automation &amp; full-stack engineering
          </p>

          <h1 class="font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#F4F4F6]">
            Automate the loop. Focus on what <span class="text-[#A78BFA]">matters</span>.
          </h1>

          <p class="mt-6 max-w-[54ch] text-[17px] leading-[1.65] text-[#9CA3AF]">
            We engineer custom internal tools, workflow automations, and AI integrations that replace brittle spreadsheets and manual handoffs with reliable production software.
          </p>

          <div class="mt-9 flex flex-wrap items-center gap-6">
            <a
              href="#contact"
              class="inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8B5CF6]"
            >
              Schedule Discovery Call
            </a>
            <a
              href="#work"
              class="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-[#D1D5DB] transition-colors duration-150 hover:text-white"
            >
              Explore Case Studies
              <svg class="h-4 w-4 text-[#A78BFA]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <div class="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.08] pt-6 text-[13px] text-[#8B93A1]">
            <span>Senior-led consultancy</span>
            <span aria-hidden="true" class="text-white/20">·</span>
            <span>Buenos Aires, serving teams globally</span>
            <span aria-hidden="true" class="text-white/20">·</span>
            <span>Direct engineering access</span>
          </div>
        </div>

        <!-- Right dominant architectural visual -->
        <div class="lg:col-span-6">
          <div class="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-white/[0.09] bg-[#0B0B0F] lg:min-h-[440px]">
            <img
              v-show="!imgFailed"
              src="/images/hero_automation_system.jpg"
              alt="Precision obsidian and smoked-glass interlocking loop representing automated enterprise software pipelines"
              referrerpolicy="no-referrer"
              class="h-full w-full object-cover object-center transition-transform duration-700 ease-settle hover:scale-[1.02]"
              @error="imgFailed = true"
            >
            <div
              v-if="imgFailed"
              class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131020] via-[#0B0B0F] to-[#050505] p-8 text-center"
            >
              <img src="/logo_zl-cropped.svg" alt="Zeroloop emblem" class="mb-4 h-16 w-auto opacity-80">
              <p class="font-display text-lg font-semibold text-[#F4F4F6]">Zeroloop Systems</p>
              <p class="mt-1 text-sm text-[#9CA3AF]">Automation &amp; Internal Platforms</p>
            </div>
            <div
              class="pointer-events-none absolute inset-0"
              style="background: linear-gradient(180deg, rgba(5,5,5,0.06) 0%, transparent 45%, rgba(5,5,5,0.55) 100%);"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
}

const imgFailed = ref(false)
const heroEl = ref<HTMLElement | null>(null)
const canvasEl = ref<HTMLCanvasElement | null>(null)

let ctx: CanvasRenderingContext2D | null = null
let particles: Particle[] = []
let animationId: number | null = null
let resizeObserver: ResizeObserver | null = null
let reducedMotion = false
let width = 0
let height = 0

const initParticles = () => {
  const host = heroEl.value
  const c = canvasEl.value
  if (!host || !c) return

  const rect = host.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = rect.width
  height = rect.height

  c.width = Math.floor(width * dpr)
  c.height = Math.floor(height * dpr)
  c.style.width = `${width}px`
  c.style.height = `${height}px`

  ctx = c.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const count = Math.min(Math.max(Math.round((width * height) / 21000), 28), 52)
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.24,
    vy: (Math.random() - 0.5) * 0.24,
    size: Math.random() * 1.6 + 0.9,
  }))
}

const drawFrame = (advance: boolean) => {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)

  ctx.fillStyle = 'rgba(139, 92, 246, 0.30)'
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.14)'
  ctx.lineWidth = 1

  const maxDist = 175

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]

    if (advance) {
      p.x += p.vx
      p.y += p.vy
      if (p.x < 0 || p.x > width) p.vx *= -1
      if (p.y < 0 || p.y > height) p.vy *= -1
    }

    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fill()

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j]
      const dist = Math.hypot(p.x - p2.x, p.y - p2.y)

      if (dist < maxDist) {
        ctx.globalAlpha = (1 - dist / maxDist) * 0.85
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.stroke()
      }
    }
    ctx.globalAlpha = 1
  }
}

const animate = () => {
  drawFrame(true)
  animationId = requestAnimationFrame(animate)
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  initParticles()

  if (reducedMotion) {
    drawFrame(false)
  } else {
    animate()
  }

  if (heroEl.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      initParticles()
      if (reducedMotion) drawFrame(false)
    })
    resizeObserver.observe(heroEl.value)
  }
})

onUnmounted(() => {
  if (animationId !== null) cancelAnimationFrame(animationId)
  if (resizeObserver) resizeObserver.disconnect()
})
</script>