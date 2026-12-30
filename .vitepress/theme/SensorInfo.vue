<script setup>
import { ref, useId } from 'vue'
import { withBase } from 'vitepress'
import { headings, links, sensors } from './sensorNotes.js'

const props = defineProps({ s: { type: String, required: true } })
const values = sensors[props.s]
if (!values) throw new Error(`No sensor note for "${props.s}": add it to sensorNotes.js`)

const co2 = /^(SCD|SEN66|CM1106)/.test(props.s)
const id = useId()
const button = ref()
const tip = ref()
let pinned = false

function show() {
  if (tip.value.matches(':popover-open')) return
  tip.value.showPopover()
  const b = button.value.getBoundingClientRect()
  // Below the icon if it fits, otherwise the roomier side; never over the icon.
  const style = tip.value.style
  style.maxHeight = ''
  const { offsetWidth: w, offsetHeight: h } = tip.value
  const below = window.innerHeight - b.bottom - 8
  const above = b.top - 8
  const down = h <= below || below >= above
  const room = down ? below : above
  style.maxHeight = `${room}px`
  style.left = `${Math.max(8, Math.min(b.left, document.documentElement.clientWidth - w - 8))}px`
  style.top = `${down ? b.bottom : b.top - Math.min(h, room)}px`
  window.addEventListener('scroll', hide, { once: true })
}
function hide() {
  pinned = false
  tip.value?.hidePopover()
}
function pin() {
  show()
  pinned = true
}
// Escape and outside clicks close the popover without calling hide().
function closed(event) {
  if (event.newState === 'closed') pinned = false
}
function leave() {
  if (!pinned) hide()
}
</script>

<template>
  <span class="sensor-info ignore-header" @mouseleave="leave">
    <button ref="button" type="button" :aria-label="`About ${s}`" :aria-controls="id" @mouseenter="show" @click="pin">i</button>
    <span :id="id" ref="tip" popover @toggle="closed">
      <strong>{{ s }}</strong>
      <span v-for="(heading, n) in headings" :key="heading"><b>{{ heading }}</b>{{ values[n] }}</span>
      <a v-for="[label, url] in links[s]" :key="url" :href="url" target="_blank" rel="noreferrer">{{ label }} ↗</a>
      <a v-if="co2" :href="withBase('/getting-started/co2-calibration')">CO2 calibration →</a>
      <a v-else :href="withBase('/getting-started/sensor-accuracy')">Calibration, contamination and fixes →</a>
    </span>
  </span>
</template>

<style scoped>
button {
  display: inline-block;
  width: 1.25em;
  height: 1.25em;
  margin-left: 0.35em;
  border: 1.5px solid var(--vp-c-brand-1);
  border-radius: 50%;
  color: var(--vp-c-brand-1);
  font: italic 700 12px/1 Georgia, serif;
  vertical-align: middle;
}
button:hover, button:focus-visible { background: var(--vp-c-brand-1); color: var(--vp-c-bg); }
[popover] {
  position: fixed;
  inset: auto;
  margin: 0;
  overflow-y: auto;
  width: min(400px, calc(100vw - 16px));
  padding: 10px 14px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: var(--vp-shadow-3);
  font: 400 13px/1.35 var(--vp-font-family-base);
  letter-spacing: normal;
  text-align: left;
  white-space: normal;
}
strong { display: block; font-size: 14px; }
[popover] > span { display: block; margin-top: 5px; }
a { display: block; margin-top: 7px; color: var(--vp-c-brand-1); text-decoration: underline; }
b { display: block; color: var(--vp-c-brand-1); font-weight: 600; }
</style>
