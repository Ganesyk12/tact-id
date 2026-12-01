<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { fanbaseHashtags, nav, site, socials } from '@/data/site'

const year = new Date().getFullYear()
const showTop = ref(false)

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function onScroll() {
  showTop.value = window.scrollY > 600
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
  <footer class="footer">
    <div class="footer__glow" aria-hidden="true" />
    <div class="footer__mark" aria-hidden="true">TACT.id</div>

    <div class="container footer__inner">
      <!-- CTA strip -->
      <div class="footer__cta">
        <div>
          <p class="footer__eyebrow">Stay close to Trisha</p>
          <h2 class="footer__cta-title">Satu panggung, satu hati — <span>TACT.id</span>.</h2>
        </div>
        <RouterLink class="btn btn--primary" to="/corner">Masuk ke Corner →</RouterLink>
      </div>

      <div class="footer__grid">
        <div class="footer__brand">
          <RouterLink to="/" class="footer__logo"> TACT<span>.</span>id </RouterLink>
          <p class="footer__tagline">{{ site.tagline }}</p>
          <p class="footer__member">{{ site.member }} · {{ site.team }}</p>
          <p class="footer__credit">Made with 💖 by fans, for Trisha.</p>

          <div class="footer__socials">
            <a
              v-for="s in socials"
              :key="s.label"
              :href="s.url"
              target="_blank"
              rel="noopener"
              :title="s.label"
              :aria-label="s.label"
            >
              <img :src="s.icon" :alt="s.label" loading="lazy" />
            </a>
          </div>
        </div>

        <div class="footer__col">
          <h3>Halaman</h3>
          <ul>
            <li v-for="item in nav" :key="item.to">
              <RouterLink :to="item.to">{{ item.label }}</RouterLink>
            </li>
          </ul>
        </div>

        <div class="footer__col footer__col--tags">
          <h3>Hashtag</h3>
          <ul class="footer__tags">
            <li v-for="tag in fanbaseHashtags" :key="tag">{{ tag }}</li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© {{ year }} {{ site.domain }}. All rights reserved.</span>
        <button v-show="showTop" type="button" class="footer__top-link" @click="scrollTop">
          Ke atas ↑
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  margin-top: auto;
  padding: clamp(48px, 6vw, 80px) 0 28px;
  overflow: hidden;
  border-top: 1px solid var(--line);
  background:
    radial-gradient(120% 120% at 85% 0%, rgba(174, 203, 240, 0.55), transparent 55%),
    linear-gradient(180deg, #ffffff 0%, var(--bg-sky) 100%);
}

.footer__glow {
  position: absolute;
  left: -10%;
  bottom: -40%;
  width: 60%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(74, 118, 200, 0.18), transparent 65%);
  filter: blur(10px);
  pointer-events: none;
}

.footer__mark {
  position: absolute;
  right: -2%;
  bottom: -6%;
  font-size: clamp(90px, 20vw, 260px);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 1;
  color: rgba(20, 38, 90, 0.045);
  pointer-events: none;
  user-select: none;
  white-space: nowrap;
}

.footer__inner {
  position: relative;
  z-index: 1;
}

/* CTA strip */
.footer__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: clamp(20px, 3vw, 32px);
  border-radius: 22px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(8px);
  box-shadow: 0 18px 50px rgba(20, 38, 90, 0.08);
  margin-bottom: clamp(36px, 5vw, 64px);
}

.footer__eyebrow {
  font-size: 11px;
  letter-spacing: 0.36em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 10px;
}

.footer__cta-title {
  font-size: clamp(22px, 3vw, 36px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  color: var(--ink);
}

.footer__cta-title span {
  color: var(--accent);
}

/* Grid */
.footer__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  gap: clamp(24px, 3vw, 44px);
  padding-bottom: clamp(32px, 4vw, 48px);
  border-bottom: 1px solid var(--line);
}

.footer__logo {
  display: inline-block;
  font-size: clamp(22px, 2.4vw, 28px);
  font-weight: 800;
  letter-spacing: 0.18em;
  text-decoration: none;
  color: var(--ink);
}

.footer__logo span {
  color: var(--accent);
}

.footer__tagline {
  margin-top: 14px;
  max-width: 300px;
  color: var(--muted);
  line-height: 1.6;
  font-size: 14px;
}

.footer__member {
  margin-top: 10px;
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted-1);
}
.footer__credit {
  margin-top: 10px;
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted-2);
}

.footer__socials {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.footer__socials a {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: #fff;
  overflow: hidden;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.footer__socials a:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 10px 22px rgba(20, 38, 90, 0.14);
}

.footer__socials img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.footer__col h3 {
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 18px;
}

.footer__col ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.footer__col a {
  position: relative;
  color: var(--muted);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.25s ease;
}

.footer__col a:hover {
  color: var(--accent);
}

.footer__tags {
  flex-direction: row !important;
  flex-wrap: wrap;
  gap: 8px !important;
}

.footer__tags li {
  font-size: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.6);
  color: var(--muted);
}

/* Bottom */
.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 22px;
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--muted-2);
}

.footer__top-link {
  padding: 9px 18px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: #fff;
  color: var(--ink);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease;
}

.footer__top-link:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

@media (max-width: 900px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer__brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 560px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }

  .footer__cta {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
