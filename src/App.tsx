import { Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { OryneAI } from './components/OryneAI'
import { ScrollManager } from './components/ScrollManager'
import Docs from './pages/Docs'

const docsStarters = [
  'How do I install the Python package?',
  'Show me a mandate example',
  'How do I charge agents for my API?',
  'What happens when a payment is refused?',
  'Which languages are supported?',
]

export default function App() {
  return (
    <>
      <ScrollManager />
      <a
        href="#main"
        className="type-label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-charcoal focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none xl:pr-[24rem]">
        <Routes>
          <Route path="/" element={<Docs />} />
          {/* Old links from pay.oryne.org/docs/... land on the same page here. */}
          <Route path="/docs" element={<Docs />} />
          <Route path="/docs/:page" element={<Docs />} />
          <Route path="/:page" element={<Docs />} />
        </Routes>
      </main>
      <OryneAI docked starters={docsStarters} />
    </>
  )
}
