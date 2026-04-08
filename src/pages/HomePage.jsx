import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Home, Car, Wrench, Sparkles, ArrowRight, Shield, Users, TrendingUp } from 'lucide-react'
import { categories, listings, wilayas } from '../data/mockData'
import ListingCard from '../components/ListingCard'

const iconMap = { Home, Car, Wrench, Sparkles }

export default function HomePage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [wilaya, setWilaya] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (search) params.set('q', search)
    if (wilaya) params.set('wilaya', wilaya)
    navigate(`/listings?${params.toString()}`)
  }

  const featuredListings = listings.filter((l) => l.available).slice(0, 4)

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-brand-dark via-brand to-brand-light overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20 md:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 text-white text-xs sm:text-sm px-3 sm:px-4 py-1.5 rounded-full mb-4 sm:mb-6 backdrop-blur-sm">
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
            Disponible dans toute l'Algérie
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-3 sm:mb-5">
            Louez tout ce dont vous
            <br />
            <span className="text-amber-300">avez besoin en Algérie</span>
          </h1>

          <p className="text-blue-100 text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-6 sm:mb-10 px-2">
            Immobilier, véhicules, matériel ou événementiel — tout près de chez vous.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col gap-2">
              {/* Search input */}
              <div className="flex items-center gap-2 px-3 py-1">
                <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Que voulez-vous louer ?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="flex-1 py-2 text-gray-800 placeholder-gray-400 outline-none text-sm"
                />
              </div>
              {/* Wilaya + button row */}
              <div className="flex gap-2">
                <div className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-3 flex-1">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <select
                    value={wilaya}
                    onChange={(e) => setWilaya(e.target.value)}
                    className="flex-1 py-2.5 text-sm text-gray-600 outline-none bg-transparent"
                  >
                    <option value="">Wilaya</option>
                    {wilayas.map((w) => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn-primary flex items-center justify-center gap-1.5 text-sm py-2.5 px-5 rounded-xl shadow-none flex-shrink-0">
                  <Search className="w-4 h-4" />
                  <span>Chercher</span>
                </button>
              </div>
            </div>
          </form>

          {/* Stats */}
          <div className="flex justify-center gap-5 sm:gap-8 mt-8 sm:mt-12 text-white/80 text-sm">
            {[
              { label: '500+', sub: 'Annonces' },
              { label: '48', sub: 'Wilayas' },
              { label: '1 200+', sub: 'Loueurs' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-black text-white text-xl sm:text-2xl">{s.label}</div>
                <div className="text-xs text-blue-200">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
        <div className="flex items-center justify-between mb-5 sm:mb-8">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-900">Catégories</h2>
          <button onClick={() => navigate('/listings')} className="text-brand text-sm font-medium flex items-center gap-1">
            Tout voir <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon]
            return (
              <button
                key={cat.id}
                onClick={() => navigate(`/listings?category=${cat.id}`)}
                className="group p-4 sm:p-6 bg-white rounded-2xl border border-gray-100 active:scale-95 hover:border-brand hover:shadow-lg transition-all duration-150 text-center"
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 ${cat.color} rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4`}>
                  {Icon && <Icon className="w-6 h-6 sm:w-7 sm:h-7" />}
                </div>
                <h3 className="font-semibold text-gray-800 text-sm sm:text-base">{cat.label}</h3>
                <p className="text-xs text-gray-400 mt-0.5 hidden sm:block">{cat.description}</p>
              </button>
            )
          })}
        </div>
      </section>

      {/* ── FEATURED LISTINGS ───────────────────────────────── */}
      <section className="bg-gray-50 py-8 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-5 sm:mb-8">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900">Annonces en vedette</h2>
              <p className="text-gray-500 text-xs sm:text-sm mt-0.5">Sélectionnées pour vous</p>
            </div>
            <button
              onClick={() => navigate('/listings')}
              className="flex items-center gap-1 text-brand font-medium text-sm"
            >
              Voir tout <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile: horizontal scroll; tablet+: grid */}
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible sm:pb-0">
            {featuredListings.map((listing) => (
              <div key={listing.id} className="min-w-[72vw] sm:min-w-0 snap-start">
                <ListingCard listing={listing} />
              </div>
            ))}
          </div>

          <div className="text-center mt-6 sm:hidden">
            <button onClick={() => navigate('/listings')} className="btn-outline text-sm w-full">
              Voir toutes les annonces
            </button>
          </div>
        </div>
      </section>

      {/* ── WHY LOCADZ ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
        <h2 className="text-lg sm:text-2xl font-bold text-gray-900 text-center mb-6 sm:mb-10">Pourquoi LocaDz ?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {[
            { Icon: Shield, title: 'Loueurs Vérifiés', desc: 'Chaque loueur est vérifié pour garantir votre sécurité.' },
            { Icon: Users, title: 'Contact Direct WhatsApp', desc: 'Concluez rapidement sans intermédiaire.' },
            { Icon: TrendingUp, title: 'Prix en DZD', desc: 'Tarifs transparents adaptés au marché algérien.' },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="flex sm:flex-col items-start sm:items-center gap-4 sm:text-center p-4 sm:p-6 bg-white rounded-2xl border border-gray-100">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-6 h-6 text-brand" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">{title}</h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA LOUEUR ──────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-brand-dark to-brand mx-4 sm:mx-6 lg:mx-auto max-w-7xl rounded-3xl mb-8 sm:mb-14 p-6 sm:p-8 md:p-14 text-white text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">Vous avez quelque chose à louer ?</h2>
        <p className="text-blue-200 text-sm sm:text-base mb-6 sm:mb-8 max-w-md mx-auto">Rejoignez plus de 1 200 loueurs et monétisez vos biens dès aujourd'hui.</p>
        <div className="flex flex-col gap-3">
          <button onClick={() => navigate('/dashboard/new')} className="bg-white text-brand font-semibold px-6 py-3 rounded-xl active:scale-95 transition-all shadow-lg text-sm sm:text-base">
            Publier une annonce gratuite
          </button>
          <button onClick={() => navigate('/pricing')} className="border-2 border-white/40 text-white font-semibold px-6 py-3 rounded-xl active:scale-95 transition-all text-sm sm:text-base">
            Voir les tarifs
          </button>
        </div>
      </section>
    </div>
  )
}
