import LanguageProvider from './context/LanguageContext'
import { useLanguage } from './context/language'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Background from './components/Background'

function Portfolio() {
  const { language } = useLanguage()

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050816] text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-[#050816]"
      >
        {language === 'FR'
          ? 'Aller au contenu principal'
          : 'Skip to main content'}
      </a>

      <Background />
      <Header />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <Portfolio />
    </LanguageProvider>
  )
}
