import React from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  MapPin, Star, CheckCircle, XCircle, ArrowLeft,
  MessageCircle, Phone, Shield, ChevronRight, Tag
} from 'lucide-react'
import { listings, categories } from '../data/mockData'

export default function ListingDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const listing = listings.find((l) => l.id === parseInt(id))

  if (!listing) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg">Annonce introuvable.</p>
        <button onClick={() => navigate('/listings')} className="btn-primary mt-4">Retour aux annonces</button>
      </div>
    )
  }

  const category = categories.find((c) => c.id === listing.category)
  const whatsappMsg = encodeURIComponent(
    `Bonjour, je suis intéressé(e) par votre annonce "${listing.title}" sur LocaDz (${listing.price.toLocaleString('fr-DZ')} DZD/jour). Est-elle disponible ?`
  )
  const whatsappUrl = `https://wa.me/213${listing.owner.phone.replace(/^0/, '')}?text=${whatsappMsg}`
  const related = listings.filter((l) => l.category === listing.category && l.id !== listing.id).slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
      {/* Breadcrumb — hidden on mobile */}
      <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-brand transition-colors">Accueil</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/listings" className="hover:text-brand transition-colors">Annonces</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-800 truncate">{listing.title}</span>
      </div>

      {/* Mobile back button */}
      <button onClick={() => navigate(-1)} className="flex sm:hidden items-center gap-1.5 text-brand text-sm font-medium mb-4">
        <ArrowLeft className="w-4 h-4" /> Retour
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Left */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden -mx-4 sm:mx-0">
            <img
              src={listing.image}
              alt={listing.title}
              className="w-full h-56 sm:h-72 md:h-96 object-cover"
            />
            <div className={`absolute top-3 left-3 badge ${listing.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
              {listing.available
                ? <><CheckCircle className="w-4 h-4" /> Disponible</>
                : <><XCircle className="w-4 h-4" /> Indisponible</>
              }
            </div>
            {category && (
              <div className={`absolute top-3 right-3 badge ${category.color}`}>
                <Tag className="w-3.5 h-3.5" /> {category.label}
              </div>
            )}
          </div>

          {/* Title + Price */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{listing.title}</h1>
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              {listing.commune}, Wilaya de {listing.wilaya}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-brand">{listing.price.toLocaleString('fr-DZ')} DZD</span>
              <span className="text-gray-400 text-sm">/ jour</span>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
            <h2 className="font-semibold text-gray-900 mb-2 sm:mb-3">Description</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{listing.description}</p>
          </div>

          {/* Features */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
            <h2 className="font-semibold text-gray-900 mb-3 sm:mb-4">Caractéristiques</h2>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {listing.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* Owner — shown in flow on mobile (before sticky card disappears) */}
          <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 lg:hidden">
            <OwnerCard listing={listing} whatsappUrl={whatsappUrl} />
          </div>
        </div>

        {/* Right — sticky on desktop only */}
        <div className="hidden lg:block">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-20">
            <OwnerCard listing={listing} whatsappUrl={whatsappUrl} />
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-10 sm:mt-14">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Annonces similaires</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
            {related.map((l) => (
              <Link key={l.id} to={`/listing/${l.id}`} className="card group block min-w-[72vw] sm:min-w-0 snap-start active:scale-[0.98] transition-transform">
                <img src={l.image} alt={l.title} className="w-full h-36 sm:h-44 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                <div className="p-3 sm:p-4">
                  <h3 className="font-semibold text-gray-900 text-sm group-hover:text-brand transition-colors line-clamp-1">{l.title}</h3>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-brand font-bold text-sm">{l.price.toLocaleString('fr-DZ')} DZD/j</span>
                    <div className="flex items-center gap-1 text-gray-500 text-xs">
                      <MapPin className="w-3 h-3" /> {l.wilaya}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Back button — desktop */}
      <button onClick={() => navigate(-1)} className="hidden sm:flex items-center gap-2 text-gray-500 hover:text-brand text-sm mt-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Retour aux annonces
      </button>
    </div>
  )
}

function OwnerCard({ listing, whatsappUrl }) {
  return (
    <>
      <h2 className="font-semibold text-gray-900 mb-4">Profil du loueur</h2>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand-light rounded-2xl flex items-center justify-center text-white text-lg font-bold flex-shrink-0">
          {listing.owner.name.charAt(0)}
        </div>
        <div>
          <div className="font-semibold text-gray-900 text-sm">{listing.owner.name}</div>
          <div className="flex items-center gap-1 text-amber-500 text-xs mt-0.5">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span className="font-medium">{listing.owner.rating}</span>
            <span className="text-gray-400">({listing.owner.reviews} avis)</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-green-600 mt-0.5">
            <Shield className="w-3 h-3" /> Loueur vérifié
          </div>
        </div>
      </div>

      {/* Price summary */}
      <div className="bg-blue-50 rounded-xl p-3 sm:p-4 mb-4">
        {[
          { label: 'Prix / jour', value: listing.price },
          { label: 'Prix / semaine', value: listing.price * 7 },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between text-xs sm:text-sm mb-1">
            <span className="text-gray-600">{label}</span>
            <span className="font-semibold text-gray-900">{value.toLocaleString('fr-DZ')} DZD</span>
          </div>
        ))}
        <div className="border-t border-blue-100 mt-2 pt-2 flex justify-between text-xs sm:text-sm">
          <span className="text-gray-600">Prix / mois</span>
          <span className="font-semibold text-brand">{(listing.price * 30).toLocaleString('fr-DZ')} DZD</span>
        </div>
      </div>

      {listing.available ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2.5 bg-green-500 hover:bg-green-600 active:scale-95 text-white font-semibold py-3.5 rounded-xl transition-all text-sm mb-3 shadow-md"
        >
          <MessageCircle className="w-5 h-5" />
          Contacter sur WhatsApp
        </a>
      ) : (
        <div className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-400 font-semibold py-3.5 rounded-xl text-sm mb-3 cursor-not-allowed">
          <XCircle className="w-5 h-5" /> Actuellement indisponible
        </div>
      )}

      <a
        href={`tel:${listing.owner.phone}`}
        className="w-full flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 hover:border-brand hover:text-brand active:scale-95 font-medium py-3 rounded-xl transition-all text-sm"
      >
        <Phone className="w-4 h-4" /> Appeler le loueur
      </a>

      <p className="text-xs text-gray-400 text-center mt-3">
        Transactions directement entre loueur et locataire.
      </p>
    </>
  )
}
