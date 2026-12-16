<script setup>
import { computed, ref, watch } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import GenreFilter from './GenreFilter.vue'
import ReviewCard from './ReviewCard.vue'

const PAGE_SIZE = 6

const props = defineProps({
  reviews: { type: Array, required: true },
  genres: { type: Array, required: true },
})

const genre = defineModel('genre', { type: String, required: true })
const sort = defineModel('sort', { type: String, required: true })

const sortOptions = [
  { value: 'newest', label: 'Nieuwste' },
  { value: 'oldest', label: 'Oudste' },
  { value: 'rating', label: 'Hoogste score' },
]

const visibleCount = ref(PAGE_SIZE)

const compareNewest = function (a, b) {
  if (a.date !== b.date) {
    return a.date < b.date ? 1 : -1
  }
  return b.id - a.id
}

const compareOldest = function (a, b) {
  if (a.date !== b.date) {
    return a.date < b.date ? -1 : 1
  }
  return a.id - b.id
}

const compareRating = function (a, b) {
  if (a.rating !== b.rating) {
    return b.rating - a.rating
  }
  return compareNewest(a, b)
}

const comparators = {
  newest: compareNewest,
  oldest: compareOldest,
  rating: compareRating,
}

const filtered = computed(() =>
  genre.value === 'all'
    ? props.reviews
    : props.reviews.filter((review) => review.genre === genre.value),
)

const sorted = computed(() => filtered.value.toSorted(comparators[sort.value] ?? compareNewest))

const visible = computed(() => sorted.value.slice(0, visibleCount.value))

const hasMore = computed(() => visible.value.length < sorted.value.length)

const counterText = computed(() => `Showing ${visible.value.length} of ${sorted.value.length} reviews`)

const loadMore = function () {
  visibleCount.value += PAGE_SIZE
}

watch([genre, sort], function () {
  visibleCount.value = PAGE_SIZE
})
</script>

<template>
  <div class="review-list">
    <div class="review-list__top">
      <h3 class="review-list__title">Alle reviews</h3>
      <div class="review-list__sort">
        <label class="review-list__sort-label" for="review-sort">Sorteren:</label>
        <select id="review-sort" v-model="sort" class="review-list__select">
          <option
            v-for="option in sortOptions"
            :key="option.value"
            class="review-list__option"
            :value="option.value"
          >
            {{ option.label }}
          </option>
        </select>
        <ChevronDown class="review-list__select-icon" aria-hidden="true" />
      </div>
    </div>

    <GenreFilter v-model="genre" :genres="genres" />

    <p class="review-list__counter" lang="en" aria-live="polite">{{ counterText }}</p>

    <ul v-if="visible.length > 0" class="review-list__grid">
      <li v-for="review in visible" :key="review.id" class="review-list__item">
        <ReviewCard class="review-list__card" :review="review" />
      </li>
    </ul>
    <p v-else class="review-list__empty">Er zijn nog geen reviews in dit genre.</p>

    <button v-if="hasMore" type="button" class="review-list__more" @click="loadMore">
      Meer reviews laden
    </button>
  </div>
</template>

<style scoped>
.review-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  min-width: 0;
}

.review-list__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.review-list__title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
}

/* Mobiel: sorteren op een eigen rij, volle breedte. */
.review-list__sort {
  position: relative;
  display: flex;
  flex-basis: 100%;
  align-items: center;
  max-width: 100%;
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-card);
}

.review-list__sort:focus-within {
  outline: var(--focus-width) solid var(--color-focus);
  outline-offset: var(--focus-offset);
}

.review-list__sort-label {
  padding-left: var(--space-4);
  font-size: var(--font-size-sm);
  white-space: nowrap;
}

.review-list__select {
  flex: 1;
  min-width: 0;
  padding: var(--space-2) calc(var(--space-4) + var(--icon-size-sm) + var(--space-2)) var(--space-2) var(--space-1);
  border: 0;
  background: transparent;
  color: var(--color-text);
  font-size: var(--font-size-sm);
  color-scheme: var(--color-scheme);
  appearance: none;
  cursor: pointer;
}

.review-list__select:focus-visible {
  outline: none;
}

/* Chrome op Windows tekent de lijst met de achtergrond van de select (hier transparant = wit);
   daarom krijgen de opties altijd een eigen achtergrond en tekstkleur. */
.review-list__option {
  background-color: var(--color-card);
  color: var(--color-text);
}

.review-list__option:checked {
  background-color: var(--color-light-teal);
}

.review-list__select-icon {
  position: absolute;
  right: var(--space-3);
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  pointer-events: none;
}

.review-list__counter {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.review-list__grid {
  display: grid;
  gap: var(--review-grid-row-gap) var(--review-grid-column-gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

.review-list__item {
  display: flex;
  min-width: 0;
}

.review-list__card {
  flex: 1;
}

.review-list__empty {
  padding: var(--space-6);
  border: var(--border-width) dashed var(--color-border);
  border-radius: var(--radius-lg);
  color: var(--color-text-muted);
  text-align: center;
}

.review-list__more {
  width: 100%;
  padding: var(--space-3) var(--space-6);
  border: var(--border-width) solid var(--color-text);
  border-radius: var(--radius-pill);
  background-color: transparent;
  color: var(--color-text);
  font-size: var(--font-size-button);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
}

.review-list__more:hover {
  background-color: var(--color-card);
}

@media (min-width: 48rem) {
  .review-list__sort {
    flex-basis: auto;
  }

  .review-list__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .review-list__more {
    align-self: center;
    width: auto;
  }
}
</style>
