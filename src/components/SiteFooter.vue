<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <p class="site-footer__name">Boekenhoek</p>
        <p class="site-footer__address">Bibliotheek Noord, Leesstraat 12</p>
      </div>
      <p class="site-footer__copyright">© 2026 Boekenhoek. Een fictieve leesclub.</p>
    </div>
  </footer>
</template>

<script setup>
// Statische footer zonder props of state.
</script>

<style scoped>
.site-footer {
  background-color: var(--color-dark-blue);
  color: var(--color-on-dark-blue);
}

.site-footer__inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: var(--container-max);
  margin-inline: auto;
  padding: var(--space-7) var(--container-padding);
}

.site-footer__name {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
}

.site-footer__address,
.site-footer__copyright {
  color: var(--color-on-dark-blue-muted);
  font-size: var(--font-size-sm);
}

@media (min-width: 48rem) {
  .site-footer__inner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .site-footer__copyright {
    text-align: right;
  }
}
</style>
