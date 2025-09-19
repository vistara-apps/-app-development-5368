import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import OnboardingPage from './pages/OnboardingPage'
import TutorialsPage from './pages/TutorialsPage'
import TutorialDetailPage from './pages/TutorialDetailPage'
import ProductsPage from './pages/ProductsPage'
import KitsPage from './pages/KitsPage'
import ProgressPage from './pages/ProgressPage'
import { UserProvider } from './context/UserContext'

function App() {
  return (
    <UserProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/tutorials" element={<TutorialsPage />} />
          <Route path="/tutorials/:id" element={<TutorialDetailPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/kits" element={<KitsPage />} />
          <Route path="/progress" element={<ProgressPage />} />
        </Routes>
      </AppShell>
    </UserProvider>
  )
}

export default App