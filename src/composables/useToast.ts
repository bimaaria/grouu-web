import { ref } from 'vue'

interface ToastState {
  title: string
  message: string
  visible: boolean
}

const state = ref<ToastState>({ title: '', message: '', visible: false })
let timer: ReturnType<typeof setTimeout> | null = null

export function useToast() {
  function showToast(err: unknown) {
    let title = 'Something went wrong'
    let message = typeof err === 'string' ? err : JSON.stringify(err)

    try {
      const raw = typeof err === 'string' ? err : JSON.stringify(err)
      const parsed = JSON.parse(raw.slice(raw.indexOf('{'))) as Record<string, unknown>
      const e = (parsed.error ?? parsed) as Record<string, unknown>
      if (e.status) title = String(e.status).replace(/_/g, ' ')
      if (e.message) message = String(e.message)
    } catch {
      // keep defaults
    }

    state.value = { title, message, visible: true }
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => { state.value.visible = false }, 5000)
  }

  return { state, showToast }
}
