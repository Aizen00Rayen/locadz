import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Plus, Eye, Edit, Trash2, TrendingUp, Package,
  CheckCircle, XCircle, Bell, BarChart3, Star
} from 'lucide-react'
import { listings, categories } from '../data/mockData'

const myListings = listings.slice(0, 4)

export default function DashboardPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('listings')

  const stats = [
    { label: 'Actives', value: myListings.filter(l => l.available).length, icon: Package, color: 'bg-blue-50 text-brand' },
    { label: 'Vues', value: '348', icon: Eye, color: 'bg-purple-50 text-purple-600' },
    { label: 'Contacts', value: '27', icon: Bell, color: 'bg-amber-50 text-amber-600' },
    { label: 'Note', value: '4.8★', icon: Star, color: 'bg-green-50 text-green-600' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 sm:mb-8">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Mon espace</h1>
          <p className="text-gray-500 text-sm mt-0.5">Bienvenue, Karim B.</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/new')}
          className="btn-primary flex items-center gap-2 text-sm py-2.5 px-4"
        >
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>

      {/* Stats — 2x2 on mobile */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-8">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-4">
              <div className={`w-9 h-9 ${s.color} rounded-xl flex items-center justify-center mb-2`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">{s.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            </div>
          )
        })}
      </div>

      {/* Subscription Banner */}
      <div className="bg-gradient-to-r from-brand-dark to-brand rounded-2xl p-4 sm:p-5 mb-5 sm:mb-8 text-white">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-blue-200 uppercase tracking-wide mb-1">Plan : Basique</div>
            <p className="font-semibold text-sm sm:text-base">Passez au Pro pour ×2 visibilité</p>
            <p className="text-blue-200 text-xs mt-0.5">2 490 DZD / mois</p>
          </div>
          <button
            onClick={() => navigate('/pricing')}
            className="flex-shrink-0 bg-white text-brand font-semibold px-4 py-2 rounded-xl text-xs sm:text-sm active:scale-95 transition-transform shadow-md"
          >
            Upgrader
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-5">
        {[
          { id: 'listings', label: 'Mes annonces' },
          { id: 'stats', label: 'Statistiques' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${activeTab === t.id ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Listings Tab */}
      {activeTab === 'listings' && (
        <div className="space-y-2.5 sm:space-y-3">
          {myListings.map((listing) => {
            const cat = categories.find((c) => c.id === listing.category)
            return (
              <div key={listing.id} className="bg-white rounded-2xl border border-gray-100 p-3 sm:p-4 flex items-center gap-3">
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-xl flex-shrink-0"
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-xs sm:text-sm truncate">{listing.title}</h3>
                  <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                    {cat && <span className={`badge text-xs py-0.5 ${cat.color}`}>{cat.label}</span>}
                    <span className={`badge text-xs py-0.5 ${listing.available ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                      {listing.available ? <><CheckCircle className="w-3 h-3" /> Active</> : <><XCircle className="w-3 h-3" /> Inactive</>}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{listing.price.toLocaleString('fr-DZ')} DZD/j</p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Link to={`/listing/${listing.id}`} className="p-2 rounded-lg text-gray-400 hover:text-brand hover:bg-blue-50 active:bg-blue-100 transition-colors">
                    <Eye className="w-4 h-4" />
                  </Link>
                  <button onClick={() => navigate(`/dashboard/edit/${listing.id}`)} className="p-2 rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 active:bg-amber-100 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 active:bg-red-100 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })}

          <button
            onClick={() => navigate('/dashboard/new')}
            className="w-full border-2 border-dashed border-gray-200 rounded-2xl p-5 text-center text-gray-400 hover:border-brand hover:text-brand active:scale-[0.99] transition-all"
          >
            <Plus className="w-5 h-5 mx-auto mb-1.5" />
            <span className="text-sm font-medium">Ajouter une annonce</span>
          </button>
        </div>
      )}

      {/* Stats Tab */}
      {activeTab === 'stats' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-8">
          <div className="flex items-center gap-2 mb-5">
            <BarChart3 className="w-5 h-5 text-brand" />
            <h2 className="font-semibold text-gray-900">Performance</h2>
          </div>

          <div className="space-y-4">
            {myListings.map((listing, i) => {
              const views = [148, 94, 67, 38][i]
              const pct = Math.round((views / 200) * 100)
              return (
                <div key={listing.id}>
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                    <span className="text-gray-700 truncate max-w-[60vw] sm:max-w-xs">{listing.title}</span>
                    <span className="text-gray-500 ml-2 flex-shrink-0">{views} vues</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand to-brand-light rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-6 p-3 sm:p-4 bg-blue-50 rounded-xl">
            <div className="flex items-start gap-2.5">
              <TrendingUp className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs sm:text-sm font-semibold text-gray-900">Conseil LocaDz</p>
                <p className="text-xs text-gray-500 mt-0.5">Les annonces avec photos reçoivent 3× plus de contacts. Ajoutez plus de photos pour booster votre visibilité.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
