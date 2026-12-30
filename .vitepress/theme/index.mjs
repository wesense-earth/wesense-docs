import { h, nextTick, watch } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { createMermaidRenderer } from 'vitepress-mermaid-renderer'
import SensorInfo from './SensorInfo.vue'
import SensorTable from './SensorTable.vue'
import './custom.css'

const MIN_FRAME = 320 // the renderer's own default frame height
const MAX_FRAME = 800

// The renderer shows every diagram in a frame of the same height, so a large diagram is
// squeezed until its labels cannot be read, and a small one gets less room than it could use.
// Give each frame the height its diagram needs at the page width, within limits.
// (Diagrams are drawn as they scroll into view, so this watches for new ones.)
function sizeFrames() {
  document.querySelectorAll('.mermaid-container').forEach((frame) => {
    const box = frame.querySelector('svg[id^="mermaid"]')?.viewBox?.baseVal
    if (!box || !box.width) return
    const wanted = Math.round((frame.clientWidth * box.height) / box.width)
    const height = `${Math.min(MAX_FRAME, Math.max(MIN_FRAME, wanted))}px`
    if (frame.style.minHeight !== height) frame.style.minHeight = height
  })
}

let watching = false
function watchFrames() {
  if (watching || typeof document === 'undefined') return
  watching = true
  let queued = false
  new MutationObserver(() => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      sizeFrames()
    })
  }).observe(document.body, { childList: true, subtree: true })
  window.addEventListener('resize', sizeFrames)
}

// The menu every WeSense site shows comes from wesense.earth. It is added once the page has
// loaded, so that it fills elements Vue has already made.
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    document.head.append(Object.assign(document.createElement('script'), { src: 'https://wesense.earth/menu.js' }))
  })
}

const menu = (place) => () => h('div', { class: place }, [h('wesense-menu', { skip: 'Docs' })])

export default {
  extends: DefaultTheme,
  enhanceApp: ({ app }) => app.component('SensorInfo', SensorInfo).component('SensorTable', SensorTable),
  Layout: () => {
    const { isDark } = useData()

    // Diagrams are rendered in the browser after the page loads, and again when the
    // reader switches between light and dark mode.
    const initMermaid = () => {
      const mermaidRenderer = createMermaidRenderer({
        theme: isDark.value ? 'dark' : 'forest',
      })
      mermaidRenderer.setToolbar({
        showLanguageLabel: false,
        downloadFormat: 'svg',
        fullscreenMode: 'browser',
      })
    }

    nextTick(() => {
      initMermaid()
      watchFrames()
    })
    watch(() => isDark.value, () => initMermaid())

    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-before': menu('wesense-nav'),
      'nav-screen-content-before': menu('wesense-screen'),
    })
  },
}
