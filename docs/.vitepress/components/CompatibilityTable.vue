<template>
  <div class="compatibility-card">
    <div class="table-controls">
      <input
        type="text"
        class="search-box compat-search"
        placeholder="Buscar juego, navegador, benchmark o nota..."
        v-model="searchQuery"
      />
      <div class="filter-group">
        <button
          v-for="st in statusFilters"
          :key="st.id"
          type="button"
          class="filter-chip"
          :class="{ active: statusFilter === st.id }"
          @click="statusFilter = st.id"
        >
          {{ st.label }}
        </button>
      </div>
      <div class="filter-group">
        <button
          v-for="k in kernelFilters"
          :key="k.id"
          type="button"
          class="filter-chip"
          :class="{ active: kernelFilter === k.id }"
          @click="kernelFilter = k.id"
        >
          {{ k.label }}
        </button>
      </div>
    </div>

    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Programa / Juego</th>
            <th>Categoría</th>
            <th>Versión</th>
            <th>Estado</th>
            <th>Núcleo</th>
            <th>Rendimiento</th>
            <th>Notas Técnicas Verificadas</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filteredItems" :key="item.name">
            <td><strong>{{ item.name }}</strong></td>
            <td><span class="cat-pill">{{ item.category }}</span></td>
            <td><code>{{ item.version }}</code></td>
            <td><StatusBadge :status="item.status" /></td>
            <td><code>{{ item.kernel }}</code></td>
            <td>{{ item.fps }}</td>
            <td>{{ item.notes }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { compatibility } from '../data/compatibility.js'
import StatusBadge from './StatusBadge.vue'

const searchQuery = ref('')
const statusFilter = ref('todos')
const kernelFilter = ref('todos')

const statusFilters = [
  { id: 'todos', label: 'Todos los estados' },
  { id: 'stable', label: 'Stable' },
  { id: 'usable', label: 'Usable' },
  { id: 'beta', label: 'Beta' },
  { id: 'alpha', label: 'Alpha' },
  { id: 'experimental', label: 'Experimental' }
]

const kernelFilters = [
  { id: 'todos', label: 'Todos los núcleos' },
  { id: 'NT 6.x', label: 'NT 6.x' },
  { id: 'Dual', label: 'Dual' }
]

const filteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return compatibility.filter((item) => {
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q)
    const matchesStatus = statusFilter.value === 'todos' || item.status === statusFilter.value
    const matchesKernel = kernelFilter.value === 'todos' || item.kernel === kernelFilter.value
    return matchesSearch && matchesStatus && matchesKernel
  })
})
</script>

<style scoped>
.compatibility-card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  overflow: hidden;
  margin: 1.5rem 0;
}

.table-controls {
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #334155;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.compat-search {
  margin-bottom: 0 !important;
  max-width: 520px !important;
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.filter-chip {
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #cbd5e1;
  font-size: 0.78rem;
  cursor: pointer;
}

.filter-chip.active {
  background: rgba(56, 189, 248, 0.16);
  border-color: #38bdf8;
  color: #f8fafc;
  font-weight: 600;
}

.table-scroll {
  overflow-x: auto;
}

.table-scroll table {
  margin: 0 !important;
  border: none !important;
}

.cat-pill {
  font-size: 0.76rem;
  color: #94a3b8;
  background: #0f172a;
  border: 1px solid #334155;
  padding: 0.12rem 0.45rem;
  border-radius: 0.3rem;
  white-space: nowrap;
}
</style>
