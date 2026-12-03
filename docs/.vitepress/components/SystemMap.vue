<template>
  <div class="system-map">
    <div class="metrics-panel">
      <h2>Métricas Globales</h2>

      <div class="donut-wrapper">
        <svg viewBox="0 0 180 180" class="donut-svg" aria-label="Distribución de estados de módulos">
          <circle cx="90" cy="90" r="64" fill="none" stroke="#0f172a" stroke-width="22" />
          <circle
            v-for="seg in donutSegments"
            :key="seg.status"
            cx="90"
            cy="90"
            r="64"
            fill="none"
            :stroke="seg.color"
            stroke-width="22"
            :stroke-dasharray="`${seg.length} ${circumference - seg.length}`"
            :stroke-dashoffset="-seg.offset"
            transform="rotate(-90 90 90)"
          />
          <text x="90" y="84" text-anchor="middle" class="donut-pct">{{ globalStats.globalProgress }}%</text>
          <text x="90" y="104" text-anchor="middle" class="donut-lbl">global</text>
        </svg>

        <div class="donut-legend">
          <div v-for="seg in donutSegments" :key="seg.status" class="legend-item">
            <span class="legend-dot" :style="{ backgroundColor: seg.color }"></span>
            <span>{{ seg.label }}</span>
            <strong>{{ seg.count }}</strong>
          </div>
        </div>
      </div>

      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-value">{{ globalStats.totalModules }}</div>
          <div class="metric-label">Módulos mapeados</div>
        </div>
        <div class="metric-card">
          <div class="metric-value">{{ globalStats.globalProgress }}%</div>
          <div class="metric-label">Avance promedio</div>
        </div>
        <div class="metric-card">
          <div class="metric-value sm">{{ globalStats.dualKernel }}</div>
          <div class="metric-label">Dual Kernel</div>
        </div>
        <div class="metric-card">
          <div class="metric-value sm">{{ globalStats.smp }}</div>
          <div class="metric-label">Multinúcleo</div>
        </div>
      </div>

      <div class="filters">
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          class="filter-btn"
          :class="{ active: activeFilter === filter.id }"
          @click="activeFilter = filter.id"
        >
          {{ filter.label }}
        </button>
        <input
          type="text"
          class="search-box map-search"
          placeholder="Buscar módulo..."
          v-model="searchQuery"
        />
      </div>
    </div>

    <div class="map-container">
      <div v-for="layer in systemMapLayers" :key="layer.id" class="layer-card">
        <div class="layer-header">{{ layer.name }}</div>
        <div class="layer-modules">
          <a
            v-for="module in filteredModules(layer)"
            :key="module.id"
            :href="withBase(module.link)"
            class="module-card"
            :style="{ borderLeftColor: getStatusInfo(module.status).color }"
          >
            <div class="module-header">
              <span class="module-name">{{ module.name }}</span>
              <StatusBadge :status="module.status" />
            </div>
            <div class="module-progress">
              <div class="progress-bar-bg">
                <div
                  class="progress-fill"
                  :style="{ width: module.progress + '%', background: getStatusInfo(module.status).color }"
                ></div>
              </div>
              <span class="module-pct">{{ module.progress }}%</span>
            </div>
            <div class="module-kernel">{{ module.kernel }}</div>
            <div class="module-summary">{{ module.summary }}</div>
          </a>
          <div v-if="filteredModules(layer).length === 0" class="layer-empty">
            Sin módulos en esta capa para el filtro actual.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { systemMapLayers, globalStats, getStatusInfo } from '../data/systemMap.js'
import StatusBadge from './StatusBadge.vue'

const filters = [
  { id: 'todos', label: 'Todos' },
  { id: 'stable', label: 'Stable' },
  { id: 'usable', label: 'Usable' },
  { id: 'beta', label: 'Beta' },
  { id: 'alpha', label: 'Alpha' },
  { id: 'experimental', label: 'Experimental' },
  { id: 'NT 6.x', label: 'Solo NT 6.x' }
]

const activeFilter = ref('todos')
const searchQuery = ref('')

const circumference = 2 * Math.PI * 64

const donutSegments = computed(() => {
  const raw = [
    { status: 'stable', label: 'Stable', count: globalStats.stable, color: '#22c55e' },
    { status: 'usable', label: 'Usable', count: globalStats.usable, color: '#10b981' },
    { status: 'beta', label: 'Beta', count: globalStats.beta, color: '#38bdf8' },
    { status: 'alpha', label: 'Alpha', count: globalStats.alpha, color: '#f59e0b' },
    { status: 'experimental', label: 'Experimental', count: globalStats.experimental, color: '#a855f7' }
  ].filter((s) => s.count > 0)

  let offset = 0
  return raw.map((s) => {
    const length = (s.count / globalStats.totalModules) * circumference
    const seg = { ...s, length, offset }
    offset += length
    return seg
  })
})

const filteredModules = (layer) => {
  const q = searchQuery.value.trim().toLowerCase()
  return layer.modules.filter((m) => {
    const matchesFilter =
      activeFilter.value === 'todos' ||
      activeFilter.value === m.status ||
      activeFilter.value === m.kernel
    const matchesSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.summary.toLowerCase().includes(q)
    return matchesFilter && matchesSearch
  })
}
</script>

<style scoped>
.system-map {
  display: grid;
  grid-template-columns: minmax(260px, 310px) 1fr;
  gap: 1.5rem;
  margin: 1.5rem 0;
  align-items: start;
}

@media (max-width: 960px) {
  .system-map {
    grid-template-columns: 1fr;
  }
}

.metrics-panel {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  padding: 1.25rem;
  position: sticky;
  top: 5rem;
}

.metrics-panel h2 {
  margin-top: 0 !important;
  font-size: 1.05rem;
  color: #38bdf8 !important;
}

.donut-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 1rem 0 1.25rem 0;
}

.donut-svg {
  width: 168px;
  height: 168px;
}

.donut-pct {
  fill: #f8fafc;
  font-family: 'JetBrains Mono', monospace;
  font-size: 24px;
  font-weight: 700;
}

.donut-lbl {
  fill: #94a3b8;
  font-size: 12px;
}

.donut-legend {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem;
  margin-top: 0.75rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.78rem;
  color: #cbd5e1;
}

.legend-item strong {
  margin-left: auto;
  font-family: 'JetBrains Mono', monospace;
  color: #f8fafc;
}

.legend-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.metrics-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;
  margin-bottom: 1rem;
}

.metric-card {
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 0.5rem;
  padding: 0.7rem;
  text-align: center;
}

.metric-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.25rem;
  font-weight: 700;
  color: #38bdf8;
}

.metric-value.sm {
  font-size: 0.85rem;
}

.metric-label {
  font-size: 0.72rem;
  color: #94a3b8;
  margin-top: 0.2rem;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.filter-btn {
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #cbd5e1;
  font-size: 0.75rem;
  cursor: pointer;
}

.filter-btn.active {
  background: rgba(56, 189, 248, 0.16);
  border-color: #38bdf8;
  color: #f8fafc;
  font-weight: 600;
}

.map-search {
  width: 100%;
  margin-top: 0.5rem;
  margin-bottom: 0 !important;
  max-width: none !important;
}

.map-container {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.layer-card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  overflow: hidden;
}

.layer-header {
  background: #0f172a;
  border-bottom: 1px solid #334155;
  padding: 0.75rem 1rem;
  color: #38bdf8;
  font-weight: 600;
  font-size: 0.94rem;
}

.layer-modules {
  padding: 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
  gap: 0.8rem;
}

.module-card {
  display: block;
  text-decoration: none !important;
  background: #0f172a;
  border: 1px solid #334155;
  border-left: 3px solid #38bdf8;
  border-radius: 0.45rem;
  padding: 0.85rem;
  transition: border-color 0.2s, transform 0.2s;
}

.module-card:hover {
  border-color: #38bdf8;
  transform: translateY(-2px);
}

.module-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.4rem;
  margin-bottom: 0.55rem;
}

.module-name {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 600;
  color: #f8fafc;
  font-size: 0.84rem;
  line-height: 1.3;
}

.module-progress {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.45rem;
}

.progress-bar-bg {
  flex: 1;
  height: 8px;
  background: #334155;
  border-radius: 999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
}

.module-pct {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  color: #cbd5e1;
}

.module-kernel {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #64748b;
  margin-bottom: 0.35rem;
}

.module-summary {
  font-size: 0.8rem;
  color: #94a3b8;
  line-height: 1.45;
}

.layer-empty {
  color: #64748b;
  font-size: 0.82rem;
  padding: 0.5rem;
}
</style>
