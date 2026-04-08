import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Plus, Home, Car, Wrench, Sparkles, LayoutDashboard, Tag } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const links = [
    { to: '/', label: 'Accueil' },
    { to: '/listings', label: 'Annonces' },
    { to: '/pricing', label: 'Tarifs' },
    { to: '/dashboard', label: 'Mon espace' },
  ]

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center" onClick={() => setOpen(false)}>
            <img
              src="/logo.png"
              alt="LocaDz"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === l.to
                    ? 'bg-blue-50 text-brand'
                    : 'text-gray-600 hover:text-brand hover:bg-gray-50'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/dashboard" className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-brand transition-colors">
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>
            <Link to="/dashboard/new" className="btn-primary flex items-center gap-2 text-sm py-2 px-4">
              <Plus className="w-4 h-4" />
              Publier
            </Link>
          </div>

          {/* Mobile right side */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              to="/dashboard/new"
              className="flex items-center gap-1 bg-brand text-white text-xs font-semibold px-3 py-2 rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" />
              Publier
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 active:bg-gray-200 transition-colors"
              aria-label="Menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-gray-100 pb-4 pt-2 space-y-0.5">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === l.to
                    ? 'bg-blue-50 text-brand'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-bottom">
        <div className="grid grid-cols-4 h-16">
          {[
            { to: '/', icon: Home, label: 'Accueil' },
            { to: '/listings', icon: Tag, label: 'Annonces' },
            { to: '/pricing', icon: Sparkles, label: 'Tarifs' },
            { to: '/dashboard', icon: LayoutDashboard, label: 'Mon espace' },
          ].map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={`flex flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors ${
                location.pathname === to
                  ? 'text-brand'
                  : 'text-gray-400 active:text-brand'
              }`}
            >
              <Icon className={`w-5 h-5 ${location.pathname === to ? 'stroke-[2.5]' : ''}`} />
              <span className="text-[10px]">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
