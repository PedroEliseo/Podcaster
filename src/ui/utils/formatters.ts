const pad = (value: number): string => String(value).padStart(2, '0')

/** `2016-03-01T…` → `1/3/2016` (formato del diseño). */
export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return '-'
  return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`
}

/** Milisegundos → `mm:ss` o `h:mm:ss` si supera la hora. */
export const formatDuration = (durationMs: number | null): string => {
  if (durationMs === null || !Number.isFinite(durationMs) || durationMs < 0) return '-'

  const totalSeconds = Math.round(durationMs / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`
}
