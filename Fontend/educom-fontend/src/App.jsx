
import { useEffect } from 'react'
import AOS from 'aos'

import Header from './components/Header'
import Hero from './components/Hero'
import Partners from './components/Partners'
import HowItWorks from './components/HowItWorks'
import Access from './components/Access'
import Courses from './components/Courses'
import Reviews from './components/Reviews'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      delay: 100,
      once: true,
      offset: 100,
      easing: 'ease-in-out',
    })
  }, [])

  return (
    <>
      <Header />

      <main>
        <Hero />
        <Partners />
        <HowItWorks />
        <Access />
        <Courses />
        <Reviews />
        <Newsletter />
      </main>

      <Footer />
    </>
  )
}

export default App