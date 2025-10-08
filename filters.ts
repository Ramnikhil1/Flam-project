export type Mode = 'original' | 'gray' | 'edges'

declare global {
  interface Window { cv: any }
}

export function processFrame(srcCanvas: HTMLCanvasElement, outCanvas: HTMLCanvasElement, mode: Mode) {
  const cv = window.cv
  if (!cv || !cv.Mat) return

  const src = cv.imread(srcCanvas)
  let dst = new cv.Mat()

  switch (mode) {
    case 'gray': {
      cv.cvtColor(src, dst, cv.COLOR_RGBA2GRAY)
      cv.cvtColor(dst, dst, cv.COLOR_GRAY2RGBA)
      break
    }
    case 'edges': {
      const gray = new cv.Mat()
      cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY)
      cv.Canny(gray, dst, 80, 150)
      cv.cvtColor(dst, dst, cv.COLOR_GRAY2RGBA)
      gray.delete()
      break
    }
    default:
      dst = src.clone()
  }

  cv.imshow(outCanvas, dst)
  src.delete()
  dst.delete()
}
