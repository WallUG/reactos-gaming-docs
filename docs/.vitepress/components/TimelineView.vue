<template>
  <div class="timeline-wrapper" :class="{ 'is-compact': compact }">
    <div v-if="!compact" class="timeline-stats">
      <div class="tl-stat">
        <div class="tl-stat-value">{{ repoSnapshot.totalCommits.toLocaleString('es-ES') }}</div>
        <div class="tl-stat-label">Commits en {{ repoSnapshot.branch }}</div>
      </div>
      <div class="tl-stat">
        <div class="tl-stat-value">{{ repoSnapshot.filesChanged.toLocaleString('es-ES') }}</div>
        <div class="tl-stat-label">Archivos modificados</div>
      </div>
      <div class="tl-stat">
        <div class="tl-stat-value">+{{ repoSnapshot.insertions.toLocaleString('es-ES') }}</div>
        <div class="tl-stat-label">Líneas añadidas</div>
      </div>
      <div class="tl-stat">
        <div class="tl-stat-value">{{ timelineEvents.length }}</div>
        <div class="tl-stat-label">Hitos documentados ({{ repoSnapshot.startDate }} – {{ repoSnapshot.headDate }})</div>
      </div>
    </div>

    <div v-if="!compact" class="timeline-controls">
      <div class="tl-search-row">
        <input
          v-model="searchQuery"
          type="text"
          class="search-box tl-search"
          placeholder="Buscar hito, módulo, commit (ej. GT 710, DWM, Chrome, Steam, b18ec816335)..."
        />
        <label class="tl-toggle">
          <input type="checkbox" v-model="onlyMajor" />
          <span>Solo hitos mayores</span>
        </label>
        <button type="button" class="tl-order-btn" @click="ascending = !ascending">
          {{ ascending ? '↑ Cronológico (antiguo → reciente)' : '↓ Más reciente primero' }}
        </button>
      </div>

      <div class="tl-categories">
        <button
          v-for="cat in timelineCategories"
          :key="cat.id"
          type="button"
          class="tl-cat-btn"
          :class="{ active: activeCategory === cat.id }"
          @click="activeCategory = cat.id"
        >
          <span class="tl-cat-dot" :style="{ backgroundColor: cat.color }"></span>
          {{ cat.label }}
        </button>
      </div>

      <div class="tl-result-count">
        Mostrando <strong>{{ visibleEvents.length }}</strong> de {{ timelineEvents.length }} hitos
        <span v-if="activeCategory !== 'all' || onlyMajor || searchQuery">
          · <button type="button" class="tl-reset-link" @click="resetFilters">Limpiar filtros</button>
        </span>
      </div>
    </div>

    <div class="timeline-track">
      <article
        v-for="event in visibleEvents"
        :key="event.id"
        class="timeline-item"
        :class="{ 'is-major': event.impact === 'hito-mayor' }"
      >
        <div class="tl-node" :style="{ borderColor: getCategoryColor(event.category) }">
          <span class="tl-node-inner" :style="{ backgroundColor: getCategoryColor(event.category) }"></span>
        </div>

        <div class="tl-card">
          <div class="tl-card-top">
            <div class="tl-date-group">
              <span class="tl-date">{{ event.displayDate }}</span>
              <span class="tl-phase">{{ event.phase }}</span>
            </div>
            <div class="tl-badges">
              <span v-if="event.impact === 'hito-mayor'" class="badge badge-milestone">★ Hito Mayor</span>
              <span class="badge tl-cat-badge" :style="{ borderColor: getCategoryColor(event.category), color: getCategoryColor(event.category) }">
                {{ getCategoryLabel(event.category) }}
              </span>
              <StatusBadge :status="event.status" />
            </div>
          </div>

          <h3 class="tl-title">{{ event.title }}</h3>
          <p class="tl-summary">{{ event.summary }}</p>

          <ul v-if="event.highlights && event.highlights.length" class="tl-highlights">
            <li v-for="(item, idx) in (compact ? event.highlights.slice(0, 2) : event.highlights)" :key="idx">
              {{ item }}
            </li>
          </ul>

          <div v-if="!compact && event.evidence" class="tl-evidence">
            <strong>Evidencia verificada:</strong> {{ event.evidence }}
          </div>

          <div class="tl-meta-footer">
            <div class="tl-chips" v-if="event.commits && event.commits.length">
              <span class="tl-chip-label">Commits:</span>
              <code v-for="c in (compact ? event.commits.slice(0, 3) : event.commits)" :key="c" class="tl-commit">{{ c }}</code>
            </div>
            <div class="tl-chips" v-if="!compact && event.modules && event.modules.length">
              <span class="tl-chip-label">Módulos:</span>
              <span v-for="m in event.modules" :key="m" class="tl-module">{{ m }}</span>
            </div>
          </div>
        </div>
      </article>

      <div v-if="visibleEvents.length === 0" class="tl-empty">
        No se encontraron hitos que coincidan con los filtros actuales.
      </div>
    </div>

    <div v-if="compact" class="tl-compact-footer">
      <a :href="withBase('/dashboard/linea-tiempo')" class="tl-more-link">
        Ver línea de tiempo completa ({{ timelineEvents.length }} hitos desde sep 2026 hasta HEAD {{ repoSnapshot.headCommit }}) →
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { timelineEvents, timelineCategories } from '../data/timeline.js'
import { repoSnapshot } from '../data/subsystems.js'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  compact: { type: Boolean, default: false },
  limit: { type: Number, default: 0 }
})

const activeCategory = ref('all')
const onlyMajor = ref(false)
const ascending = ref(false)
const searchQuery = ref('')

const categoryMap = Object.fromEntries(timelineCategories.map((c) => [c.id, c]))

const getCategoryColor = (id) => (categoryMap[id] ? categoryMap[id].color : '#38bdf8')
const getCategoryLabel = (id) => (categoryMap[id] ? categoryMap[id].label : id)

const resetFilters = () => {
  activeCategory.value = 'all'
  onlyMajor.value = false
  searchQuery.value = ''
}

const visibleEvents = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  let list = timelineEvents.filter((ev) => {
    if (!props.compact && activeCategory.value !== 'all' && ev.category !== activeCategory.value) {
      return false
    }
    if (!props.compact && onlyMajor.value && ev.impact !== 'hito-mayor') {
      return false
    }
    if (!props.compact && q) {
      const haystack = [
        ev.title,
        ev.phase,
        ev.summary,
        ev.evidence || '',
        ...(ev.highlights || []),
        ...(ev.commits || []),
        ...(ev.modules || [])
      ].join(' ').toLowerCase()
      if (!haystack.includes(q)) return false
    }
    return true
  })

  if (!props.compact && ascending.value) {
    list = [...list].reverse()
  }
  if (props.limit > 0) {
    list = list.slice(0, props.limit)
  }
  return list
})
</script>

<style scoped>
.timeline-wrapper {
  margin: 1.5rem 0;
}

.timeline-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.tl-stat {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.65rem;
  padding: 1rem 1.15rem;
}

.tl-stat-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.6rem;
  font-weight: 700;
  color: #38bdf8;
  line-height: 1.2;
}

.tl-stat-label {
  font-size: 0.8rem;
  color: #94a3b8;
  margin-top: 0.3rem;
}

.timeline-controls {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  padding: 1.15rem;
  margin-bottom: 1.75rem;
}

.tl-search-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
  margin-bottom: 0.9rem;
}

.tl-search {
  flex: 1;
  min-width: 240px;
  margin-bottom: 0 !important;
  max-width: none !important;
}

.tl-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  color: #e2e8f0;
  background: #0f172a;
  border: 1px solid #334155;
  padding: 0.55rem 0.85rem;
  border-radius: 0.5rem;
  cursor: pointer;
}

.tl-order-btn {
  background: #0f172a;
  border: 1px solid #334155;
  color: #cbd5e1;
  padding: 0.55rem 0.9rem;
  border-radius: 0.5rem;
  font-size: 0.82rem;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}

.tl-order-btn:hover {
  border-color: #38bdf8;
  color: #38bdf8;
}

.tl-categories {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.tl-cat-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #cbd5e1;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s;
}

.tl-cat-btn:hover {
  border-color: #38bdf8;
}

.tl-cat-btn.active {
  background: rgba(56, 189, 248, 0.16);
  border-color: #38bdf8;
  color: #f8fafc;
  font-weight: 600;
}

.tl-cat-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.tl-result-count {
  font-size: 0.8rem;
  color: #94a3b8;
}

.tl-reset-link {
  background: none;
  border: none;
  color: #38bdf8;
  cursor: pointer;
  padding: 0;
  font-size: 0.8rem;
  text-decoration: underline;
}

.timeline-track {
  position: relative;
  padding-left: 2rem;
}

.timeline-track::before {
  content: '';
  position: absolute;
  left: 0.65rem;
  top: 0.5rem;
  bottom: 0.5rem;
  width: 2px;
  background: linear-gradient(180deg, #38bdf8 0%, #a855f7 50%, #22c55e 100%);
  opacity: 0.65;
}

.timeline-item {
  position: relative;
  margin-bottom: 1.5rem;
}

.tl-node {
  position: absolute;
  left: -1.9rem;
  top: 1.15rem;
  width: 1.15rem;
  height: 1.15rem;
  border-radius: 50%;
  background: #0f172a;
  border: 2px solid #38bdf8;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.timeline-item.is-major .tl-node {
  box-shadow: 0 0 12px rgba(56, 189, 248, 0.45);
}

.tl-node-inner {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
}

.tl-card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  padding: 1.2rem 1.35rem;
  transition: border-color 0.2s, transform 0.2s;
}

.timeline-item.is-major .tl-card {
  border-color: #475569;
  background: linear-gradient(180deg, rgba(30, 41, 59, 0.98) 0%, rgba(15, 23, 42, 0.95) 100%);
}

.tl-card:hover {
  border-color: #38bdf8;
}

.tl-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.6rem;
}

.tl-date-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
}

.tl-date {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.82rem;
  font-weight: 700;
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
  padding: 0.18rem 0.55rem;
  border-radius: 0.35rem;
}

.tl-phase {
  font-size: 0.8rem;
  color: #94a3b8;
  font-weight: 500;
}

.tl-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  align-items: center;
}

.tl-cat-badge {
  background: transparent;
  border: 1px solid currentColor;
}

.tl-title {
  margin: 0.25rem 0 0.55rem 0 !important;
  font-size: 1.08rem;
  color: #f8fafc !important;
  border: none !important;
  padding: 0 !important;
  line-height: 1.35;
}

.tl-summary {
  margin: 0 0 0.75rem 0;
  font-size: 0.9rem;
  color: #cbd5e1;
  line-height: 1.55;
}

.tl-highlights {
  margin: 0 0 0.85rem 0;
  padding-left: 1.2rem;
  color: #e2e8f0;
  font-size: 0.86rem;
  line-height: 1.5;
}

.tl-highlights li {
  margin-bottom: 0.3rem;
}

.tl-evidence {
  font-size: 0.82rem;
  color: #94a3b8;
  background: rgba(2, 6, 23, 0.55);
  border-left: 3px solid #22c55e;
  padding: 0.55rem 0.8rem;
  border-radius: 0 0.4rem 0.4rem 0;
  margin-bottom: 0.8rem;
}

.tl-meta-footer {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding-top: 0.65rem;
  border-top: 1px solid #334155;
}

.tl-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
}

.tl-chip-label {
  font-size: 0.75rem;
  color: #94a3b8;
  font-weight: 600;
  margin-right: 0.2rem;
}

.tl-commit {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  background: #020617;
  color: #38bdf8;
  border: 1px solid #334155;
  padding: 0.1rem 0.45rem;
  border-radius: 0.3rem;
}

.tl-module {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  background: rgba(148, 163, 184, 0.1);
  color: #cbd5e1;
  padding: 0.12rem 0.45rem;
  border-radius: 0.3rem;
}

.tl-empty {
  text-align: center;
  padding: 2rem;
  color: #94a3b8;
  background: #1e293b;
  border: 1px dashed #334155;
  border-radius: 0.75rem;
}

.tl-compact-footer {
  margin-top: 1rem;
  text-align: right;
}

.tl-more-link {
  display: inline-block;
  font-weight: 600;
  font-size: 0.92rem;
  color: #38bdf8;
  padding: 0.55rem 1rem;
  border: 1px solid #334155;
  border-radius: 0.5rem;
  background: #1e293b;
  text-decoration: none;
  transition: border-color 0.2s, background 0.2s;
}

.tl-more-link:hover {
  border-color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
}
</style>
