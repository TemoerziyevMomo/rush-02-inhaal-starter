# Boekenhoek: Vue 3 + Vite

- Gebruik altijd <script setup> en de Composition API. JavaScript.
- Commands: npm ci, npm run dev, npm run lint, npm run build.
- Een component per bestand in src/components. Communicatie via props, emits, defineModel en slots.
- defineProps altijd met type en required of default.
- Functies als function expression: const handleSubmit = function () { ... }
- Composables in src/composables, naam begint met use (bv. useTheme voor dark mode).
- Geen document.querySelector, gebruik template refs.
- Icons: lucide-vue-next (niet @lucide/vue of lucide-vue).
- Styling: scoped styles per component met BEM-klassen. Enkel CSS-variabelen uit src/assets/variables.css. Kleuren uit design/desktop.png.
- Data: src/assets/reviews.json. Wijzig de originele array nooit, werk op een kopie.
- Cijfers (aantal reviews, genres, gemiddelde score) altijd berekenen met computed, nooit hardcoden.
- Taal van de site: Nederlands.
- Geen extra libraries zonder te vragen.
- Volg de specs in openspec/.
- Commit en push niet.