<template>
  <div class="relative min-h-screen">
    <BgCanvas />
    <AppNav />
    <main id="top" class="relative z-10">
      <HeroSection />
      <MetricsSection />
      <ServicesSection />
      <WorkSection @inquire="handleProjectInquiry" />
      <StackSection />
      <AboutSection />
      <ContactSection :preset-focus="selectedFocus" />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const selectedFocus = ref<string>('Process Automation')

const handleProjectInquiry = (focus: string) => {
  selectedFocus.value = focus
  const el = document.getElementById('contact')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>
