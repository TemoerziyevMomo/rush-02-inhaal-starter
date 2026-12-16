<script setup>
// Inline versie van src/assets/boeken.svg: lucht, zon/maan en plank volgen het thema via CSS-variabelen.
</script>

<template>
  <svg
    class="books-illustration"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 520 440"
    width="520"
    height="440"
    role="img"
    aria-label="Illustratie van boeken op een plank"
  >
    <rect class="books-illustration__sky" width="520" height="440" rx="28" />
    <circle class="books-illustration__sun" cx="400" cy="108" r="60" />
    <rect class="books-illustration__shelf" y="416" width="520" height="24" />

    <rect class="books-illustration__book books-illustration__book--teal" x="60" y="116" width="60" height="300" rx="6" />
    <rect class="books-illustration__stripe" x="60" y="144" width="60" height="10" />
    <rect class="books-illustration__book books-illustration__book--navy" x="122" y="166" width="74" height="250" rx="6" />
    <rect class="books-illustration__stripe" x="122" y="194" width="74" height="10" />
    <rect class="books-illustration__book books-illustration__book--amber" x="184" y="216" width="88" height="200" rx="6" />
    <rect class="books-illustration__stripe" x="184" y="244" width="88" height="10" />
    <rect class="books-illustration__book books-illustration__book--red" x="246" y="136" width="60" height="280" rx="6" />
    <rect class="books-illustration__stripe" x="246" y="164" width="60" height="10" />
    <rect class="books-illustration__book books-illustration__book--teal" x="308" y="186" width="74" height="230" rx="6" />
    <rect class="books-illustration__stripe" x="308" y="214" width="74" height="10" />
    <rect class="books-illustration__book books-illustration__book--navy" x="370" y="246" width="88" height="170" rx="6" />
    <rect class="books-illustration__stripe" x="370" y="274" width="88" height="10" />
  </svg>
</template>

<style scoped>
.books-illustration {
  display: block;
  width: 100%;
  height: auto;
  overflow: hidden;
  border-radius: var(--radius-illustration);
}

.books-illustration__sky {
  fill: var(--color-illustration-sky);
}

.books-illustration__sun {
  fill: var(--color-illustration-sun);
}

.books-illustration__shelf {
  fill: var(--color-illustration-shelf);
}

.books-illustration__book--teal {
  fill: var(--color-illustration-book-teal);
}

.books-illustration__book--navy {
  fill: var(--color-illustration-book-navy);
}

.books-illustration__book--amber {
  fill: var(--color-illustration-book-amber);
}

.books-illustration__book--red {
  fill: var(--color-illustration-book-red);
}

.books-illustration__stripe {
  fill: var(--color-illustration-book-stripe);
  opacity: 0.35;
}
</style>
