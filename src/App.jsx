import Dog from './components/Dog'
import { Canvas } from '@react-three/fiber'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const App = () => {
  return (
    <>
    <main>
      <Canvas style={{
        width: '100vw',
        position:'fixed',
        top: 0,
        left: 0,
        zIndex:1,
        backgroundImage: 'url(/background-l.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <Dog />
      </Canvas>
      <section id='section-1'>
        <Navbar />
        <Hero />
      </section>
      <section id='section-2'></section>
      <section id='section-3'></section>
      <section id='section-4'></section>
    </main>
    </>
  )
}

export default App