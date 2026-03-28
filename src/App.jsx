import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing1 from './pages/Landing1'
import Landing2 from './pages/Landing2'
import Landing3 from './pages/Landing3'
import Landing4 from './pages/Landing4'
import Landing5 from './pages/Landing5'
import Landing6 from './pages/Landing6'
import Landing7 from './pages/Landing7'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/1" replace />} />
          <Route path="/1" element={<Landing1 />} />
          <Route path="/2" element={<Landing2 />} />
          <Route path="/3" element={<Landing3 />} />
          <Route path="/4" element={<Landing4 />} />
          <Route path="/5" element={<Landing5 />} />
          <Route path="/6" element={<Landing6 />} />
          <Route path="/7" element={<Landing7 />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App