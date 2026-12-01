// Estrutura da edição: janelas de imagem real (cortes rápidos), capítulos e números em destaque.
export const INK = '#2E2522', CREAM = '#FBF4E6', ORANGE = '#D9733E', TEAL = '#2FA39A';
// shot = [clip, entrada no clipe (s), duração (s)]
export const WINDOWS = [
  { a: 0, b: 12.0, title: true, shots: [['35866', 2, 3], ['35869', 10, 3], ['34290', 0, 2.5], ['35347', 8, 3.5]] },
  { a: 19.6, b: 29.8, shots: [['4012', 4, 3.4], ['4011', 6, 3.4], ['30979', 0, 3.4]] },
  { a: 43.1, b: 53.6, shots: [['27950', 1, 3.5], ['35347', 20, 3.5], ['26950', 2, 3.5]] },
  { a: 78.4, b: 88.8, shots: [['30117', 0, 3.5], ['31027', 0, 3.5], ['30116', 0, 3.4]] },
  { a: 104.8, b: 113.6, shots: [['4450', 3, 3], ['31019', 1, 3], ['31094', 0, 2.8]] },
  { a: 131.0, b: 139.4, shots: [['30467', 2, 3], ['11431', 0, 2.7], ['30065', 0, 2.7]] },
  { a: 142.3, b: 146.2, shots: [['36309', 2, 2], ['30035', 0, 1.9]] },
  { a: 159.3, b: 166.0, shots: [['20179', 0, 3.3], ['31024', 0, 3.4]] },
  { a: 207.7, b: 214.8, shots: [['46500', 0, 3.5], ['4209', 2, 3.6]] },
  { a: 220.6, b: 227.2, shots: [['30125', 0, 3.3], ['31011', 0, 3.3]] },
  { a: 234.3, b: 246.0, shots: [['30955', 0, 3.9], ['36341', 0, 3.9], ['26905', 1, 3.9]] },
  { a: 261.9, b: 266.0, shots: [['35866', 22, 4.1]] },
];
export const CHAPTERS = [
  { t: 43.1, n: '01', label: 'THE WATER' },
  { t: 104.8, n: '02', label: 'THE ARMS' },
  { t: 159.3, n: '03', label: 'THE SYSTEM' },
  { t: 179.1, n: '04', label: 'THE BILL' },
  { t: 234.3, n: '05', label: 'THE VERDICT' },
];
// números em destaque sobre a imagem (só nas janelas de imagem real)
export const CALLOUTS = [
  { t0: 25.6, t1: 29.6, big: '4 WEEKS', small: 'the channel was finished before the record call' },
  { t0: 83.8, t1: 88.4, big: '13.8 → 16.1 m', small: 'Hamburg reference ship: any hour vs. incoming tide' },
  { t0: 133.4, t1: 139.0, big: '223 ft', small: 'boom reach · 23 containers across' },
  { t0: 142.4, t1: 146.0, big: '26 ROWS', small: "Hamburg's newest crane bridges" },
  { t0: 211.7, t1: 214.6, big: 'UNDER 45 ft', small: 'Gulf Coast ports at low water' },
  { t0: 222.0, t1: 227.0, big: '12,000+ TEU', small: 'most West Coast ports' },
];
