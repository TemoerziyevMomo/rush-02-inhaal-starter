import { onMounted, onUnmounted, ref } from 'vue'

const STORAGE_KEY = 'boekenhoek-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

const isDark = ref(document.documentElement.dataset.theme === 'dark')

const readStoredTheme = function () {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

const writeStoredTheme = function (theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Opslag niet beschikbaar: thema geldt dan enkel voor dit bezoek.
  }
}

const applyTheme = function (dark) {
  isDark.value = dark
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}

export const useTheme = function () {
  const mediaQuery = window.matchMedia(DARK_QUERY)

  const handleSystemChange = function (event) {
    if (readStoredTheme() === null) {
      applyTheme(event.matches)
    }
  }

  const toggleTheme = function () {
    const nextDark = !isDark.value
    applyTheme(nextDark)
    writeStoredTheme(nextDark ? 'dark' : 'light')
  }

  onMounted(function () {
    mediaQuery.addEventListener('change', handleSystemChange)
  })

  onUnmounted(function () {
    mediaQuery.removeEventListener('change', handleSystemChange)
  })

  return { isDark, toggleTheme }
}
