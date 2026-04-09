import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CourseMarquee from './components/CourseMarquee'
import Stats from './components/Stats'
import Courses from './components/Courses'
import WhyCaddNest from './components/WhyCaddNest'
import Placements from './components/Placements'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CourseMarquee />
        <Stats />
        <Courses />
        <WhyCaddNest />
        <Placements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
