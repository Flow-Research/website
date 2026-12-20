import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ResearchIntroduction from './components/ResearchIntroduction.jsx'
import ResearchThemes from './components/ResearchThemes.jsx'
import ProjectsSection from './components/ProjectsSection.jsx'
import ResourcesSection from './components/ResourcesSection.jsx'
import WhatsHappening from './components/WhatsHappening.jsx'
import ResearchImpact from './components/ResearchImpact.jsx'
import TeamsBanner from './components/TeamsBanner.jsx'
import CommonQuestions from './components/CommonQuestions.jsx'
import ClosingCta from './components/ClosingCta.jsx'
import Footer from './components/Footer.jsx'
import FlowChatAssistant from './components/FlowChatAssistant.jsx'

export default function App() {
  return (
    <div className="app">
      <a className="skip-link" href="#page-content">Skip to main content</a>
      <Header />
      <main id="page-content" tabIndex={-1}>
        <Hero />
        <ResearchIntroduction />
        <ProjectsSection />
        <ResearchThemes />
        <ResourcesSection />
        <WhatsHappening />
        <ResearchImpact />
        <TeamsBanner />
        <CommonQuestions />
        <ClosingCta />
      </main>
      <Footer />
      <FlowChatAssistant />
    </div>
  )
}
