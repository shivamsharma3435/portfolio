import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Training from '../components/Training'
import Education from '../components/Education'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Certifications from '../components/Certifications'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Training />
      <Certifications />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
