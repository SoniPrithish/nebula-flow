import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Particles from './components/Particles'
import Effects from './components/Effects'

function App() {
  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <Canvas
          camera={{ position: [0, 0, 20], fov: 50 }}
          gl={{ antialias: false, alpha: false }}
          dpr={[1, 2]}
        >
          <color attach="background" args={['#000000']} />
          <Suspense fallback={null}>
            <Particles />
            <Effects />
          </Suspense>
          <OrbitControls makeDefault enableZoom={false} enablePan={false} />
        </Canvas>
      </div>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 flex flex-col items-center justify-center text-white mix-blend-difference">
        <h1 className="text-6xl font-bold tracking-tighter mb-4">NEBULA FLOW</h1>
        <p className="text-xl opacity-70">Move your cursor to disturb the field</p>
      </div>
    </>
  )
}

export default App
