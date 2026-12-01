<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps<{ target: string }>()

const now = ref(Date.now())
let timer: number | undefined

const targetMs = computed(() => new Date(props.target).getTime())
const distance = computed(() => targetMs.value - now.value)
const done = computed(() => distance.value <= 0)

const parts = computed(() => {
  const d = Math.max(distance.value, 0)
  return {
    days: Math.floor(d / (1000 * 60 * 60 * 24)),
    hours: Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((d % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((d % (1000 * 60)) / 1000),
  }
})

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})
</script>

<template>
  <div v-if="done" class="countdown__done">🎉 Selamat Ulang Tahun, Trisha! 🎂</div>
  <div v-else class="countdown">
    <div class="countdown__box">
      <span>{{ parts.days }}</span>
      <small>Hari</small>
    </div>
    <div class="countdown__box">
      <span>{{ parts.hours }}</span>
      <small>Jam</small>
    </div>
    <div class="countdown__box">
      <span>{{ parts.minutes }}</span>
      <small>Menit</small>
    </div>
    <div class="countdown__box">
      <span>{{ parts.seconds }}</span>
      <small>Detik</small>
    </div>
  </div>
</template>

<style scoped>
.countdown {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(8px, 2vw, 20px);
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
}

.countdown__box {
  min-width: 0;
  padding: clamp(14px, 3vw, 22px) 8px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid var(--line);
  backdrop-filter: blur(6px);
  text-align: center;
  transition: transform 0.3s ease;
  color: var(--ink);
}

.countdown__box:hover {
  transform: translateY(-5px);
}

.countdown__box span {
  display: block;
  font-size: clamp(22px, 6vw, 44px);
  font-weight: 800;
  letter-spacing: 0.02em;
  line-height: 1;
}

.countdown__box small {
  display: block;
  margin-top: 10px;
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--muted);
}

.countdown__done {
  font-size: clamp(22px, 3vw, 34px);
  font-weight: 700;
  color: var(--ink);
}

@media (max-width: 560px) {
  .countdown {
    gap: 8px;
  }

  .countdown__box {
    padding: 14px 6px;
  }

  .countdown__box span {
    font-size: clamp(22px, 8vw, 30px);
  }

  .countdown__box small {
    margin-top: 8px;
    font-size: 9px;
    letter-spacing: 0.08em;
  }
}
</style>
