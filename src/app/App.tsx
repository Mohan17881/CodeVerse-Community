import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { AudienceSection } from '../sections/AudienceSection'
import { CalendarSection } from '../sections/CalendarSection'
import { ContactSection } from '../sections/ContactSection'
import { EventsSection } from '../sections/EventsSection'
import { GapSection } from '../sections/GapSection'
import { HomeHero } from '../sections/HomeHero'
import { JoinSection } from '../sections/JoinSection'
import { JourneySection } from '../sections/JourneySection'
import { StayCurrentSection } from '../sections/StayCurrentSection'
import { TeamSection } from '../sections/TeamSection'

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
        <GapSection />
        <JourneySection />
        <StayCurrentSection />
        <AudienceSection />
        <EventsSection />
        <CalendarSection />
        <TeamSection />
        <JoinSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
