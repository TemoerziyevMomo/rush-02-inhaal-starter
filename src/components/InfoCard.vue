<script setup>
defineProps({
  title: { type: String, required: true },
  text: { type: String, required: true },
  anchorId: { type: String, default: null },
})
</script>

<template>
  <article :id="anchorId" class="info-card">
    <span class="info-card__icon">
      <slot name="icon" />
    </span>
    <h3 class="info-card__title">{{ title }}</h3>
    <p class="info-card__text">{{ text }}</p>
  </article>
</template>

<style scoped>
/* Mobiel: compact, icoon links naast titel en tekst. */
.info-card {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-content: start;
  column-gap: var(--info-card-gap);
  row-gap: var(--space-1);
  min-width: 0;
  padding: var(--info-card-padding);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: var(--color-card);
  box-shadow: var(--shadow-card);
  scroll-margin-top: var(--space-4);
}

.info-card__icon {
  display: inline-flex;
  grid-row: span 2;
  align-items: center;
  justify-content: center;
  width: var(--icon-circle-size);
  height: var(--icon-circle-size);
  border-radius: var(--radius-pill);
  background-color: var(--color-light-teal);
  color: var(--color-primary);
}

.info-card__icon :deep(svg) {
  width: var(--icon-size-md);
  height: var(--icon-size-md);
}

.info-card__title {
  font-size: var(--font-size-info-title);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

.info-card__text {
  color: var(--color-text-muted);
  font-size: var(--font-size-info-text);
  line-height: var(--line-height-info-text);
  overflow-wrap: anywhere;
}

/* Vanaf 48rem: icoon boven titel en tekst. */
@media (min-width: 48rem) {
  .info-card {
    grid-template-columns: minmax(0, 1fr);
    row-gap: var(--info-card-gap);
  }

  .info-card__icon {
    grid-row: auto;
  }
}
</style>
