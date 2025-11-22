import './styles/App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductsSection from './components/ProductsSection'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ProductsSection />
        <ContactSection />
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} LeoTek. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
