<script setup>
import { computed } from 'vue'
import { CITEMS, PAL, TYPE_ORDER } from '../data'

const props = defineProps({
  f: { type: String, required: true },
  compact: { type: Boolean, default: false },
})

const idx = computed(() => CITEMS.findIndex(x => x.f === props.f))
const item = computed(() => CITEMS[idx.value])
const isMix = computed(() => item.value.kind === 'mixture')
const gradA = computed(() => PAL[TYPE_ORDER[idx.value % 4]][0])
const gradB = computed(() => PAL[TYPE_ORDER[(idx.value + 2) % 4]][0])
</script>

<template>
  <div class="cc" :class="{ 'cc-mix': isMix, 'cc-compact': compact }">
    <div v-if="isMix" class="cc-mixtag">🌬 混合物</div>
    <div v-else class="cc-topbar" :style="{ background: `linear-gradient(90deg, ${gradA}, ${gradB})` }" />
    <div class="cc-formula">{{ item.f }}</div>
    <div class="cc-pun">{{ item.pun }}</div>
    <template v-if="!compact">
      <div class="cc-desc">{{ item.desc }}</div>
      <div class="cc-verse">{{ item.verse }}</div>
    </template>
  </div>
</template>

<style scoped>
.cc {
  position: relative;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 10px;
  padding: 16px 15px 13px;
}
.cc-mix {
  border: 1px dashed rgba(138, 174, 224, 0.5);
}
.cc-compact {
  padding: 10px 12px 9px;
}
.cc-topbar {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 4px;
}
.cc-compact .cc-topbar { height: 3px; }
.cc-mixtag {
  position: absolute;
  top: 8px; right: 9px;
  font: 600 8px 'Noto Sans TC', sans-serif;
  letter-spacing: 0.06em;
  color: rgba(240, 237, 228, 0.55);
  background: rgba(255, 255, 255, 0.06);
  border: 1px dashed rgba(138, 174, 224, 0.5);
  border-radius: 20px;
  padding: 2px 8px;
}
.cc-formula {
  font: 900 24px 'Varela Round', 'Nunito', sans-serif;
  color: #f0ede4;
  margin: 3px 0 1px;
}
.cc-compact .cc-formula { font-size: 19px; margin-top: 2px; }
.cc-pun {
  font: 700 12px 'Noto Serif TC', serif;
  color: #f0a840;
  margin-bottom: 8px;
}
.cc-compact .cc-pun { font-size: 11px; margin-bottom: 0; }
.cc-desc {
  font: 400 10.5px/1.7 'Noto Sans TC', sans-serif;
  color: rgba(240, 237, 228, 0.62);
  margin-bottom: 9px;
}
.cc-verse {
  font: 400 9.5px/1.6 'Noto Serif TC', serif;
  color: rgba(240, 237, 228, 0.55);
  background: rgba(255, 255, 255, 0.06);
  border-radius: 7px;
  padding: 7px 10px;
}
</style>
