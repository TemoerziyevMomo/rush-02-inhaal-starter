<script setup>
import { computed } from 'vue'

const props = defineProps({
  genres: { type: Array, required: true },
})

const model = defineModel({ type: String, required: true })

const options = computed(() => [
  { value: 'all', label: 'Alle' },
  ...props.genres.map((genre) => ({ value: genre, label: genre })),
])

const selectGenre = function (value) {
  model.value = value
}
</script>

<template>
  <div class="genre-filter" role="group" aria-label="Filter op genre">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="genre-filter__chip"
      :class="{ 'genre-filter__chip--active': model === option.value }"
      :aria-pressed="model === option.value ? 'true' : 'false'"
      @click="selectGenre(option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.genre-filter {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.genre-filter__chip {
  padding: var(--space-2) var(--space-4);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-pill);
  background-color: var(--color-card);
  color: var(--color-text);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
}

.genre-filter__chip:hover {
  border-color: var(--color-primary);
}

.genre-filter__chip--active {
  border-color: var(--color-primary);
  background-color: var(--color-primary);
  color: var(--color-on-primary);
}
</style>
