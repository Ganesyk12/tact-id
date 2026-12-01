<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { timelineEvents, wheelColors } from '@/data/timeline'

const canvasEl = ref<HTMLCanvasElement | null>(null)
const trackEl = ref<HTMLElement | null>(null)

const events = timelineEvents
const slices = events.map((e) => e.title)
const sliceAngle = 360 / slices.length

const activeIndex = ref(0)
const activeEvent = computed(() => events[activeIndex.value]!)

let rotation = 0
let isDragging = false
let startAngle = 0
let velocity = 0
let lastTime = 0
let animating = false
let userScrolling = false
let scrollTimeout: number | undefined

function drawWheel() {
  const canvas = canvasEl.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const radius = canvas.width / 2
  const step = (2 * Math.PI) / slices.length
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  for (let i = 0; i < slices.length; i++) {
    const angle = i * step + (rotation * Math.PI) / 180
    ctx.beginPath()
    ctx.moveTo(radius, radius)
    ctx.arc(radius, radius, radius, angle, angle + step)
    ctx.fillStyle = wheelColors[i % wheelColors.length]!
    ctx.fill()
    ctx.closePath()

    ctx.save()
    ctx.translate(radius, radius)
    ctx.rotate(angle + step / 2)
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 17px Poppins, Inter, sans-serif'
    ctx.fillText(slices[i]!, radius - 12, 0)
    ctx.restore()
  }
}

function pointer(e: MouseEvent | TouchEvent) {
  const t = (e as TouchEvent).touches?.[0]
  return t
    ? { x: t.clientX, y: t.clientY }
    : { x: (e as MouseEvent).clientX, y: (e as MouseEvent).clientY }
}

function getAngle(e: MouseEvent | TouchEvent) {
  const canvas = canvasEl.value
  if (!canvas) return 0
  const rect = canvas.getBoundingClientRect()
  const { x, y } = pointer(e)
  const dx = x - (rect.left + rect.width / 2)
  const dy = y - (rect.top + rect.height / 2)
  return Math.atan2(dy, dx) * (180 / Math.PI)
}

function startDrag(e: MouseEvent | TouchEvent) {
  isDragging = true
  velocity = 0
  lastTime = performance.now()
  startAngle = getAngle(e) - rotation
}

function onMove(e: MouseEvent | TouchEvent) {
  if (!isDragging) return
  if (e.cancelable) e.preventDefault()
  const angle = getAngle(e)
  const newRotation = angle - startAngle
  const now = performance.now()
  const delta = now - lastTime || 16
  velocity = ((newRotation - rotation) / delta) * 16
  rotation = newRotation
  lastTime = now
  drawWheel()
}

function endDrag() {
  if (!isDragging) return
  isDragging = false
  if (Math.abs(velocity) > 0.2) animateSpin()
  else updateActiveEvent()
}

function animateSpin() {
  if (animating) return
  animating = true
  const step = () => {
    if (Math.abs(velocity) < 0.05) {
      animating = false
      updateActiveEvent()
      return
    }
    rotation += velocity
    velocity *= 0.98
    drawWheel()
    window.requestAnimationFrame(step)
  }
  window.requestAnimationFrame(step)
}

function spinToIndex(i: number) {
  if (animating) return
  animating = true
  const targetAngle = 360 - (i * sliceAngle + sliceAngle / 2)
  const diff = ((targetAngle - rotation + 540) % 360) - 180
  const frames = 60
  let frame = 0
  const animateToTarget = () => {
    if (frame >= frames) {
      rotation = targetAngle
      drawWheel()
      animating = false
      updateActiveEvent()
      return
    }
    rotation += diff / frames
    drawWheel()
    frame++
    window.requestAnimationFrame(animateToTarget)
  }
  animateToTarget()
}

function updateActiveEvent() {
  const normalized = ((rotation % 360) + 360) % 360
  const index = Math.floor(((360 - normalized) % 360) / sliceAngle)
  const safe = ((index % events.length) + events.length) % events.length
  activeIndex.value = safe

  const track = trackEl.value
  if (!userScrolling && track) {
    const el = track.children[safe] as HTMLElement | undefined
    if (el) {
      const left = el.offsetLeft - track.clientWidth / 2 + el.clientWidth / 2
      track.scrollTo({ left, behavior: 'smooth' })
    }
  }
}

function onTrackScroll() {
  userScrolling = true
  window.clearTimeout(scrollTimeout)
  scrollTimeout = window.setTimeout(() => {
    userScrolling = false
  }, 800)
}

onMounted(() => {
  drawWheel()
  const canvas = canvasEl.value
  canvas?.addEventListener('mousedown', startDrag)
  canvas?.addEventListener('touchstart', startDrag, { passive: true })
  window.addEventListener('mousemove', onMove)
  window.addEventListener('touchmove', onMove, { passive: false })
  window.addEventListener('mouseup', endDrag)
  window.addEventListener('touchend', endDrag)
  trackEl.value?.addEventListener('scroll', onTrackScroll, { passive: true })
})

onUnmounted(() => {
  const canvas = canvasEl.value
  canvas?.removeEventListener('mousedown', startDrag)
  canvas?.removeEventListener('touchstart', startDrag)
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('touchmove', onMove)
  window.removeEventListener('mouseup', endDrag)
  window.removeEventListener('touchend', endDrag)
  trackEl.value?.removeEventListener('scroll', onTrackScroll)
  window.clearTimeout(scrollTimeout)
})
</script>

<template>
  <div class="tw">
    <div class="tw__top">
      <div class="tw__wheel">
        <canvas ref="canvasEl" width="500" height="500" class="tw__canvas" />
        <span class="tw__arrow" aria-hidden="true" />
        <span class="tw__hub" aria-hidden="true" />
      </div>

      <div class="tw__info">
        <h3>{{ activeEvent.title }}</h3>
        <p v-html="activeEvent.desc" />
        <img :src="activeEvent.img" :alt="activeEvent.title" loading="lazy" />
      </div>
    </div>

    <div ref="trackEl" class="tw__track">
      <button
        v-for="(e, i) in events"
        :key="e.title"
        type="button"
        class="tw__event"
        :class="{ 'is-active': activeIndex === i }"
        @click="spinToIndex(i)"
      >
        <img :src="e.img" :alt="e.title" loading="lazy" />
        <span>{{ e.title }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.tw__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: clamp(24px, 5vw, 60px);
  margin-bottom: 28px;
}

.tw__wheel {
  position: relative;
  width: min(460px, 82vw);
  aspect-ratio: 1;
  flex: 0 0 auto;
}

.tw__canvas {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 50%;
  cursor: grab;
  user-select: none;
  touch-action: none;
  box-shadow: 0 10px 30px rgba(20, 38, 90, 0.18);
}

.tw__canvas:active {
  cursor: grabbing;
}

.tw__arrow {
  position: absolute;
  right: -12px;
  top: 50%;
  transform: translateY(-50%) rotate(180deg);
  width: 0;
  height: 0;
  border-top: 14px solid transparent;
  border-bottom: 14px solid transparent;
  border-right: 22px solid #fff;
  filter: drop-shadow(0 0 3px rgba(20, 38, 90, 0.35));
  z-index: 5;
  pointer-events: none;
}

.tw__hub {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  box-shadow:
    inset 0 0 6px rgba(20, 38, 90, 0.12),
    0 0 6px rgba(20, 38, 90, 0.14);
  pointer-events: none;
}

.tw__info {
  flex: 1 1 300px;
  max-width: 420px;
  padding: clamp(20px, 3vw, 28px);
  border-radius: 18px;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: 0 10px 30px rgba(20, 38, 90, 0.08);
}

.tw__info h3 {
  font-size: clamp(20px, 2.4vw, 26px);
  font-weight: 700;
  color: var(--accent-strong);
  margin-bottom: 10px;
}

.tw__info p {
  font-size: 14px;
  line-height: 1.7;
  color: var(--muted);
}

.tw__info p :deep(b) {
  color: var(--ink);
}

.tw__info img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid var(--line);
  margin-top: 16px;
}

.tw__track {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding: 20px 0;
  scroll-snap-type: x mandatory;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.tw__track::-webkit-scrollbar {
  display: none;
}

.tw__event {
  flex: 0 0 168px;
  scroll-snap-align: center;
  border: 0;
  padding: 0;
  background: none;
  text-align: left;
  cursor: pointer;
  opacity: 0.5;
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.tw__event:hover,
.tw__event.is-active {
  opacity: 1;
  transform: translateY(-3px);
}

.tw__event img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 12px;
  border: 1px solid var(--line);
}

.tw__event.is-active img {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(74, 118, 200, 0.35);
}

.tw__event span {
  display: block;
  margin-top: 8px;
  font-size: 12px;
  color: var(--muted);
}

.tw__event.is-active span {
  color: var(--ink);
  font-weight: 600;
}

@media (max-width: 860px) {
  .tw__top {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tw__event {
    transition: none;
  }
}
</style>
