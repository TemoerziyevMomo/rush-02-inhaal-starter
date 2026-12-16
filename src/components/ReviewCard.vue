<script setup>
import { computed } from 'vue'
import StarRating from './StarRating.vue'
import { formatShortDate } from '../utils/format.js'

const props = defineProps({
  review: { type: Object, required: true },
})

const initial = computed(() => props.review.author.trim().charAt(0).toLocaleUpperCase('nl'))
const shortDate = computed(() => formatShortDate(props.review.date))
</script>

<template>
  <article class="review-card">
    <header class="review-card__header">
      <span class="review-card__avatar" aria-hidden="true">{{ initial }}</span>
      <div class="review-card__meta">
        <p class="review-card__author">{{ review.author }}</p>
        <p class="review-card__date">
          <time :datetime="review.date">{{ shortDate }}</time>
        </p>
      </div>
      <StarRating class="review-card__rating" :rating="review.rating" />
    </header>
    <div class="review-card__book">
      <h4 class="review-card__title">{{ review.book }}</h4>
      <span class="review-card__genre">{{ review.genre }}</span>
    </div>
    <p class="review-card__text">{{ review.review }}</p>
  </article>
</template>

<style scoped>
.review-card {
  display: flex;
  flex-direction: column;
  gap: var(--review-card-gap);
  min-width: 0;
  padding: var(--review-card-padding-block) var(--review-card-padding-inline);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-card);
  background-color: var(--color-card);
  box-shadow: var(--shadow-card);
}

.review-card__header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.review-card__avatar {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--avatar-size);
  height: var(--avatar-size);
  border-radius: var(--radius-pill);
  background-color: var(--color-light-teal);
  color: var(--color-primary);
  font-weight: var(--font-weight-bold);
}

.review-card__meta {
  flex: 1;
  min-width: 0;
  line-height: var(--line-height-tight);
}

.review-card__author {
  font-weight: var(--font-weight-medium);
  overflow-wrap: anywhere;
}

.review-card__date {
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
}

.review-card__book {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.review-card__title {
  margin: 0;
  font-size: var(--font-size-card-title);
  font-weight: var(--font-weight-bold);
  overflow-wrap: anywhere;
}

.review-card__genre {
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-pill);
  background-color: var(--color-light-teal);
  color: var(--color-primary);
  font-size: var(--font-size-genre);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-tight);
}

.review-card__text {
  color: var(--color-text-muted);
  font-size: var(--font-size-card-text);
  line-height: var(--line-height-base);
  overflow-wrap: anywhere;
}
</style>
