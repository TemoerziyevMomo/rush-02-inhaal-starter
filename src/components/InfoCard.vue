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
.info-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  min-width: 0;
  padding: var(--space-5);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: var(--color-card);
  box-shadow: var(--shadow-card);
  scroll-margin-top: var(--space-4);
}

.info-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--icon-circle-size);
  height: var(--icon-circle-size);
  margin-bottom: var(--space-2);
  border-radius: var(--radius-pill);
  background-color: var(--color-light-teal);
  color: var(--color-primary);
}

.info-card__icon :deep(svg) {
  width: var(--icon-size-md);
  height: var(--icon-size-md);
}

.info-card__title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
}

.info-card__text {
  color: var(--color-text-muted);
  overflow-wrap: anywhere;
}
</style>
