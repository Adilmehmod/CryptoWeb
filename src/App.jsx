import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Carousel from './components/Carousel'

export default function App() {
  return (
    <div style={{
      height: '100vh',
      background: '#efefef',
      padding: '12px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Black hero card: fills exactly the viewport minus the 24px padding (12px top + 12px bottom) */}
      <div style={{
        background: '#000',
        borderRadius: '24px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        marginBottom: '12px',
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