import DefaultTheme from 'vitepress/theme'
import '../styles/custom.css'
import ProgressBars from '../components/ProgressBars.vue'
import ChartBars from '../components/ChartBars.vue'
import CompatibilityTable from '../components/CompatibilityTable.vue'
import SystemMap from '../components/SystemMap.vue'
import TimelineView from '../components/TimelineView.vue'
import ActiveModules from '../components/ActiveModules.vue'
import StatusBadge from '../components/StatusBadge.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ProgressBars', ProgressBars)
    app.component('ChartBars', ChartBars)
    app.component('CompatibilityTable', CompatibilityTable)
    app.component('SystemMap', SystemMap)
    app.component('TimelineView', TimelineView)
    app.component('ActiveModules', ActiveModules)
    app.component('StatusBadge', StatusBadge)
  }
}
