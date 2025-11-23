import React, { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useControls } from 'leva'

const ParticleShader = {
    uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector3() },
        uColor1: { value: new THREE.Color('#ff0055') },
        uColor2: { value: new THREE.Color('#0055ff') },
        uSize: { value: 3.0 },
        uSpeed: { value: 0.5 },
        uNoiseScale: { value: 0.5 },
    },
    vertexShader: `
    uniform float uTime;
    uniform vec3 uMouse;
    uniform float uSize;
    uniform float uSpeed;
    uniform float uNoiseScale;
    
    attribute vec3 aRandom;
    
    varying vec3 vColor;
    varying float vDistance;

    // Simplex 3D Noise 
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
    float snoise(vec3 v) { 
      const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
      const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i  = floor(v + dot(v, C.yyy) );
      vec3 x0 = v - i + dot(i, C.xxx) ;
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min( g.xyz, l.zxy );
      vec3 i2 = max( g.xyz, l.zxy );
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod289(i); 
      vec4 p = permute( permute( permute( 
                 i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
               + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
               + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
      float n_ = 0.142857142857; 
      vec3  ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z); 
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_ ); 
      vec4 x = x_ *ns.x + ns.yyyy;
      vec4 y = y_ *ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4( x.xy, y.xy );
      vec4 b1 = vec4( x.zw, y.zw );
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
      vec3 p0 = vec3(a0.xy,h.x);
      vec3 p1 = vec3(a0.zw,h.y);
      vec3 p2 = vec3(a1.xy,h.z);
      vec3 p3 = vec3(a1.zw,h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                    dot(p2,x2), dot(p3,x3) ) );
    }

    void main() {
      vec3 pos = position;
      
      // Add noise movement
      float noise = snoise(vec3(pos.x * uNoiseScale, pos.y * uNoiseScale, uTime * uSpeed));
      pos.z += noise * 2.0;
      
      // Mouse interaction
      float dist = distance(pos.xy, uMouse.xy);
      float influence = smoothstep(5.0, 0.0, dist);
      pos.z += influence * 5.0;
      
      vDistance = influence;
      
      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_PointSize = uSize * (10.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
    fragmentShader: `
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    
    varying float vDistance;

    void main() {
      float strength = distance(gl_PointCoord, vec2(0.5));
      strength = 1.0 - strength;
      strength = pow(strength, 3.0);
      
      vec3 color = mix(uColor1, uColor2, vDistance);
      
      gl_FragColor = vec4(color, strength);
    }
  `
}

export default function Particles() {
    const { count, size, speed, noiseScale, color1, color2 } = useControls({
        count: { value: 5000, min: 1000, max: 20000, step: 100 },
        size: { value: 3, min: 0.1, max: 10, step: 0.1 },
        speed: { value: 0.2, min: 0.0, max: 2.0, step: 0.1 },
        noiseScale: { value: 0.2, min: 0.0, max: 1.0, step: 0.01 },
        color1: '#ff0055',
        color2: '#0055ff'
    })

    const mesh = useRef()
    const { viewport, mouse } = useThree()

    const particles = useMemo(() => {
        const temp = new Float32Array(count * 3)
        const random = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 30
            const y = (Math.random() - 0.5) * 30
            const z = (Math.random() - 0.5) * 10
            temp[i * 3] = x
            temp[i * 3 + 1] = y
            temp[i * 3 + 2] = z

            random[i * 3] = Math.random()
            random[i * 3 + 1] = Math.random()
            random[i * 3 + 2] = Math.random()
        }
        return { pos: temp, random }
    }, [count])

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.material.uniforms.uTime.value = state.clock.elapsedTime
            mesh.current.material.uniforms.uMouse.value = new THREE.Vector3(
                (state.mouse.x * viewport.width) / 2,
                (state.mouse.y * viewport.height) / 2,
                0
            )
            mesh.current.material.uniforms.uSize.value = size
            mesh.current.material.uniforms.uSpeed.value = speed
            mesh.current.material.uniforms.uNoiseScale.value = noiseScale
            mesh.current.material.uniforms.uColor1.value = new THREE.Color(color1)
            mesh.current.material.uniforms.uColor2.value = new THREE.Color(color2)
        }
    })

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.pos.length / 3}
                    array={particles.pos}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-aRandom"
                    count={particles.random.length / 3}
                    array={particles.random}
                    itemSize={3}
                />
            </bufferGeometry>
            <shaderMaterial
                attach="material"
                args={[ParticleShader]}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}
