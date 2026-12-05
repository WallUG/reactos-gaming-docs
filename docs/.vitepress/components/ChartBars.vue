<template>
  <div class="charts-wrapper">
    <div class="chart-card">
      <div class="chart-header">
        <h3>{{ title }}</h3>
        <span class="chart-sub">{{ subsystems.length }} subsistemas · promedio {{ globalProgress }}%</span>
      </div>
      <div class="hbar-list">
        <div v-for="s in sortedSubsystems" :key="s.id" class="hbar-row">
          <div class="hbar-label">
            <span class="hbar-name">{{ s.shortName }}</span>
            <StatusBadge :status="s.status" />
          </div>
          <div class="hbar-track">
            <div
              class="hbar-fill"
              :style="{ width: s.progress + '%', backgroundColor: getStatusMeta(s.status).color }"
            ></div>
          </div>
          <div class="hbar-pct">{{ s.progress }}%</div>
        </div>
      </div>
    </div>

    <div v-if="showActivity" class="chart-card">
      <div class="chart-header">
        <h3>Ritmo de Commits en {{ repoSnapshot.branch }}</h3>
        <span class="chart-sub">{{ repoSnapshot.totalCommits.toLocaleString('es-ES') }} commits en {{ repoSnapshot.activeDays }} días</span>
      </div>
      <div class="activity-bars">
        <div v-for="m in repoSnapshot.commitsByMonth" :key="m.month" class="act-col">
          <div class="act-val">{{ m.count }}</div>
          <div class="act-track">
            <div class="act-fill" :style="{ height: Math.max(12, Math.round((m.count / maxMonth) * 100)) + '%' }"></div>
          </div>
          <div class="act-label">{{ m.month }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { subsystems, repoSnapshot, getSubsystemProgress, getStatusMeta } from '../data/subsystems.js'
import StatusBadge from './StatusBadge.vue'

defineProps({
  title: { type: String, default: 'Progreso Estimado por Subsistema' },
  showActivity: { type: Boolean, default: true }
})

const globalProgress = getSubsystemProgress()
const sortedSubsystems = computed(() => [...subsystems].sort((a, b) => b.progress - a.progress))
const maxMonth = Math.max(...repoSnapshot.commitsByMonth.map((m) => m.count))
</script>

<style scoped>
.charts-wrapper {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.25rem;
  margin: 1.5rem 0;
}

.chart-card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  padding: 1.25rem 1.35rem;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.chart-header h3 {
  margin: 0 !important;
  color: #38bdf8;
  font-size: 1.02rem;
}

.chart-sub {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  color: #94a3b8;
}

.hbar-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.hbar-row {
  display: grid;
  grid-template-columns: minmax(150px, 1.35fr) 1.6fr 44px;
  gap: 0.65rem;
  align-items: center;
}

.hbar-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  min-width: 0;
}

.hbar-name {
  font-size: 0.82rem;
  color: #e2e8f0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hbar-track {
  height: 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 999px;
  overflow: hidden;
}

.hbar-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.5s ease;
}

.hbar-pct {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: #cbd5e1;
  text-align: right;
}

.activity-bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  gap: 1.25rem;
  height: 230px;
  padding: 1rem 0.5rem 0.25rem 0.5rem;
}

.act-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
}

.act-val {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.9rem;
  font-weight: 700;
  color: #38bdf8;
  margin-bottom: 0.45rem;
}

.act-track {
  width: 100%;
  max-width: 72px;
  flex: 1;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 0.5rem;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}

.act-fill {
  width: 100%;
  background: linear-gradient(180deg, #38bdf8 0%, #6366f1 100%);
  border-radius: 0.4rem 0.4rem 0 0;
}

.act-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: #94a3b8;
  margin-top: 0.55rem;
  text-align: center;
}

@media (max-width: 640px) {
  .hbar-row {
    grid-template-columns: 1fr 44px;
  }
  .hbar-track {
    grid-column: 1 / -1;
  }
}
</style>
