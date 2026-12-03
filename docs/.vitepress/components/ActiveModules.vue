<template>
  <div class="active-modules">
    <div class="am-controls">
      <div class="am-filter-row">
        <button
          v-for="f in statusFilters"
          :key="f.id"
          type="button"
          class="am-btn"
          :class="{ active: selectedStatus === f.id }"
          @click="selectedStatus = f.id"
        >
          {{ f.label }}
        </button>
      </div>
      <input
        v-model="query"
        type="text"
        class="search-box am-search"
        placeholder="Filtrar subsistema o ruta de módulo (ej. dxgkrnl, dwm, portcls, chrome)..."
      />
    </div>

    <div class="am-list">
      <div v-for="sub in filtered" :key="sub.id" class="am-card">
        <div class="am-head">
          <div>
            <h3 class="am-title">
              <a :href="withBase(sub.link)">{{ sub.name }}</a>
            </h3>
            <div class="am-submeta">
              <span class="am-kernel">{{ sub.kernel }}</span>
              <span v-for="mod in sub.modules" :key="mod" class="am-mod">{{ mod }}</span>
            </div>
          </div>
          <div class="am-right">
            <StatusBadge :status="sub.status" />
            <span class="am-pct" :style="{ color: getStatusMeta(sub.status).color }">{{ sub.progress }}%</span>
          </div>
        </div>

        <div class="progress-container am-bar">
          <div
            class="progress-bar"
            :style="{ width: sub.progress + '%', background: getStatusMeta(sub.status).color }"
          ></div>
        </div>

        <p class="am-desc">{{ sub.description }}</p>

        <div class="am-columns">
          <div class="am-col">
            <h4>Qué funciona hoy</h4>
            <ul>
              <li v-for="(item, idx) in sub.workingNow" :key="idx">{{ item }}</li>
            </ul>
          </div>
          <div class="am-col">
            <h4>Cambios recientes</h4>
            <ul>
              <li v-for="(item, idx) in sub.recentChanges" :key="idx">{{ item }}</li>
            </ul>
            <div class="am-next">
              <strong>Trabajo activo / Siguiente paso:</strong> {{ sub.activeWork }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { subsystems, getStatusMeta } from '../data/subsystems.js'
import StatusBadge from './StatusBadge.vue'

const statusFilters = [
  { id: 'all', label: 'Todos (13)' },
  { id: 'stable', label: 'Stable' },
  { id: 'usable', label: 'Usable' },
  { id: 'beta', label: 'Beta' },
  { id: 'alpha', label: 'Alpha' },
  { id: 'experimental', label: 'Experimental' }
]

const selectedStatus = ref('all')
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return subsystems.filter((s) => {
    if (selectedStatus.value !== 'all' && s.status !== selectedStatus.value) return false
    if (q) {
      const hay = [s.name, s.description, s.activeWork, ...s.modules, ...s.workingNow, ...s.recentChanges]
        .join(' ')
        .toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})
</script>

<style scoped>
.active-modules {
  margin: 1.5rem 0;
}

.am-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
  justify-content: space-between;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  padding: 1rem;
  margin-bottom: 1.25rem;
}

.am-filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.am-btn {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #cbd5e1;
  font-size: 0.8rem;
  cursor: pointer;
}

.am-btn.active {
  background: rgba(56, 189, 248, 0.16);
  border-color: #38bdf8;
  color: #f8fafc;
  font-weight: 600;
}

.am-search {
  min-width: 240px;
  flex: 1;
  max-width: 420px !important;
  margin-bottom: 0 !important;
}

.am-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.am-card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  padding: 1.25rem;
}

.am-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
}

.am-title {
  margin: 0 0 0.4rem 0 !important;
  font-size: 1.1rem;
  border: none !important;
  padding: 0 !important;
}

.am-title a {
  color: #f8fafc;
  text-decoration: none;
}

.am-title a:hover {
  color: #38bdf8;
}

.am-submeta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  align-items: center;
}

.am-kernel {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
  padding: 0.12rem 0.45rem;
  border-radius: 0.3rem;
}

.am-mod {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
  background: #0f172a;
  border: 1px solid #334155;
  padding: 0.1rem 0.45rem;
  border-radius: 0.3rem;
}

.am-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.am-pct {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.25rem;
  font-weight: 700;
}

.am-bar {
  height: 10px !important;
  margin: 0.8rem 0 !important;
}

.am-desc {
  margin: 0 0 0.9rem 0;
  color: #cbd5e1;
  font-size: 0.9rem;
}

.am-columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  border-top: 1px solid #334155;
  padding-top: 0.9rem;
}

.am-col h4 {
  margin: 0 0 0.5rem 0;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #38bdf8;
}

.am-col ul {
  margin: 0;
  padding-left: 1.15rem;
  font-size: 0.85rem;
  color: #e2e8f0;
  line-height: 1.48;
}

.am-col li {
  margin-bottom: 0.35rem;
}

.am-next {
  margin-top: 0.75rem;
  padding: 0.65rem 0.8rem;
  background: rgba(2, 6, 23, 0.6);
  border-left: 3px solid #f59e0b;
  border-radius: 0 0.4rem 0.4rem 0;
  font-size: 0.83rem;
  color: #cbd5e1;
}
</style>
