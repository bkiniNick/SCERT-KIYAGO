import React from 'react'
import { ThemeProvider } from './components/theme-provider'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Coffees from './components/Coffees'
import Testimonials from './components/Testimonials'
import Sustainability from './components/Sustainability'
import Footer from './components/Footer'

const App: React.FC = () => {
  return (
    <ThemeProvider defaultTheme="light" storageKey="cafe-theme">
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <Hero />
          <About />
          <Coffees />
          <Testimonials />
          <Sustainability />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App