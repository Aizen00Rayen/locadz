import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, MapPin, SlidersHorizontal, X } from 'lucide-react'
import { listings, categories, wilayas } from '../data/mockData'
import ListingCard from '../components/ListingCard'

export default function ListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('q') || '')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [selectedWilaya, setSelectedWilaya] = useState(searchParams.get('wilaya') || '')
  const [showFilters, setShowFilters] = useState(false)
  const [onlyAvailable, setOnlyAvailable] = useState(false)

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      const matchSearch = !search || l.title.toLowerCase().includes(search.toLowerCase())
      const matchCat = !selectedCategory || l.category === selectedCategory
      const matchWilaya = !selectedWilaya || l.wilaya === selectedWilaya
      const matchAvail = !onlyAvailable || l.available
      return matchSearch && matchCat && matchWilaya && matchAvail
    })
  }, [search, selectedCategory, selectedWilaya, onlyAvailable])

  const clearFilters = () => {
    setSearch('')
    setSelectedCategory('')
    setSelectedWilaya('')
    setOnlyAvailable(false)
    setSearchParams({})
  }

  const hasFilters = search || selectedCategory || selectedWilaya || onlyAvailable

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-8">
      <div className="mb-5 sm:mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Toutes les annonces</h1>
        <p className="text-gray-500 text-sm mt-0.5">{filtered.length} résultat{filtered.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Search bar */}
      <div className="bg-white rounded-2xl border border-gray-200 p-3 mb-4 space-y-2">
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400"
            />
            {search && (
              <button onClick={() => setSearch('')} className="text-gray-400">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium transition-colors flex-shrink-0 ${
              showFilters || hasFilters ? 'bg-brand text-white border-brand' : 'border-gray-200 text-gray-600'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filtres</span>
            {hasFilters && <span className="w-2 h-2 bg-amber-400 rounded-full sm:hidden" />}
          </button>
        </div>

        <div className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-3 py-2">
          <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <select
            value={selectedWilaya}
            onChange={(e) => setSelectedWilaya(e.target.value)}
            className="flex-1 text-sm outline-none text-gray-600 bg-transparent"
          >
            <option value="">Toutes les wilayas</option>
            {wilayas.map((w) => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>
      </div>

      {/* Extended filters */}
      {showFilters && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Catégorie</p>
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${!selectedCategory ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              Toutes
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedCategory === c.id ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="w-4 h-4 accent-brand rounded"
            />
            <span className="text-sm text-gray-600">Disponibles uniquement</span>
          </label>
        </div>
      )}

      {/* Active filter chips */}
      {hasFilters && (
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {search && <span className="badge bg-blue-50 text-blue-700 text-xs">"{search}" <button onClick={() => setSearch('')} className="ml-1"><X className="w-3 h-3 inline" /></button></span>}
          {selectedCategory && <span className="badge bg-blue-50 text-blue-700 text-xs">{categories.find(c=>c.id===selectedCategory)?.label} <button onClick={() => setSelectedCategory('')} className="ml-1"><X className="w-3 h-3 inline" /></button></span>}
          {selectedWilaya && <span className="badge bg-blue-50 text-blue-700 text-xs">{selectedWilaya} <button onClick={() => setSelectedWilaya('')} className="ml-1"><X className="w-3 h-3 inline" /></button></span>}
          {onlyAvailable && <span className="badge bg-green-50 text-green-700 text-xs">Disponibles <button onClick={() => setOnlyAvailable(false)} className="ml-1"><X className="w-3 h-3 inline" /></button></span>}
          <button onClick={clearFilters} className="text-xs text-red-500 underline">Effacer</button>
        </div>
      )}

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
          {filtered.map((l) => <ListingCard key={l.id} listing={l} />)}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Search className="w-6 h-6 text-gray-400" />
          </div>
          <p className="text-gray-500 font-medium text-sm">Aucune annonce trouvée</p>
          <p className="text-gray-400 text-xs mt-1">Modifiez vos critères de recherche</p>
          <button onClick={clearFilters} className="btn-outline text-sm mt-4">Réinitialiser</button>
        </div>
      )}
    </div>
  )
}
