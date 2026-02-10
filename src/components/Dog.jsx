import { OrbitControls, useGLTF, useTexture, useAnimations } from '@react-three/drei'
import { Canvas, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const Dog = () => {

    gsap.registerPlugin(useGSAP())
    gsap.registerPlugin(ScrollTrigger)





    useThree(({ camera, gl }) => {
        console.log(camera.position);
        camera.position.z = 0.55,
            gl.toneMapping = THREE.ReinhardToneMapping,
            gl.outputColorSpace = THREE.SRGBColorSpace
    })
    const model = useGLTF('/models/dog.drc.glb')

    const { actions } = useAnimations(model.animations, model.scene)
    useEffect(() => {
        actions['Take 001']?.play()
    }, [actions])


    const [normalMap, samplemap] = (useTexture(['/dog_normals.jpg', '/matcap/mat-2.png']))
        .map((texture) => {

            texture.flipY = false
            // texture.repeat.y = -1
            // texture.offset.y = 1
            // texture.needsUpdate = true

            texture.colorSpace = THREE.SRGBColorSpace
            return texture
        })
    const [branchMap, branchNormalMap] = (useTexture(['/branches_diffuse.jpeg', '/branches_normals.jpeg']))
        .map((texture) => {
            texture.colorSpace = THREE.SRGBColorSpace
            return texture
        })
    const dogMaterial = new THREE.MeshMatcapMaterial({
        normalMap: normalMap,
        matcap: samplemap
    })


    const branchMaterial = new THREE.MeshMatcapMaterial({
        map: branchMap,
        normalMap: branchNormalMap
    })
    model.scene.traverse((child) => {
        if (child.name.includes('DOG')) {
            child.material = dogMaterial
        } else {
            child.material = branchMaterial
        }
    })
    const dogmodel = useRef(model)
    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '#section-1',
                start: 'top top',
                endTrigger: '#section-3',
                end: 'bottom bottom',
                scrub: true,
            }
        })
        tl
            .to(dogmodel.current.scene.position, {
                z: "-=0.65",
                y: "+=0.1"
            })
            .to(dogmodel.current.scene.rotation, {
                x: `+=${Math.PI / 15}`,
            })
            .to(dogmodel.current.scene.rotation, {
                y: `-=3.15`,
            }, 'third')
            .to(dogmodel.current.scene.position, {
                x: `-=0.45`,
                z: `+=0.45`,
            }, 'third')

    }, [])


    return (
        <>
            <primitive object={model.scene} position={[0.2, -0.55, 0]} rotation={[0, 19.5, 0]} />
            <directionalLight position={[0, 0, 5]} intensity={10} />
            {/* <mesh>
                <meshBasicMaterial color='lightgreen' />
                <boxGeometry args={[1, 1, 1]} />
            </mesh> */}
            {/* <OrbitControls /> */}
        </>
    )
}

export default Dog