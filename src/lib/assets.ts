// Trasforma un percorso relativo a public/ in un URL che rispetta il "base" di Vite.
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
