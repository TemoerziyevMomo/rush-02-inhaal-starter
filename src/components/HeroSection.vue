<script setup>
import { computed } from 'vue'
import { formatAverage } from '../utils/format.js'
import BooksIllustration from './BooksIllustration.vue'

const props = defineProps({
  reviewCount: { type: Number, required: true },
  genreCount: { type: Number, required: true },
  averageRating: { type: Number, required: true },
})

const formattedAverage = computed(() => formatAverage(props.averageRating))
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__inner">
      <div class="hero__content">
        <p class="hero__eyebrow">Leesclub voor elke lezer</p>
        <h1 id="hero-title" class="hero__title">Lees mee. Laat je mening achter.</h1>
        <p class="hero__text">
          Ontdek wat andere leden lezen, geef je eigen score en vertel waarom een boek de moeite
          waard is. Geen account nodig.
        </p>
        <div class="hero__actions">
          <a class="hero__button hero__button--primary" href="#review-form">Schrijf een review</a>
          <a class="hero__button hero__button--outline" href="#info">Bekijk het maandboek</a>
        </div>
        <dl class="hero__stats">
          <div class="hero__stat">
            <dt class="hero__stat-label">reviews</dt>
            <dd class="hero__stat-value">{{ reviewCount }}</dd>
          </div>
          <div class="hero__stat">
            <dt class="hero__stat-label">genres</dt>
            <dd class="hero__stat-value">{{ genreCount }}</dd>
          </div>
          <div class="hero__stat">
            <dt class="hero__stat-label">gemiddelde score</dt>
            <dd class="hero__stat-value">{{ formattedAverage }}</dd>
          </div>
        </dl>
      </div>
      <div class="hero__media">
        <BooksIllustration class="hero__image" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero__inner {
  display: grid;
  gap: var(--space-7);
  max-width: var(--container-max);
  margin-inline: auto;
  padding: var(--space-7) var(--container-padding);
}

.hero__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  min-width: 0;
}

.hero__eyebrow {
  color: var(--color-eyebrow);
  font-size: var(--font-size-eyebrow);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--letter-spacing-eyebrow);
  text-transform: uppercase;
}

.hero__title {
  font-size: var(--font-size-h1);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-h1);
  letter-spacing: var(--letter-spacing-tight);
  overflow-wrap: anywhere;
}

.hero__text {
  max-width: var(--measure);
  color: var(--color-text-muted);
  font-size: var(--font-size-lead);
}

.hero__actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.hero__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: var(--space-3) var(--space-5);
  border: var(--border-width) solid var(--color-primary);
  border-radius: var(--radius-pill);
  font-size: var(--font-size-button);
  font-weight: var(--font-weight-semibold);
  text-align: center;
  text-decoration: none;
}

.hero__button--primary {
  background-color: var(--color-primary);
  color: var(--color-on-primary);
}

.hero__button--primary:hover {
  border-color: var(--color-primary-hover);
  background-color: var(--color-primary-hover);
}

.hero__button--outline {
  border-color: var(--color-text);
  background-color: transparent;
  color: var(--color-text);
}

.hero__button--outline:hover {
  background-color: var(--color-section);
}

.hero__stats {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-6);
  margin: 0;
}

.hero__stat {
  display: flex;
  flex-direction: column-reverse;
}

.hero__stat-value {
  margin: 0;
  color: var(--color-primary);
  font-size: var(--font-size-stat);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

.hero__stat-label {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.hero__media {
  min-width: 0;
  overflow: hidden;
  border-radius: var(--radius-illustration);
}

.hero__image {
  width: 100%;
}

@media (min-width: 48rem) {
  .hero__actions {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .hero__button {
    width: auto;
  }
}

@media (min-width: 64rem) {
  .hero__inner {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding-block: var(--space-8);
  }
}
</style>
