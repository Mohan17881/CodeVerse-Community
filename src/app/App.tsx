import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { AboutSection } from '../sections/AboutSection'
import { ActivitiesSection } from '../sections/ActivitiesSection'
import { CalendarSection } from '../sections/CalendarSection'
import { ContactSection } from '../sections/ContactSection'
import { EventsSection } from '../sections/EventsSection'
import { HomeHero } from '../sections/HomeHero'
import { JoinSection } from '../sections/JoinSection'

export default function App() {
  return (
    <div
      id="top"
      className="flex min-h-screen flex-col bg-theme-main text-theme-text transition-colors duration-200"
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HomeHero />
        <AboutSection />
        <ActivitiesSection />
        <EventsSection />
        <CalendarSection />
        <JoinSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
