import { Route, Routes } from 'react-router-dom'
import { Nav } from './components/Nav'
import { Home } from './pages/Home'
import { KanaTrainer } from './pages/KanaTrainer'
import { VocabFlashcards } from './pages/VocabFlashcards'
import { Grammar } from './pages/Grammar'

function App() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kana" element={<KanaTrainer />} />
        <Route path="/vocabulary" element={<VocabFlashcards />} />
        <Route path="/grammar" element={<Grammar />} />
      </Routes>
    </div>
  )
}

export default App
