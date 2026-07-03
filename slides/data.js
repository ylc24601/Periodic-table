// 單一資料來源：直接從上層 script.js 讀取元素與化合物資料。
// script.js 是瀏覽器全域腳本（非模組），因此以 ?raw 讀入文字，
// 只擷取 DATA 區段（const 宣告）執行，避免觸發 DOM 相關程式。
import raw from '../script.js?raw'

const start = raw.indexOf('const ELEMENTS')
const end = raw.indexOf('let appStyle')
if (start < 0 || end < 0) {
  throw new Error('無法從 script.js 擷取資料區段——請確認 ELEMENTS 與 appStyle 宣告仍存在')
}

const data = new Function(
  raw.slice(start, end) +
  '\nreturn { ELEMENTS, COMPOUNDS, MIXTURES, MAIN, LANTH, ACTIN, PAL, META, TYPE_ORDER };'
)()

export const ELEMENTS = data.ELEMENTS
export const COMPOUNDS = data.COMPOUNDS
export const MIXTURES = data.MIXTURES
export const MAIN = data.MAIN
export const LANTH = data.LANTH
export const ACTIN = data.ACTIN
export const PAL = data.PAL
export const META = data.META
export const TYPE_ORDER = data.TYPE_ORDER

export const elemBySym = Object.fromEntries(ELEMENTS.map(e => [e.sym, e]))

// 化合物＋混合物合併清單（與 script.js 的 CITEMS 對齊）
export const CITEMS = [
  ...COMPOUNDS.map(c => ({ ...c, kind: 'compound' })),
  ...MIXTURES.map(m => ({ ...m, kind: 'mixture' })),
]
