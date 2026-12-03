<template>
  <div class="progress-section">
    <div class="summary-banner">
      <div class="sb-main">
        <div class="sb-eyebrow">ReactOS Gaming {{ repoSnapshot.version }} · Rama {{ repoSnapshot.branch }}</div>
        <div class="sb-title">Progreso Global Estimado: <strong>{{ globalProgress }}%</strong></div>
        <div class="progress-container sb-bar">
          <div class="progress-bar" :style="{ width: globalProgress + '%' }"></div>
        </div>
        <div class="sb-meta">
          HEAD <code>{{ repoSnapshot.headCommit }}</code> ({{ repoSnapshot.headDate }}) ·
          {{ repoSnapshot.totalCommits.toLocaleString('es-ES') }} commits ·
          {{ repoSnapshot.filesChanged.toLocaleString('es-ES') }} archivos
        </div>
      </div>
      <div class="sb-counts">
        <div class="sb-pill"><StatusBadge status="stable" :label="`Stable: ${counts.stable}`" /></div>
        <div class="sb-pill"><StatusBadge status="usable" :label="`Usable: ${counts.usable}`" /></div>
        <div class="sb-pill"><StatusBadge status="beta" :label="`Beta: ${counts.beta}`" /></div>
        <div class="sb-pill"><StatusBadge status="alpha" :label="`Alpha: ${counts.alpha}`" /></div>
        <div class="sb-pill"><StatusBadge status="experimental" :label="`Experimental: ${counts.experimental}`" /></div>
      </div>
    </div>

    <div class="progress-grid">
      <a
        v-for="subsystem in subsystems"
        :key="subsystem.id"
        :href="withBase(subsystem.link)"
        class="stat-card sub-card"
      >
        <div class="sub-head">
          <strong class="sub-name">{{ subsystem.name }}</strong>
          <StatusBadge :status="subsystem.status" />
        </div>
        <div class="progress-container sub-bar">
          <div
            class="progress-bar"
            :style="{ width: subsystem.progress + '%', background: getStatusMeta(subsystem.status).color }"
          ></div>
        </div>
        <div class="sub-pct-row">
          <span class="value sub-val" :style="{ color: getStatusMeta(subsystem.status).color }">{{ subsystem.progress }}%</span>
          <span class="sub-kernel">{{ subsystem.kernel }}</span>
        </div>
        <div class="label">{{ subsystem.description }}</div>
      </a>
    </div>
  </div>
</template>

<script setup>
import { withBase } from 'vitepress'
import {
  subsystems,
  repoSnapshot,
  getSubsystemProgress,
  getStatusCounts,
  getStatusMeta
} from '../data/subsystems.js'
import StatusBadge from './StatusBadge.vue'

const globalProgress = getSubsystemProgress()
const counts = getStatusCounts()
</script>

<style scoped>
.progress-section {
  margin: 1.5rem 0;
}

.summary-banner {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  border: 1px solid #334155;
  border-radius: 0.75rem;
  padding: 1.25rem 1.5rem;
  margin-bottom: 1.5rem;
}

.sb-main {
  flex: 1;
  min-width: 260px;
}

.sb-eyebrow {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: #38bdf8;
  margin-bottom: 0.3rem;
}

.sb-title {
  font-size: 1.2rem;
  color: #f8fafc;
  margin-bottom: 0.5rem;
}

.sb-bar {
  height: 14px !important;
  margin: 0.4rem 0 0.55rem 0 !important;
}

.sb-meta {
  font-size: 0.8rem;
  color: #94a3b8;
}

.sb-counts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  max-width: 340px;
}

.progress-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(275px, 1fr));
  gap: 1.1rem;
}

.sub-card {
  display: block;
  text-decoration: none !important;
  transition: border-color 0.2s, transform 0.2s;
}

.sub-card:hover {
  border-color: #38bdf8;
  transform: translateY(-2px);
}

.sub-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
  margin-bottom: 0.65rem;
}

.sub-name {
  color: #f8fafc;
  font-size: 0.94rem;
  line-height: 1.3;
}

.sub-bar {
  height: 10px !important;
}

.sub-pct-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-top: 0.4rem;
}

.sub-val {
  font-size: 1.35rem !important;
}

.sub-kernel {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #94a3b8;
}
</style>
