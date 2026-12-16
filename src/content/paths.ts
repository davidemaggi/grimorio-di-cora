// Convenzione dei percorsi delle immagini (relativi a public/, senza barra iniziale).
// Usata sia dall'app sia dallo script del manifest: cambiarla qui la cambia ovunque.

const pad = (n: number) => String(n).padStart(2, '0')

export const imagePaths = {
  step: (year: number, subjectId: string, exerciseId: string, stepNumber: number) =>
    `images/y${year}/${subjectId}/${exerciseId}/step-${pad(stepNumber)}.webp`,
  exerciseCover: (year: number, subjectId: string, exerciseId: string) =>
    `images/y${year}/${subjectId}/${exerciseId}/cover.webp`,
  subjectHeader: (year: number, subjectId: string) => `images/y${year}/${subjectId}/header.webp`,
  yearHeader: (year: number) => `images/ui/year-${year}-header.webp`,
  sticker: (stickerId: string) => `images/stickers/${stickerId}.webp`,
  ui: {
    intro: 'images/ui/intro.webp',
    coverClosed: 'images/ui/cover-closed.webp',
    coverOpen: 'images/ui/cover-open.webp',
    seal: 'images/ui/seal.webp',
    parchment: 'images/ui/parchment.webp',
    indexHeader: 'images/ui/index-header.webp',
  },
  iconMaster: 'assets/icon-master.png',
} as const
