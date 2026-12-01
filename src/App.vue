<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import SiteFooter from '@/components/SiteFooter.vue'
import TrishaBot from '@/components/TrishaBot.vue'
import { nav, site } from '@/data/site'

const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)

const overHero = computed(() => route.name === 'home' && !scrolled.value)
const isAdmin = computed(
  () => route.path === '/admin-dash' || route.path.startsWith('/admin-dash/'),
)

function onScroll() {
  scrolled.value = window.scrollY > 24
}

function closeMenu() {
  menuOpen.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="site" :class="{ 'is-admin': isAdmin }">
    <header
      v-if="!isAdmin"
      class="site-header"
      :class="{ 'is-scrolled': scrolled, 'is-open': menuOpen, 'is-over-hero': overHero }"
    >
      <RouterLink to="/" class="brand" @click="closeMenu">
        TACT<span class="brand__dot">.</span>id
      </RouterLink>

      <nav class="site-nav" :class="{ 'is-open': menuOpen }">
        <RouterLink v-for="item in nav" :key="item.to" :to="item.to" @click="closeMenu">
          {{ item.label }}
        </RouterLink>
      </nav>

      <span class="site-meta">{{ site.generation }}</span>

      <button
        class="menu-toggle"
        :aria-expanded="menuOpen"
        aria-label="Buka menu"
        @click="menuOpen = !menuOpen"
      >
        <span /><span /><span />
      </button>
    </header>

    <RouterView />

    <SiteFooter v-if="!isAdmin" />
    <TrishaBot v-if="!isAdmin" />
  </div>
</template>

<style scoped>
.site {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
}

.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 22px clamp(20px, 5vw, 72px);
  color: var(--ink);
  transition:
    background-color 0.35s ease,
    backdrop-filter 0.35s ease,
    padding 0.35s ease,
    border-color 0.35s ease,
    color 0.35s ease;
  border-bottom: 1px solid transparent;
}

.site-header.is-scrolled,
.site-header.is-open {
  padding-top: 14px;
  padding-bottom: 14px;
  background-color: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(14px);
  border-bottom-color: var(--line);
  color: var(--ink);
}

.site-header.is-over-hero:not(.is-scrolled):not(.is-open) {
  color: #fff;
}

.brand {
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.22em;
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
}

.brand__dot {
  color: var(--accent);
}

.site-header.is-over-hero:not(.is-scrolled):not(.is-open) .brand__dot {
  color: #8fb2ef;
}

.site-nav {
  display: flex;
  align-items: center;
  gap: clamp(18px, 2.4vw, 36px);
}

.site-nav a {
  position: relative;
  font-size: 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.25s ease;
}

.site-nav a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 100%;
  height: 1px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.3s ease;
}

.site-nav a:hover,
.site-nav a.router-link-exact-active {
  color: var(--ink);
}

.site-nav a:hover::after,
.site-nav a.router-link-exact-active::after {
  transform: scaleX(1);
  transform-origin: left;
}

.site-meta {
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--muted-2);
  white-space: nowrap;
}

.site-header.is-over-hero:not(.is-scrolled):not(.is-open) .site-nav a {
  color: rgba(255, 255, 255, 0.72);
}

.site-header.is-over-hero:not(.is-scrolled):not(.is-open) .site-nav a::after {
  background: #fff;
}

.site-header.is-over-hero:not(.is-scrolled):not(.is-open) .site-nav a:hover,
.site-header.is-over-hero:not(.is-scrolled):not(.is-open) .site-nav a.router-link-exact-active {
  color: #fff;
}

.site-header.is-over-hero:not(.is-scrolled):not(.is-open) .site-meta {
  color: rgba(255, 255, 255, 0.6);
}

.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 6px;
}

.menu-toggle span {
  width: 24px;
  height: 2px;
  background: var(--ink);
  border-radius: 2px;
  transition:
    transform 0.3s ease,
    opacity 0.3s ease,
    background-color 0.3s ease;
}

.site-header.is-over-hero:not(.is-scrolled):not(.is-open) .menu-toggle span {
  background: #fff;
}

@media (max-width: 760px) {
  .site-meta {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }

  .site-header.is-open .menu-toggle span:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
  }

  .site-header.is-open .menu-toggle span:nth-child(2) {
    opacity: 0;
  }

  .site-header.is-open .menu-toggle span:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
  }

  .site-nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 4px clamp(20px, 5vw, 72px) 12px;
    border-radius: 0;
    background: rgba(255, 255, 255, 0.98);
    border: 0;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    box-shadow: 0 24px 40px rgba(20, 38, 90, 0.12);
    backdrop-filter: blur(16px);
    transform-origin: top;
    transform: scaleY(0);
    opacity: 0;
    pointer-events: none;
    transition:
      transform 0.25s ease,
      opacity 0.25s ease;
  }

  .site-nav a {
    width: 100%;
    padding: 14px 0;
    font-size: 13px;
    letter-spacing: 0.16em;
    color: var(--ink);
  }

  .site-nav a + a {
    border-top: 1px solid var(--line);
  }

  .site-nav a::after {
    display: none;
  }

  .site-nav.is-open {
    transform: scaleY(1);
    opacity: 1;
    pointer-events: auto;
  }
}
</style>
