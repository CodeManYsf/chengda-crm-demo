import { ref, onUnmounted } from 'vue'

export function useViewport() {
  const mobile = ref(false)
  const narrow = ref(false)
  function resize() {
    mobile.value = window.innerWidth <= 665
    narrow.value = window.innerWidth <= 865
  }
  resize()
  window.addEventListener('resize', resize)
  onUnmounted(() => window.removeEventListener('resize', resize))
  return { mobile, narrow }
}
