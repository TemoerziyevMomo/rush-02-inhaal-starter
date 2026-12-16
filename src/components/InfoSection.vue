<script setup>
import { BookOpen, Calendar, Repeat } from 'lucide-vue-next'
import InfoCard from './InfoCard.vue'
</script>

<template>
  <section id="info" class="info-section" aria-labelledby="info-title">
    <div class="info-section__inner">
      <p class="info-section__eyebrow">Wat je moet weten</p>
      <h2 id="info-title" class="info-section__title">Alles voor je de eerste pagina omslaat</h2>
      <div class="info-section__grid">
        <InfoCard
          anchor-id="maandboek"
          title="Maandboek"
          text="Elke maand kiezen we samen een boek. Lees mee en deel je mening in de reviews hieronder."
        >
          <template #icon><BookOpen aria-hidden="true" /></template>
        </InfoCard>
        <InfoCard
          anchor-id="leesavond"
          title="Leesavond"
          text="Elke eerste donderdag om 19:30 in de bibliotheek. Koffie en thee zijn voorzien."
        >
          <template #icon><Calendar aria-hidden="true" /></template>
        </InfoCard>
        <InfoCard
          title="Boekenruil"
          text="Breng een boek mee dat je uit hebt en ruil het voor een nieuw leesavontuur."
        >
          <template #icon><Repeat aria-hidden="true" /></template>
        </InfoCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.info-section {
  scroll-margin-top: var(--space-4);
}

.info-section__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  max-width: var(--container-max);
  margin-inline: auto;
  padding: var(--space-7) var(--container-padding) var(--space-8);
  text-align: center;
}

.info-section__eyebrow {
  color: var(--color-eyebrow);
  font-size: var(--font-size-eyebrow);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--letter-spacing-eyebrow);
  text-transform: uppercase;
}

.info-section__title {
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-h2);
}

.info-section__grid {
  display: grid;
  gap: var(--space-5);
  width: 100%;
  margin-top: var(--space-5);
  text-align: left;
}

@media (min-width: 48rem) {
  .info-section__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: start;
  }
}
</style>
