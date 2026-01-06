import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Specialization from './components/Specialization'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Credentials from './components/Credentials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Specialization />
        <Services />
        <Pricing />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
