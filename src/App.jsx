import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Carousel from './components/Carousel'

export default function App() {
  return (
    <div style={{
      minHeight: '100vh',
      height: '100vh',
      background: '#efefef',
      padding: 'clamp(6px, 0.8vw, 12px)',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Black hero card */}
      <div style={{
        background: '#000',
        borderRadius: 'clamp(14px, 1.5vw, 24px)',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        marginBottom: 'clamp(6px, 0.8vw, 12px)',
        minHeight: 0,
      }}>
        <Navbar />
        {/* Hero fills all remaining vertical space */}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          <Hero />
        </div>
        <Carousel />
      </div>
    </div>
  )
}
