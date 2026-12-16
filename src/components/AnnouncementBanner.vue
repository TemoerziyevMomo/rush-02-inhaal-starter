<script setup>
import { ref } from 'vue'
import { X } from 'lucide-vue-next'

const isVisible = ref(true)

const handleClose = function () {
  isVisible.value = false
}
</script>

<template>
  <aside v-if="isVisible" class="announcement-banner" aria-label="Aankondiging">
    <div class="announcement-banner__inner">
      <p class="announcement-banner__text">
        Leesavond: elke eerste donderdag om 19:30 in de bibliotheek. Schrijf je gratis in!
      </p>
      <button
        type="button"
        class="announcement-banner__close"
        aria-label="Banner sluiten"
        @click="handleClose"
      >
        <X class="announcement-banner__icon" aria-hidden="true" />
      </button>
    </div>
  </aside>
</template>

<style scoped>
.announcement-banner {
  background-color: var(--color-dark-blue);
  color: var(--color-on-dark-blue);
}

.announcement-banner__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  max-width: var(--container-max);
  min-height: var(--banner-height);
  margin-inline: auto;
  padding: var(--space-1) var(--container-padding);
}

.announcement-banner__text {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  overflow-wrap: anywhere;
}

.announcement-banner__close {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--banner-close-size);
  height: var(--banner-close-size);
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.announcement-banner__close:hover {
  background-color: var(--color-overlay-light);
}

.announcement-banner__close:focus-visible {
  outline-color: var(--color-on-dark-blue);
}

.announcement-banner__icon {
  width: var(--icon-size-md);
  height: var(--icon-size-md);
}
</style>
