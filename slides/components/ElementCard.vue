<script setup>
import { computed, ref } from 'vue'
import { elemBySym, META, PAL } from '../data'

const props = defineProps({
  sym: { type: String, required: true },
  width: { type: String, default: '186px' },
  flip: { type: Boolean, default: true },
})

const el = computed(() => elemBySym[props.sym])
const pal = computed(() => PAL[el.value.type])
const meta = computed(() => META[el.value.type])
const titleParts = computed(() => el.value.title.split('<br>'))
const titleStr = computed(() => el.value.title.replace('<br>', ''))
const verse = computed(() => {
  const v = el.value.verse
  const i = v.indexOf('\n—')
  return i >= 0 ? [v.slice(0, i), v.slice(i + 1)] : [v, '']
})

const flipped = ref(false)
function toggle() {
  if (props.flip) flipped.value = !flipped.value
}
</script>

<template>
  <div class="ec-wrap" :style="{ width, cursor: flip ? 'pointer' : 'default' }" @click="toggle">
    <div class="ec-inner" :style="{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }">

      <div class="ec-face">
        <div class="ec-hero" :style="{ background: `linear-gradient(155deg, ${pal[0]}, ${pal[1]})` }">
          <span class="ec-no">{{ el.no }}</span>
          <span class="ec-zh">{{ el.zh }}</span>
          <div class="ec-sym">{{ el.sym }}</div>
          <div class="ec-eng">{{ el.eng }}</div>
        </div>
        <div class="ec-body">
          <div class="ec-chip" :style="{ background: pal[2], color: pal[1] }">{{ meta.emoji }} {{ meta.name }}</div>
          <div class="ec-bar" :style="{ background: pal[0] }" />
          <div class="ec-title">
            <div>{{ titleParts[0] }}</div>
            <div v-if="titleParts[1]">{{ titleParts[1] }}</div>
          </div>
        </div>
      </div>

      <div class="ec-face ec-back">
        <div class="ec-bhead" :style="{ background: pal[2] }">
          <div class="ec-badge" :style="{ background: pal[0] }">{{ el.sym }}</div>
          <div class="ec-bmeta">
            <div class="ec-btitle">{{ titleStr }}</div>
            <div class="ec-bsub">{{ el.zh }} · {{ el.eng }} · {{ el.no }}</div>
          </div>
          <div v-if="el.person" class="ec-person" :style="{ color: pal[1] }">📖 {{ el.person }}</div>
        </div>
        <div class="ec-bscroll">
          <div class="ec-lab">適合對象</div>
          <div class="ec-txt">{{ el.target }}</div>
          <div class="ec-lab">科學特性</div>
          <div class="ec-txt">{{ el.sci }}</div>
          <div class="ec-lab">屬靈特質</div>
          <div class="ec-txt ec-strong">{{ el.sp }}</div>
          <div class="ec-lab">留意</div>
          <div class="ec-txt ec-em">{{ el.weak }}</div>
          <div class="ec-verse" :style="{ background: pal[2], color: pal[1] }">
            {{ verse[0] }}
            <div class="ec-vref">{{ verse[1] }}</div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.ec-wrap {
  perspective: 1100px;
  flex-shrink: 0;
}
.ec-inner {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4.15;
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.65, 0.05, 0.36, 1);
}
.ec-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}
.ec-back { transform: rotateY(180deg); }

/* ── 正面 ── */
.ec-hero {
  height: 54%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.ec-no {
  position: absolute; top: 8px; left: 10px;
  font: 300 14px 'Varela Round', 'Nunito', sans-serif;
  color: rgba(255, 255, 255, 0.7);
}
.ec-zh {
  position: absolute; top: 8px; right: 10px;
  font: 300 14px 'Noto Sans TC', sans-serif;
  color: rgba(255, 255, 255, 0.85);
}
.ec-sym {
  font: 900 46px/1 'Varela Round', 'Nunito', sans-serif;
  color: #fff;
  text-shadow: 0 3px 12px rgba(0, 0, 0, 0.2);
}
.ec-eng {
  font: 400 11px 'Varela Round', 'Nunito', sans-serif;
  color: rgba(255, 255, 255, 0.72);
  letter-spacing: 0.1em;
  margin-top: 3px;
}
.ec-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px;
}
.ec-chip {
  font: 500 10px 'Noto Sans TC', sans-serif;
  padding: 3px 10px;
  border-radius: 11px;
  margin-bottom: 6px;
}
.ec-bar {
  width: 24px; height: 2px;
  border-radius: 2px;
  margin-bottom: 6px;
}
.ec-title {
  font: 700 14px/1.5 'Noto Serif TC', serif;
  color: #2a2420;
  text-align: center;
}

/* ── 背面 ── */
.ec-bhead {
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.ec-badge {
  width: 34px; height: 34px; flex-shrink: 0;
  border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  font: 900 16px 'Varela Round', 'Nunito', sans-serif;
  color: #fff;
}
.ec-bmeta { flex: 1; min-width: 0; }
.ec-btitle {
  font: 700 12px/1.3 'Noto Serif TC', serif;
  color: #2a2420;
}
.ec-bsub {
  font: 400 9px 'Varela Round', 'Nunito', sans-serif;
  color: #a89f92;
}
.ec-person {
  font: 600 10px 'Noto Serif TC', serif;
  flex-shrink: 0;
}
.ec-bscroll {
  flex: 1;
  overflow-y: auto;
  padding: 9px 12px 11px;
}
.ec-bscroll::-webkit-scrollbar { width: 3px; }
.ec-bscroll::-webkit-scrollbar-thumb { background: rgba(120, 110, 100, 0.3); border-radius: 2px; }
.ec-lab {
  font: 700 8px 'Noto Sans TC', sans-serif;
  letter-spacing: 0.18em;
  color: #b3a99c;
  margin-bottom: 1px;
}
.ec-txt {
  font: 400 10px/1.6 'Noto Sans TC', sans-serif;
  color: #6b6358;
  margin-bottom: 7px;
}
.ec-strong { color: #4a443c; }
.ec-em { font-style: italic; color: #8c8377; }
.ec-verse {
  border-radius: 9px;
  padding: 8px 10px;
  font: 400 10px/1.7 'Noto Serif TC', serif;
}
.ec-vref {
  font-size: 9px;
  color: #a89f92;
  margin-top: 3px;
}
</style>
