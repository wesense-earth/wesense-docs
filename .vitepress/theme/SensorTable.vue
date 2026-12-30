<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import sensors from './sensorList.js'
import SensorInfo from './SensorInfo.vue'

// With a priority: that priority's sensors. Without: every sensor, with type and priority columns.
const props = defineProps({ priority: String })
const all = props.priority === undefined

const statusOrder = ['Tested', 'Supported, untested', 'Untested']
const priorityOrder = ['0', '1', '2', 'Other', 'No']
const value = {
  name: s => s.name,
  type: s => s.type,
  priority: s => priorityOrder.indexOf(s.priority),
  status: s => statusOrder.indexOf(s.status),
  stability: s => s.stability,
  maint: s => (s.maint ? Number(s.maint.match(/\(([\d.]+)/)[1]) : null)
}
const columns = [
  ['name', 'Sensor, Status'],
  ...(all ? [['status', 'Status'], ['type', 'Type'], ['priority', 'Priority']] : []),
  ['stability', 'Stability'],
  ['maint', 'Maint Score'],
  [null, 'Drift'],
  [null, 'Power'],
  [null, 'Price, Datasheet'],
  [null, 'Notes']
]
if (all) columns[0][1] = 'Sensor'

// Sensors without a score sort last in either direction.
function compare (key, direction, a, b) {
  const x = value[key](a)
  const y = value[key](b)
  if (x === y) return 0
  if (x === null) return 1
  if (y === null) return -1
  return direction * (typeof x === 'string' ? x.localeCompare(y, 'en', { numeric: true }) : x - y)
}

// At most two sorts: the column chosen last, then the one before it.
const sorts = ref([])
function sortBy (key) {
  const [first] = sorts.value
  sorts.value = first?.key === key
    ? [{ key, direction: -first.direction }, ...sorts.value.slice(1)]
    : [{ key, direction: key === 'stability' ? -1 : 1 }, ...sorts.value.filter(s => s.key !== key)].slice(0, 2)
}
function mark (key) {
  const i = sorts.value.findIndex(s => s.key === key)
  return i < 0 ? '↕' : `${sorts.value[i].direction > 0 ? '↑' : '↓'}${i + 1}`
}

const rows = computed(() => {
  const order = [...sorts.value, { key: 'type', direction: 1 }, { key: 'stability', direction: -1 }, { key: 'maint', direction: 1 }]
  return sensors
    .filter(s => all || s.priority === props.priority)
    .sort((a, b) => order.reduce((result, s) => result || compare(s.key, s.direction, a, b), 0))
})
</script>

<template>
  <table class="sensor-table">
    <thead>
      <tr>
        <th v-for="[key, label] in columns" :key="label">
          <button v-if="key" type="button" @click="sortBy(key)">{{ label }} {{ mark(key) }}</button>
          <template v-else>{{ label }}</template>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="s in rows" :key="s.name">
        <td>
          <strong>{{ s.name }}<template v-if="s.alias"> ({{ s.alias }})</template></strong> <SensorInfo v-if="s.info" :s="s.info" />
          <template v-if="!all"><br>{{ s.status }}<br><em>{{ s.type }}</em></template>
        </td>
        <td v-if="all">{{ s.status }}</td>
        <td v-if="all">{{ s.type }}</td>
        <td v-if="all">{{ s.priority }}</td>
        <td>{{ s.stability ? `${s.stability}-star` : 'Not rated' }}</td>
        <td>{{ s.maint ?? 'Not rated' }}</td>
        <td>{{ s.drift }}</td>
        <td><template v-for="(line, i) in s.power" :key="i"><br v-if="i">{{ line }}</template><template v-if="!s.power.length">—</template></td>
        <td>
          {{ s.price }}
          <template v-for="[label, url] in s.links" :key="url"><br><a :href="url.startsWith('/') ? withBase(url) : url" target="_blank" rel="noreferrer">{{ label }}</a></template>
          <template v-if="!s.price && !s.links.length">—</template>
        </td>
        <td>{{ s.note }}<template v-if="all"><small v-for="line in s.specs" :key="line">{{ line }}</small></template></td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.sensor-table { font-size: 13px; }
.sensor-table th, .sensor-table td { padding: 6px 8px; vertical-align: top; }
.sensor-table th button { font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
.sensor-table th button:hover { color: var(--vp-c-brand-1); }
.sensor-table small { display: block; color: var(--vp-c-text-2); }
</style>
