import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ListingsPage from './pages/ListingsPage'
import ListingDetailPage from './pages/ListingDetailPage'
import PricingPage from './pages/PricingPage'
import DashboardPage from './pages/DashboardPage'
import NewListingPage from './pages/NewListingPage'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mobile-pb">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/listing/:id" element={<ListingDetailPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/new" element={<NewListingPage />} />
          <Route path="/dashboard/edit/:id" element={<NewListingPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
