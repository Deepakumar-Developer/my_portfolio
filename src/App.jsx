import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [progress, setProgress] = useState(0)

  // Simulate progress loading animation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 0.5
      })
    }, 100)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="app">
      <div className="background-pattern"></div>
      
      <main className="main-content">
        <div className="container">
          {/* Header Section */}
          <header className="header">
            <div className="logo-placeholder">
              <div className="logo-icon"></div>
            </div>
            <h1 className="main-title">We&apos;re Building Something Amazing</h1>
            <p className="subtitle">
              Our website is currently under construction. We&apos;re working hard to bring you
              an exceptional experience. Stay tuned for something incredible!
            </p>
          </header>

          {/* Progress Section */}
          <section className="progress-section">
            <div className="progress-container">
              <div className="progress-label">
                <span>Development Progress</span>
                <span className="progress-percentage">{Math.round(progress)}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </section>

          {/* Features Preview */}
          <section className="features-preview">
            <h2>What&apos;s Coming</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🚀</div>
                <h3>Modern Design</h3>
                <p>Clean, intuitive interface designed for the best user experience</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3>Lightning Fast</h3>
                <p>Optimized performance for quick loading and smooth interactions</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📱</div>
                <h3>Mobile Ready</h3>
                <p>Fully responsive design that works perfectly on all devices</p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="footer">
            <p>© 2025 Deepakumar M. Coming Soon.</p>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App