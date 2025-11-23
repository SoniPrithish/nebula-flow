import React from 'react'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { useControls } from 'leva'

export default function Effects() {
    const { bloomIntensity, bloomThreshold, bloomRadius } = useControls('Effects', {
        bloomIntensity: { value: 1.5, min: 0, max: 5 },
        bloomThreshold: { value: 0.2, min: 0, max: 1 },
        bloomRadius: { value: 0.4, min: 0, max: 1 }
    })

    return (
        <EffectComposer disableNormalPass>
            <Bloom
                luminanceThreshold={bloomThreshold}
                mipmapBlur
                intensity={bloomIntensity}
                radius={bloomRadius}
            />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
    )
}
