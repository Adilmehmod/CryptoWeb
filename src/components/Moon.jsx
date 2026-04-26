import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import * as THREE from 'three'
import moonTexture from '../assets/moon-texture.jpg'

function MoonSphere() {
  const meshRef = useRef()
  const colorMap = useLoader(TextureLoader, moonTexture)

  // Generate grayscale bump map from the color texture via canvas
  const bumpMap = useMemo(() => {
    const img = colorMap.image
    if (!img) return null

    const canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const px = data.data
    // Convert to grayscale luminance — craters are darker = lower elevation
    for (let i = 0; i < px.length; i += 4) {
      const lum = 0.299 * px[i] + 0.587 * px[i+1] + 0.114 * px[i+2]
      px[i] = px[i+1] = px[i+2] = lum
    }
    ctx.putImageData(data, 0, 0)

    const tex = new THREE.CanvasTexture(canvas)
    return tex
  }, [colorMap])

  useFrame(() => {
    meshRef.current.rotation.y += 0.0015
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        map={colorMap}
        bumpMap={bumpMap}
        bumpScale={0.06}
      />
    </mesh>
  )
}

export default function Moon() {
  return (
    <Canvas camera={{ position: [0, 0, 2.5], fov: 45 }}>
      <ambientLight intensity={0.1} />
      <directionalLight position={[-5, 2, 2]} intensity={1.6} />
      <MoonSphere />
    </Canvas>
  )
}