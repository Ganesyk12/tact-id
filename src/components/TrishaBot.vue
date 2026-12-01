<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { botReply } from '@/data/bot'

interface ChatMessage {
  text: string
  from: 'bot' | 'user'
}

const open = ref(false)
const input = ref('')
const messages = ref<ChatMessage[]>([
  { text: 'Hai! Aku TrishaBot 🤍 Mau tanya atau curhat tentang Trisha JKT48?', from: 'bot' },
])
const listEl = ref<HTMLElement | null>(null)

async function send() {
  const text = input.value.trim()
  if (!text) return
  messages.value.push({ text, from: 'user' })
  input.value = ''
  await nextTick()
  scrollToEnd()

  const reply = botReply(text)
  window.setTimeout(async () => {
    messages.value.push({ text: reply, from: 'bot' })
    await nextTick()
    scrollToEnd()
  }, 600)
}

function scrollToEnd() {
  if (listEl.value) listEl.value.scrollTop = listEl.value.scrollHeight
}
</script>

<template>
  <div class="bot">
    <transition name="pop">
      <section v-if="open" class="bot__window" aria-label="TrishaBot">
        <header class="bot__header">
          <span>TrishaBot 💬</span>
          <button class="bot__close" aria-label="Tutup chat" @click="open = false">×</button>
        </header>

        <div ref="listEl" class="bot__messages">
          <div
            v-for="(msg, i) in messages"
            :key="i"
            class="bot__message"
            :class="`bot__message--${msg.from}`"
          >
            {{ msg.text }}
          </div>
        </div>

        <form class="bot__input" @submit.prevent="send">
          <input v-model="input" type="text" placeholder="Ketik pesan..." aria-label="Pesan" />
          <button type="submit">Kirim</button>
        </form>
      </section>
    </transition>

    <button class="bot__toggle" aria-label="Buka chat TrishaBot" @click="open = !open">
      <img src="/images/TrishaLand.webp" alt="TrishaBot" />
    </button>
  </div>
</template>

<style scoped>
.bot__toggle {
  position: fixed;
  bottom: 25px;
  right: 25px;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: #fff;
  cursor: pointer;
  overflow: hidden;
  padding: 0;
  z-index: 60;
  box-shadow: 0 10px 30px rgba(20, 38, 90, 0.22);
  transition: transform 0.3s ease;
}

.bot__toggle:hover {
  transform: scale(1.08);
}

.bot__toggle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bot__window {
  position: fixed;
  bottom: 100px;
  right: 25px;
  width: min(340px, calc(100vw - 40px));
  height: 460px;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid var(--line);
  box-shadow: 0 24px 60px rgba(20, 38, 90, 0.24);
  z-index: 60;
}

.bot__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
  background: var(--bg-sky);
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink);
}

.bot__close {
  background: none;
  border: 0;
  color: var(--muted);
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
}

.bot__messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bot__message {
  max-width: 82%;
  padding: 10px 14px;
  border-radius: 16px;
  font-size: 14px;
  line-height: 1.45;
}

.bot__message--bot {
  align-self: flex-start;
  background: var(--surface-2);
  border: 1px solid var(--line);
  color: var(--ink);
}

.bot__message--user {
  align-self: flex-end;
  background: var(--accent);
  color: #fff;
}

.bot__input {
  display: flex;
  border-top: 1px solid var(--line);
}

.bot__input input {
  flex: 1;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ink);
  padding: 12px 16px;
  font-size: 14px;
}

.bot__input button {
  border: 0;
  background: var(--accent);
  color: #fff;
  padding: 0 18px;
  font-weight: 600;
  cursor: pointer;
}

.pop-enter-active,
.pop-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.pop-enter-from,
.pop-leave-to {
  opacity: 0;
  transform: translateY(16px);
}
</style>
