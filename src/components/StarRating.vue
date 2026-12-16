<script setup>
import { computed } from 'vue'
import { Star } from 'lucide-vue-next'

const props = defineProps({
  rating: { type: Number, required: true },
  max: { type: Number, default: 5 },
})

const label = computed(() => `${props.rating} van ${props.max} sterren`)
</script>

<template>
  <span class="star-rating" role="img" :aria-label="label">
    <Star
      v-for="index in max"
      :key="index"
      class="star-rating__star"
      :class="{ 'star-rating__star--filled': index <= rating }"
      :fill="index <= rating ? 'currentColor' : 'none'"
      aria-hidden="true"
    />
  </span>
</template>

<style scoped>
.star-rating {
  display: inline-flex;
  flex-shrink: 0;
  gap: var(--star-gap);
}

/* Lege ster: enkel omlijnd (fill="none" in de template). */
.star-rating__star {
  width: var(--star-size);
  height: var(--star-size);
  color: var(--color-star-empty);
}

.star-rating__star--filled {
  color: var(--color-accent);
}
</style>
