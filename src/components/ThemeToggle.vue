<script setup>
import { Moon, Sun } from 'lucide-vue-next'
import { useTheme } from '../composables/useTheme.js'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    aria-label="Donker thema"
    :aria-pressed="isDark ? 'true' : 'false'"
    @click="toggleTheme"
  >
    <Sun v-if="isDark" class="theme-toggle__icon" aria-hidden="true" />
    <Moon v-else class="theme-toggle__icon" aria-hidden="true" />
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--theme-toggle-size);
  height: var(--theme-toggle-size);
  padding: 0;
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-pill);
  background-color: var(--color-card);
  color: var(--color-text);
  cursor: pointer;
}

.theme-toggle:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.theme-toggle__icon {
  width: var(--icon-size-md);
  height: var(--icon-size-md);
}
</style>
