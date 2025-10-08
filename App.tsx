import React, { useEffect, useRef, useState } from 'react'
import { processFrame, type Mode } from './filters'

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const inCanvasRef = useRef<HTMLCanvasElement>(null)
  const outCanvasRef = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState<Mode>('original')
  const [fps, setFps] = useState('0.0')

  useEffect(() => {
    let stream: MediaStream
    let raf = 0
    let last = performance.now()

    const start = async () => {
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
      const video = videoRef.current!
      video.srcObject = stream
      await video.play()

      const loop = () => {
        raf = requestAnimationFrame(loop)
        const v = videoRef.current!
        const inC = inCanvasRef.current!
        const outC = outCanvasRef.current!
        const ctx = inC.getContext('2d')!
        inC.width = v.videoWidth
        inC.height = v.videoHeight
        outC.width = v.videoWidth
        outC.height = v.videoHeight
        ctx.drawImage(v, 0, 0, inC.width, inC.height)
        processFrame(inC, outC, mode)
        const now = performance.now()
        setFps((1000 / (now - last)).toFixed(1))
        last = now
      }
      loop()
    }

    // Wait for OpenCV runtime
    const ready = () => (window as any).cv && (window as any).cv.Mat
    const poll = setInterval(() => { if (ready()) { clearInterval(poll); start() }}, 100)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(poll)
      stream && stream.getTracks().forEach(t => t.stop())
    }
  }, [mode])

  return (
    <div style={{ fontFamily: 'system-ui', padding: 16 }}>
      <h1>OpenCV.js Webcam Demo</h1>
      <p>Mode: 
        <select value={mode} onChange={e => setMode(e.target.value as Mode)} style={{ marginLeft: 8 }}>
          <option value="original">Original</option>
          <option value="gray">Grayscale</option>
          <option value="edges">Edges</option>
        </select>
      </p>
      <p>FPS: {fps}</p>
      <video ref={videoRef} style={{ display: 'none' }} playsInline></video>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <div>
          <h3>Input</h3>
          <canvas ref={inCanvasRef} style={{ border: '1px solid #ccc' }} />
        </div>
        <div>
          <h3>Output</h3>
          <canvas ref={outCanvasRef} style={{ border: '1px solid #ccc' }} />
        </div>
      </div>
    </div>
  )
}
