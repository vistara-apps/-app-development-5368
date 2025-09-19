import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import TutorialsPage from './pages/TutorialsPage'
import ProductsPage from './pages/ProductsPage'
import KitsPage from './pages/KitsPage'
import ProgressPage from './pages/ProgressPage'
import TutorialDetailPage from './pages/TutorialDetailPage'

function App() {
  return (
    <AppProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tutorials" element={<TutorialsPage />} />
          <Route path="/tutorials/:id" element={<TutorialDetailPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/kits" element={<KitsPage />} />
          <Route path="/progress" element={<ProgressPage />} />
        </Routes>
      </Layout>
    </AppProvider>
  )
}

export default App