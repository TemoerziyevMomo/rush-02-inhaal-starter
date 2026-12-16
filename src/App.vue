<script setup>
import { computed, ref } from 'vue'
import reviewsData from './assets/reviews.json'
import { todayIso } from './utils/format.js'
import AnnouncementBanner from './components/AnnouncementBanner.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import InfoSection from './components/InfoSection.vue'
import ReviewForm from './components/ReviewForm.vue'
import ReviewList from './components/ReviewList.vue'
import SiteFooter from './components/SiteFooter.vue'

// Kopie van de data: de geïmporteerde array wordt nooit gewijzigd.
const reviews = ref(reviewsData.map((review) => ({ ...review })))

const activeGenre = ref('all')
const sortOrder = ref('newest')

const totalReviews = computed(() => reviews.value.length)

const genres = computed(() => [...new Set(reviews.value.map((review) => review.genre))])

const averageRating = computed(() => {
  if (reviews.value.length === 0) {
    return 0
  }
  const sum = reviews.value.reduce((total, review) => total + review.rating, 0)
  return sum / reviews.value.length
})

const genreByBook = computed(() => {
  const map = {}
  for (const review of reviewsData) {
    if (!(review.book in map)) {
      map[review.book] = review.genre
    }
  }
  return map
})

const books = computed(() =>
  Object.keys(genreByBook.value).toSorted((a, b) => a.localeCompare(b, 'nl')),
)

const addReview = function (payload) {
  const maxId = reviews.value.reduce((max, review) => Math.max(max, review.id), 0)
  reviews.value.unshift({
    id: maxId + 1,
    ...payload,
    genre: genreByBook.value[payload.book],
    date: todayIso(),
  })
  activeGenre.value = 'all'
  sortOrder.value = 'newest'
}
</script>

<template>
  <div id="top" class="app">
    <AnnouncementBanner />
    <SiteHeader />
    <main class="app__main">
      <HeroSection
        :review-count="totalReviews"
        :genre-count="genres.length"
        :average-rating="averageRating"
      />
      <InfoSection />
      <section id="reviews" class="app__reviews" aria-labelledby="reviews-title">
        <div class="app__reviews-inner">
          <div class="app__reviews-intro">
            <p class="app__eyebrow">Reviews</p>
            <h2 id="reviews-title" class="app__title">Laat een review achter voor de volgende lezer</h2>
            <p class="app__lead">{{ totalReviews }} reviews van leden uit onze leesclub.</p>
          </div>
          <div class="app__reviews-layout">
            <ReviewForm :books="books" @submit="addReview" />
            <ReviewList
              v-model:genre="activeGenre"
              v-model:sort="sortOrder"
              :reviews="reviews"
              :genres="genres"
            />
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app__main {
  flex: 1;
}

.app__reviews {
  background-color: var(--color-section);
  scroll-margin-top: 0;
}

.app__reviews-inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  max-width: var(--container-max);
  margin-inline: auto;
  padding: var(--space-8) var(--container-padding);
}

.app__reviews-intro {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.app__eyebrow {
  color: var(--color-eyebrow);
  font-size: var(--font-size-eyebrow);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--letter-spacing-eyebrow);
  text-transform: uppercase;
}

.app__title {
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-h2);
}

.app__lead {
  color: var(--color-text-muted);
  font-size: var(--font-size-lead);
}

.app__reviews-layout {
  display: grid;
  gap: var(--space-6);
}

@media (min-width: 64rem) {
  .app__reviews-layout {
    grid-template-columns: var(--form-width) minmax(0, 1fr);
    align-items: start;
  }
}
</style>
