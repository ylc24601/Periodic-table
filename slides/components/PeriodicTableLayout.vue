<script setup>
import { elemBySym, MAIN, LANTH, ACTIN, META, PAL } from '../data'

const active = new Set(Object.keys(elemBySym))
const typeLegend = ['action', 'structural', 'relational', 'stabilizing']

function gridStyle(item) {
  const [, , group, period] = item
  return {
    gridColumn: group + 1,
    gridRow: period + 1,
  }
}

function seriesStyle(index, row) {
  return {
    gridColumn: index + 4,
    gridRow: row,
  }
}

function isActive(sym) {
  return active.has(sym)
}

function tileStyle(item) {
  const [, sym] = item
  if (!isActive(sym)) return gridStyle(item)

  const el = elemBySym[sym]
  const pal = PAL[el.type]
  return {
    ...gridStyle(item),
    '--c': pal[0],
    '--deep': pal[1],
    '--pale': pal[2],
  }
}
</script>

<template>
  <div class="pt-wrap">
    <div class="pt-table">
      <div class="pt-corner" />

      <div v-for="g in 18" :key="`g-${g}`" class="pt-num pt-group" :style="{ gridColumn: g + 1, gridRow: 1 }">
        {{ g }}
      </div>
      <div v-for="p in 7" :key="`p-${p}`" class="pt-num pt-period" :style="{ gridColumn: 1, gridRow: p + 1 }">
        {{ p }}
      </div>

      <div class="pt-series-label" style="grid-column:1;grid-row:10;">鑭<br>La</div>
      <div class="pt-series-label" style="grid-column:1;grid-row:11;">錒<br>Ac</div>
      <div class="pt-marker" style="grid-column:4;grid-row:7;">57–71</div>
      <div class="pt-marker" style="grid-column:4;grid-row:8;">89–103</div>

      <div
        v-for="item in MAIN"
        :key="item[1]"
        class="pt-tile"
        :class="{ active: isActive(item[1]) }"
        :style="tileStyle(item)"
      >
        <template v-if="isActive(item[1])">
          <div class="pt-top">
            <span>{{ elemBySym[item[1]].no }}</span>
            <span>{{ elemBySym[item[1]].zh }}</span>
          </div>
          <div class="pt-symbol">{{ item[1] }}</div>
          <div class="pt-type">{{ META[elemBySym[item[1]].type].name }}</div>
        </template>
        <template v-else>
          <span class="pt-ghost-no">{{ item[0] }}</span>
          <span class="pt-ghost-sym">{{ item[1] }}</span>
        </template>
      </div>

      <div
        v-for="(item, i) in LANTH"
        :key="item[1]"
        class="pt-tile ghost"
        :style="seriesStyle(i, 10)"
      >
        <span class="pt-ghost-no">{{ item[0] }}</span>
        <span class="pt-ghost-sym">{{ item[1] }}</span>
      </div>
      <div
        v-for="(item, i) in ACTIN"
        :key="item[1]"
        class="pt-tile ghost"
        :style="seriesStyle(i, 11)"
      >
        <span class="pt-ghost-no">{{ item[0] }}</span>
        <span class="pt-ghost-sym">{{ item[1] }}</span>
      </div>
    </div>

    <div class="pt-legend">
      <div
        v-for="type in typeLegend"
        :key="type"
        class="pt-leg"
        :style="{ '--c': PAL[type][0], '--deep': PAL[type][1], '--pale': PAL[type][2] }"
      >
        <span class="pt-dot" />
        {{ META[type].name }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.pt-wrap {
  margin-top: 8px;
}

.pt-table {
  display: grid;
  grid-template-columns: 22px repeat(18, minmax(0, 1fr));
  grid-template-rows: 16px repeat(7, 38px) 8px repeat(2, 38px);
  gap: 4px;
  align-items: stretch;
}

.pt-num {
  display: flex;
  align-items: center;
  justify-content: center;
  font: 700 8px 'Nunito', sans-serif;
  color: #b7aea1;
}

.pt-series-label {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font: 700 7px/1.25 'Noto Sans TC', sans-serif;
  color: #b7aea1;
}

.pt-marker {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed rgba(160, 150, 135, 0.34);
  border-radius: 4px;
  color: #b7aea1;
  font: 700 7px 'Nunito', sans-serif;
}

.pt-tile {
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.42);
  border: 1px solid rgba(160, 150, 135, 0.16);
  display: flex;
  flex-direction: column;
  padding: 3px 4px;
  min-width: 0;
}

.pt-tile.active {
  background: linear-gradient(155deg, var(--c), var(--deep));
  border: 0;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.18);
}

.pt-top {
  display: flex;
  justify-content: space-between;
  font: 600 7px/1 'Nunito', 'Noto Sans TC', sans-serif;
  color: rgba(255, 255, 255, 0.78);
}

.pt-symbol {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font: 900 18px/1 'Varela Round', 'Nunito', sans-serif;
  color: #fff;
  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.pt-type {
  overflow: hidden;
  text-align: center;
  white-space: nowrap;
  font: 700 7px/1 'Noto Sans TC', sans-serif;
  color: rgba(255, 255, 255, 0.82);
}

.pt-ghost-no {
  font: 600 7px/1 'Nunito', sans-serif;
  color: #c0b7aa;
}

.pt-ghost-sym {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font: 700 12px/1 'Nunito', sans-serif;
  color: #b5ac9f;
}

.pt-legend {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 14px;
}

.pt-leg {
  display: flex;
  align-items: center;
  gap: 6px;
  border-radius: 999px;
  background: var(--pale);
  color: var(--deep);
  padding: 5px 12px;
  font: 700 12px 'Noto Sans TC', sans-serif;
}

.pt-dot {
  width: 11px;
  height: 11px;
  border-radius: 4px;
  background: var(--c);
}
</style>
