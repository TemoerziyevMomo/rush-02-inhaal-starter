<script setup>
import { computed, nextTick, reactive, ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

const props = defineProps({
  books: { type: Array, required: true },
})

const emit = defineEmits(['submit'])

const REVIEW_MAX = 200
const ratingOptions = [1, 2, 3, 4, 5]

const createEmptyForm = function () {
  return { name: '', book: '', rating: null, review: '' }
}

const createUntouched = function () {
  return { name: false, book: false, rating: false, review: false }
}

const form = reactive(createEmptyForm())
const touched = reactive(createUntouched())
const showSuccess = ref(false)

const nameInput = ref(null)
const bookSelect = ref(null)
const ratingInputs = ref([])
const reviewTextarea = ref(null)

const errors = computed(() => {
  const result = {}
  const name = form.name.trim()
  const review = form.review.trim()

  if (name.length === 0) {
    result.name = 'Vul je naam in.'
  } else if (name.length < 2 || name.length > 50) {
    result.name = 'Je naam moet tussen 2 en 50 tekens lang zijn.'
  }

  // Ook een waarde die niet in de lijst staat (bv. gemanipuleerd via DevTools) is ongeldig.
  if (!props.books.includes(form.book)) {
    result.book = 'Kies een boek.'
  }

  if (!ratingOptions.includes(form.rating)) {
    result.rating = 'Kies een beoordeling van 1 tot 5.'
  }

  if (review.length < 10) {
    result.review = 'Schrijf een review van minstens 10 tekens.'
  } else if (review.length > REVIEW_MAX) {
    result.review = `Je review mag maximaal ${REVIEW_MAX} tekens lang zijn.`
  }

  return result
})

const visibleErrors = computed(() => {
  const result = {}
  for (const field of Object.keys(touched)) {
    if (touched[field] && errors.value[field]) {
      result[field] = errors.value[field]
    }
  }
  return result
})

const reviewLength = computed(() => form.review.length)

const handleBlur = function (field) {
  touched[field] = true
}

const handleRatingFocusOut = function (event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    touched.rating = true
  }
}

const handleInput = function () {
  showSuccess.value = false
}

const focusFirstError = function () {
  if (errors.value.name) {
    nameInput.value?.focus()
  } else if (errors.value.book) {
    bookSelect.value?.focus()
  } else if (errors.value.rating) {
    const firstRadio = ratingInputs.value.find((input) => input.value === '1')
    firstRadio?.focus()
  } else if (errors.value.review) {
    reviewTextarea.value?.focus()
  }
}

const resetForm = function () {
  Object.assign(form, createEmptyForm())
  Object.assign(touched, createUntouched())
}

const handleSubmit = async function () {
  Object.assign(touched, { name: true, book: true, rating: true, review: true })

  if (Object.keys(errors.value).length > 0) {
    showSuccess.value = false
    await nextTick()
    focusFirstError()
    return
  }

  emit('submit', {
    author: form.name.trim(),
    book: form.book,
    rating: form.rating,
    review: form.review.trim(),
  })
  resetForm()
  showSuccess.value = true
}
</script>

<template>
  <div id="review-form" class="review-form">
    <h3 id="review-form-title" class="review-form__title">Schrijf een review</h3>
    <form
      class="review-form__form"
      aria-labelledby="review-form-title"
      novalidate
      @submit.prevent="handleSubmit"
      @input="handleInput"
    >
      <div class="review-form__field" :class="{ 'review-form__field--invalid': visibleErrors.name }">
        <label class="review-form__label" for="review-name">Je naam</label>
        <input
          id="review-name"
          ref="nameInput"
          v-model="form.name"
          class="review-form__control"
          type="text"
          name="name"
          autocomplete="name"
          placeholder="Bv. Lotte"
          :aria-invalid="visibleErrors.name ? 'true' : 'false'"
          :aria-describedby="visibleErrors.name ? 'name-error' : undefined"
          @blur="handleBlur('name')"
        />
        <p v-if="visibleErrors.name" id="name-error" class="review-form__error">
          {{ visibleErrors.name }}
        </p>
      </div>

      <div class="review-form__field" :class="{ 'review-form__field--invalid': visibleErrors.book }">
        <label class="review-form__label" for="review-book">Boek</label>
        <div class="review-form__select-wrap">
          <select
            id="review-book"
            ref="bookSelect"
            v-model="form.book"
            class="review-form__control review-form__control--select"
            name="book"
            :aria-invalid="visibleErrors.book ? 'true' : 'false'"
            :aria-describedby="visibleErrors.book ? 'book-error' : undefined"
            @blur="handleBlur('book')"
          >
            <option class="review-form__option" value="" disabled>Kies een boek</option>
            <option
              v-for="book in books"
              :key="book"
              class="review-form__option"
              :value="book"
            >
              {{ book }}
            </option>
          </select>
          <ChevronDown class="review-form__select-icon" aria-hidden="true" />
        </div>
        <p v-if="visibleErrors.book" id="book-error" class="review-form__error">
          {{ visibleErrors.book }}
        </p>
      </div>

      <fieldset
        class="review-form__field review-form__fieldset"
        :class="{ 'review-form__field--invalid': visibleErrors.rating }"
        :aria-describedby="visibleErrors.rating ? 'rating-error' : undefined"
        @focusout="handleRatingFocusOut"
      >
        <legend class="review-form__label">Beoordeling</legend>
        <div class="review-form__radios">
          <label
            v-for="option in ratingOptions"
            :key="option"
            class="review-form__radio"
            :for="`review-rating-${option}`"
          >
            <input
              :id="`review-rating-${option}`"
              ref="ratingInputs"
              v-model="form.rating"
              class="review-form__radio-input visually-hidden"
              type="radio"
              name="rating"
              :value="option"
              :aria-invalid="visibleErrors.rating ? 'true' : 'false'"
            />
            <span class="review-form__radio-dot" aria-hidden="true"></span>
            <span class="review-form__radio-label">{{ option }}</span>
          </label>
        </div>
        <p v-if="visibleErrors.rating" id="rating-error" class="review-form__error">
          {{ visibleErrors.rating }}
        </p>
      </fieldset>

      <div
        class="review-form__field"
        :class="{ 'review-form__field--invalid': visibleErrors.review }"
      >
        <label class="review-form__label" for="review-text">Je review</label>
        <textarea
          id="review-text"
          ref="reviewTextarea"
          v-model="form.review"
          class="review-form__control review-form__control--textarea"
          name="review"
          rows="4"
          :maxlength="REVIEW_MAX"
          placeholder="Wat vond je van het boek?"
          :aria-invalid="visibleErrors.review ? 'true' : 'false'"
          :aria-describedby="
            visibleErrors.review ? 'review-error review-counter' : 'review-counter'
          "
          @blur="handleBlur('review')"
        ></textarea>
        <div class="review-form__meta">
          <p v-if="visibleErrors.review" id="review-error" class="review-form__error">
            {{ visibleErrors.review }}
          </p>
          <p id="review-counter" class="review-form__counter">
            {{ reviewLength }} / {{ REVIEW_MAX }}
          </p>
        </div>
      </div>

      <button type="submit" class="review-form__submit">Plaats review</button>

      <div class="review-form__status" role="status">
        <p v-if="showSuccess" class="review-form__success">Bedankt! Je review is geplaatst.</p>
      </div>
    </form>
  </div>
</template>

<style scoped>
.review-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  min-width: 0;
  padding: var(--form-padding);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-form);
  background-color: var(--color-card);
  box-shadow: var(--shadow-card);
  scroll-margin-top: var(--space-4);
}

.review-form__title {
  font-size: var(--font-size-form-title);
  font-weight: var(--font-weight-bold);
}

.review-form__form {
  display: flex;
  flex-direction: column;
  gap: var(--form-field-gap);
}

.review-form__field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
}

.review-form__fieldset {
  margin: 0;
  padding: 0;
  border: 0;
}

.review-form__label {
  padding: 0;
  font-size: var(--font-size-label);
  font-weight: var(--font-weight-semibold);
}

.review-form__control {
  width: 100%;
  height: var(--input-height);
  padding: 0 var(--space-4);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-card);
  color: var(--color-text);
  font-size: var(--font-size-input);
}

.review-form__control::placeholder {
  color: var(--color-placeholder);
}

.review-form__control:focus-visible {
  border-color: var(--color-focus);
}

.review-form__control--select {
  padding-right: calc(var(--space-4) + var(--icon-size-sm) + var(--space-2));
  color-scheme: var(--color-scheme);
  appearance: none;
  cursor: pointer;
}

.review-form__option {
  background-color: var(--color-card);
  color: var(--color-text);
}

.review-form__option:checked {
  background-color: var(--color-light-teal);
}

.review-form__control--textarea {
  height: var(--textarea-height);
  min-height: var(--input-height);
  padding-block: var(--space-3);
  resize: vertical;
}

.review-form__select-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.review-form__select-icon {
  position: absolute;
  right: var(--space-4);
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  pointer-events: none;
}

/* Beoordeling: ronde bolletjes met het cijfer ernaast.
   De echte radio blijft (visueel verborgen) voor toetsenbord en screenreader. */
.review-form__radios {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--radio-option-gap);
}

.review-form__radio {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--radio-label-gap);
  cursor: pointer;
}

.review-form__radio-dot {
  flex-shrink: 0;
  width: var(--radio-size);
  height: var(--radio-size);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-pill);
  background-color: var(--color-card);
}

.review-form__radio-label {
  color: var(--color-text);
  font-size: var(--font-size-input);
}

.review-form__radio:hover .review-form__radio-dot {
  border-color: var(--color-primary);
}

.review-form__radio-input:checked + .review-form__radio-dot {
  border-color: var(--color-primary);
  background-color: var(--color-primary);
}

.review-form__radio-input:focus-visible + .review-form__radio-dot {
  outline: var(--focus-width) solid var(--color-focus);
  outline-offset: var(--focus-offset);
}

.review-form__field--invalid .review-form__control {
  border-color: var(--color-error);
  background-color: var(--color-error-bg);
}

.review-form__field--invalid .review-form__radio-dot {
  border-color: var(--color-error);
}

.review-form__error {
  color: var(--color-error);
  font-size: var(--font-size-error);
  font-weight: var(--font-weight-medium);
}

.review-form__meta {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
}

.review-form__counter {
  margin-left: auto;
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
  white-space: nowrap;
}

.review-form__submit {
  width: 100%;
  height: var(--button-height-lg);
  padding: 0 var(--space-5);
  border: 0;
  border-radius: var(--radius-pill);
  background-color: var(--color-primary);
  color: var(--color-on-primary);
  font-size: var(--font-size-button);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
}

.review-form__submit:hover {
  background-color: var(--color-primary-hover);
}

.review-form__success {
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
  background-color: var(--color-light-teal);
  color: var(--color-success);
  font-weight: var(--font-weight-medium);
}
</style>
