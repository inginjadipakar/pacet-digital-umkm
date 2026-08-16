import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HomeHub } from '@/pages/HomeHub'
import { JamurPage } from '@/pages/JamurPage'
import { KripikPage } from '@/pages/KripikPage'
import { PeternakanPage } from '@/pages/PeternakanPage'

export const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeHub />} />
        <Route path="/jamur" element={<JamurPage />} />
        <Route path="/kripik" element={<KripikPage />} />
        <Route path="/peternakan" element={<PeternakanPage />} />
      </Routes>
    </Router>
  )
}

export default App
