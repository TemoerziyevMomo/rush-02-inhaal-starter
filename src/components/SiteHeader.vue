<script setup>
import { ref } from 'vue'
import { BookOpen, Menu, X } from 'lucide-vue-next'
import ThemeToggle from './ThemeToggle.vue'

const isMenuOpen = ref(false)
const menuButton = ref(null)

const navLinks = [
  { label: 'Reviews', href: '#reviews' },
  { label: 'Maandboek', href: '#maandboek' },
  { label: 'Leesavond', href: '#leesavond' },
]

const toggleMenu = function () {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = function () {
  isMenuOpen.value = false
}

const handleEscape = function () {
  if (!isMenuOpen.value) {
    return
  }
  closeMenu()
  menuButton.value?.focus()
}
</script>

<template>
  <header class="site-header" @keydown.esc="handleEscape">
    <div class="site-header__inner">
      <a class="site-header__logo" href="#top">
        <span class="site-header__logo-icon">
          <BookOpen class="site-header__logo-svg" aria-hidden="true" />
        </span>
        <span class="site-header__logo-text">Boekenhoek</span>
      </a>

      <button
        ref="menuButton"
        type="button"
        class="site-header__menu-button"
        :aria-expanded="isMenuOpen ? 'true' : 'false'"
        aria-controls="site-navigation site-header-cta"
        :aria-label="isMenuOpen ? 'Menu sluiten' : 'Menu openen'"
        @click="toggleMenu"
      >
        <X v-if="isMenuOpen" class="site-header__menu-icon" aria-hidden="true" />
        <Menu v-else class="site-header__menu-icon" aria-hidden="true" />
      </button>

      <!-- Twee plekken voor de toggle zodat de tabvolgorde de visuele volgorde volgt:
           mobiel naast de menuknop (vóór het menu), desktop tussen links en "Word lid".
           De verborgen variant staat op display: none en is dus niet focusbaar. -->
      <div class="site-header__toggle site-header__toggle--mobile">
        <ThemeToggle />
      </div>

      <nav
        id="site-navigation"
        class="site-header__nav"
        :class="{ 'site-header__nav--open': isMenuOpen }"
        aria-label="Hoofdnavigatie"
      >
        <ul class="site-header__list">
          <li v-for="link in navLinks" :key="link.href" class="site-header__item">
            <a class="site-header__link" :href="link.href" @click="closeMenu">{{ link.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="site-header__toggle site-header__toggle--desktop">
        <ThemeToggle />
      </div>

      <a
        id="site-header-cta"
        class="site-header__cta"
        :class="{ 'site-header__cta--open': isMenuOpen }"
        href="#review-form"
        @click="closeMenu"
      >
        Word lid
      </a>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  background-color: var(--color-background);
}

.site-header__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  max-width: var(--container-max);
  min-height: var(--header-height);
  margin-inline: auto;
  padding: var(--space-3) var(--container-padding);
}

.site-header__logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  margin-right: auto;
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  text-decoration: none;
}

.site-header__logo-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--control-size);
  height: var(--control-size);
  border-radius: var(--radius-pill);
  background-color: var(--color-accent);
  color: var(--color-on-accent);
}

.site-header__logo-svg {
  width: var(--icon-size-md);
  height: var(--icon-size-md);
}

.site-header__menu-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--control-size);
  height: var(--control-size);
  padding: 0;
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-pill);
  background-color: var(--color-card);
  color: var(--color-text);
  cursor: pointer;
}

.site-header__menu-icon {
  width: var(--icon-size-md);
  height: var(--icon-size-md);
}

/* Mobiel: toggle naast de hamburger; de desktopplek is verborgen (niet focusbaar). */
.site-header__toggle {
  display: flex;
}

.site-header__toggle--desktop {
  display: none;
}

.site-header__nav {
  display: none;
  flex-basis: 100%;
  flex-direction: column;
  gap: var(--space-3);
  padding-top: var(--space-3);
}

.site-header__nav--open {
  display: flex;
}

.site-header__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-header__link {
  display: block;
  padding: var(--space-2) var(--space-1);
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font-size: var(--font-size-nav);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
}

.site-header__link:hover {
  color: var(--color-primary);
}

/* Mobiel: "Word lid" staat onderaan het openklapmenu. */
.site-header__cta {
  display: none;
  align-items: center;
  margin-bottom: var(--space-3);
  justify-content: center;
  padding: var(--space-3) var(--space-5);
  border-radius: var(--radius-pill);
  background-color: var(--color-primary);
  color: var(--color-on-primary);
  font-size: var(--font-size-button);
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
}

.site-header__cta--open {
  display: inline-flex;
}

.site-header__cta:hover {
  background-color: var(--color-primary-hover);
}

/* Desktop: logo, links (gecentreerd), toggle en "Word lid" met 12px ertussen. */
@media (min-width: 48rem) {
  .site-header__inner {
    flex-wrap: nowrap;
    gap: var(--space-3);
  }

  .site-header__logo {
    margin-right: 0;
  }

  .site-header__menu-button {
    display: none;
  }

  .site-header__nav {
    display: flex;
    flex: 1;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    flex-basis: auto;
    padding: 0 var(--space-5);
  }

  .site-header__list {
    flex-direction: row;
    gap: var(--space-6);
    margin-inline: auto;
  }

  .site-header__toggle--mobile {
    display: none;
  }

  .site-header__toggle--desktop {
    display: flex;
  }

  .site-header__cta {
    display: inline-flex;
    margin-bottom: 0;
  }
}
</style>
