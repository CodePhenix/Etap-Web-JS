export function useContact() {
  const pending = ref(false)
  const error = ref<string | null>(null)

  async function send(message: ContactForm) {
    pending.value = true
    error.value = null
    try {
      await $fetch('/api/contact', { method: 'POST', body: message })
    } catch {
      error.value = "L'envoi a échoué, réessaie plus tard."
      throw new Error('send failed')
    } finally {
      pending.value = false
    }
  }

  return { send, pending, error }
}