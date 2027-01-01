<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import sensors from './sensorList.js'
import SensorInfo from './SensorInfo.vue'

// With a priority: that priority's sensors. "pick": the first choice of each type. Without: every sensor, with type and priority columns.
const props = defineProps({ priority: String })
const all = props.priority === undefined

const statusOrder = ['Tested', 'Supported, untested', 'Untested']
const priorityOrder = ['0', '1', '2', 'None']
const maintenance = ['Nothing', 'Once, at setup', 'Now and then', 'Regularly']
const value = {
  name: s => s.name,
  type: s => s.type,
  priority: s => priorityOrder.indexOf(s.priority),
  status: s => statusOrder.indexOf(s.status),
  stability: s => s.stability,
  maint: s => s.maint
}
// Order within each type: priority, the lead part, its cheaper equals, then tested, stars and years.
// Cheaper equals are not numbered, so choice 2 is the next best part.
const years = s => parseInt(s.years) || 0
const better = (a, b) => value.priority(a) - value.priority(b) || !!a.under - !!b.under ||
  !!b.cheaper - !!a.cheaper || value.status(a) - value.status(b) || b.stability - a.stability || years(b) - years(a)
const rank = {}
const pickTested = {}
const choice = {}
for (const type of new Set(sensors.map(s => s.type))) {
  sensors.filter(s => s.type === type && s.priority !== 'None').sort(better).forEach((s, i) => {
    rank[s.name] = i + 1
    if (!i) pickTested[type] = s.status === 'Tested'
  })
  sensors.filter(s => rank[s.name] && s.type === type && (rank[s.name] === 1 || !s.cheaper))
    .sort((a, b) => rank[a.name] - rank[b.name]).forEach((s, i) => { choice[s.name] = i + 1 })
}
// Default order: types with a tested pick first, then by type, then by choice.
const usual = (a, b) => !!pickTested[b.type] - !!pickTested[a.type] || a.type.localeCompare(b.type) ||
  (rank[a.name] ?? Infinity) - (rank[b.name] ?? Infinity) || better(a, b)

// Says whether the firmware reads it. Testing is only promised for picks and their cheaper equals.
const label = s => s.status === 'Tested' ? 'Supported and tested'
  : s.status === 'Supported, untested' ? 'Supported, to be tested'
    : rank[s.name] === 1 || (rank[s.name] && s.cheaper) ? 'Support planned' : 'Not yet supported'

// Typical error once the years are up: starting accuracy plus drift. Without a recorded accuracy, the drift alone.
const error = s => s.at?.map(([unit, start, yearly, fixed = 0]) => {
  const drift = yearly * parseInt(s.years) + fixed
  return `±${+((start ?? 0) + drift).toPrecision(2)} ${unit}${start === null ? ' drift' : ''}`
}).join(', ')

const columns = [
  ['name', 'Type, Sensor, Status'],
  ...(all ? [['status', 'Status'], ['type', 'Type'], ['priority', 'Priority']] : []),
  ['stability', 'Stability'],
  ['maint', 'Maintenance'],
  [null, 'Drift'],
  [null, 'Power'],
  [null, 'Price, Datasheet'],
  [null, 'Notes']
]
if (all) columns[0][1] = 'Sensor'

function compare (key, direction, a, b) {
  const x = value[key](a)
  const y = value[key](b)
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

const rows = computed(() => sensors
  .filter(s => all || (props.priority === 'pick' ? rank[s.name] === 1 : s.priority === props.priority))
  .sort((a, b) => sorts.value.reduce((result, s) => result || compare(s.key, s.direction, a, b), 0) || usual(a, b)))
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
      <tr v-for="s in rows" :key="s.name" :class="{ tested: s.status === 'Tested' }">
        <td>
          <template v-if="!all"><strong class="kind">{{ s.type }}</strong><br></template>
          <component :is="all ? 'strong' : 'span'">{{ s.name }}<template v-if="s.alias"> ({{ s.alias }})</template></component> <SensorInfo v-if="s.info" :s="s.info" />
          <template v-if="rank[s.name]"><br><strong v-if="rank[s.name] === 1">Our pick</strong><template v-else-if="s.cheaper">Cheaper alternative to {{ s.under }}</template><template v-else>Choice {{ choice[s.name] }}</template></template>
          <template v-if="!all"><br><em>{{ label(s) }}</em></template>
        </td>
        <td v-if="all">{{ label(s) }}</td>
        <td v-if="all">{{ s.type }}</td>
        <td v-if="all">{{ s.priority }}</td>
        <td>{{ s.stability }}-star<small v-if="s.estimated">judged (est.)</small><small v-else>{{ s.years }}<template v-if="s.years && s.basis !== 'rated'"> ({{ s.basis ?? 'typical' }})</template>, {{ s.how }}</small><small v-if="error(s)">then {{ error(s) }}</small></td>
        <td>{{ s.maint }}<small>{{ maintenance[s.maint] }}</small></td>
        <td>{{ s.drift }}</td>
        <td><template v-for="(line, i) in s.power" :key="i"><br v-if="i">{{ line }}</template><template v-if="!s.power.length">—</template></td>
        <td>
          <template v-if="s.chip">Chip: {{ s.chip }}<br></template>
          <template v-if="s.board">Board: {{ s.board }}</template>
          <template v-for="[label, url] in s.links" :key="url"><br><a :href="url.startsWith('/') ? withBase(url) : url" target="_blank" rel="noreferrer">{{ label }}</a></template>
          <template v-if="!s.chip && !s.board && !s.links.length">—</template>
        </td>
        <td>{{ s.note }}<template v-if="all"><small v-for="line in s.specs" :key="line">{{ line }}</small></template></td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.sensor-table { font-size: 13px; }
.sensor-table tr.tested { background-color: var(--vp-c-brand-soft); }
.sensor-table tr.tested td:first-child { box-shadow: inset 4px 0 0 var(--vp-c-brand-1); }
.sensor-table .kind { color: var(--vp-c-brand-1); }
.sensor-table th, .sensor-table td { padding: 6px 8px; vertical-align: top; }
.sensor-table th button { font: inherit; font-weight: 600; text-align: left; cursor: pointer; }
.sensor-table th button:hover { color: var(--vp-c-brand-1); }
.sensor-table small { display: block; color: var(--vp-c-text-2); }
</style>
