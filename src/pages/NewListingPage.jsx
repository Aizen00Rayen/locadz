import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, MapPin, Tag, DollarSign, FileText, CheckCircle } from 'lucide-react'
import { categories, wilayas } from '../data/mockData'

export default function NewListingPage() {
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    title: '', category: '', wilaya: '', commune: '',
    price: '', description: '', available: true,
  })

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Annonce publiée !</h2>
        <p className="text-gray-500 mb-8">Votre annonce "{form.title}" a été soumise avec succès et sera visible après validation.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate('/dashboard')} className="btn-primary text-sm">Retour au dashboard</button>
          <button onClick={() => { setSubmitted(false); setForm({ title:'',category:'',wilaya:'',commune:'',price:'',description:'',available:true }) }} className="btn-outline text-sm">Nouvelle annonce</button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Publier une annonce</h1>
        <p className="text-gray-500 mt-1">Remplissez les informations ci-dessous pour mettre votre bien en location.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <FileText className="w-4 h-4 inline mr-1.5 text-brand" />
            Titre de l'annonce *
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={set('title')}
            placeholder="Ex: Appartement F3 meublé, Renault Clio 5..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100 transition-colors"
          />
        </div>

        {/* Category + Price */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <Tag className="w-4 h-4 inline mr-1.5 text-brand" />
              Catégorie *
            </label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, category: c.id }))}
                  className={`p-3 rounded-xl border text-sm font-medium text-left transition-all ${
                    form.category === c.id ? 'border-brand bg-blue-50 text-brand' : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {c.label}
                  <span className="block text-xs font-normal text-gray-400 mt-0.5">{c.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <DollarSign className="w-4 h-4 inline mr-1.5 text-brand" />
              Prix par jour (DZD) *
            </label>
            <div className="relative">
              <input
                type="number"
                required
                min="0"
                value={form.price}
                onChange={set('price')}
                placeholder="Ex: 3500"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100 transition-colors pr-16"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">DZD</span>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-brand" />
            Localisation *
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Wilaya</label>
              <select
                required
                value={form.wilaya}
                onChange={set('wilaya')}
                className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100 bg-white transition-colors"
              >
                <option value="">Sélectionner</option>
                {wilayas.map((w) => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Commune</label>
              <input
                type="text"
                required
                value={form.commune}
                onChange={set('commune')}
                placeholder="Ex: Hydra, Sidi Yahia..."
                className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={set('description')}
            placeholder="Décrivez votre bien en détail : état, caractéristiques, conditions de location..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100 resize-none transition-colors"
          />
        </div>

        {/* Photo upload placeholder */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">Photos</label>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-brand transition-colors cursor-pointer group">
            <Upload className="w-8 h-8 text-gray-300 group-hover:text-brand mx-auto mb-2 transition-colors" />
            <p className="text-sm text-gray-500">Glissez vos photos ici ou <span className="text-brand font-medium">parcourir</span></p>
            <p className="text-xs text-gray-400 mt-1">PNG, JPG jusqu'à 5MB — max. 3 photos (Plan Basique)</p>
          </div>
        </div>

        {/* Availability */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.available}
              onChange={(e) => setForm((f) => ({ ...f, available: e.target.checked }))}
              className="w-5 h-5 accent-brand rounded"
            />
            <div>
              <span className="text-sm font-semibold text-gray-700">Marquer comme disponible</span>
              <p className="text-xs text-gray-400 mt-0.5">Votre annonce sera visible et recevra des contacts dès la publication.</p>
            </div>
          </label>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="flex-1 border-2 border-gray-200 text-gray-600 py-3 rounded-xl text-sm font-medium hover:border-gray-300 transition-colors"
          >
            Annuler
          </button>
          <button type="submit" className="flex-1 btn-primary py-3 rounded-xl text-sm">
            Publier l'annonce
          </button>
        </div>
      </form>
    </div>
  )
}
