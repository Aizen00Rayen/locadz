import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Star, CheckCircle, XCircle } from 'lucide-react'
import { categories } from '../data/mockData'

export default function ListingCard({ listing }) {
  const category = categories.find((c) => c.id === listing.category)

  return (
    <Link to={`/listing/${listing.id}`} className="card group block active:scale-[0.98] transition-transform">
      {/* Image */}
      <div className="relative overflow-hidden h-44 sm:h-48">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className={`absolute top-2.5 left-2.5 badge text-xs ${listing.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
          {listing.available
            ? <><CheckCircle className="w-3 h-3" /> Dispo</>
            : <><XCircle className="w-3 h-3" /> Indispo</>
          }
        </div>
        {category && (
          <div className={`absolute top-2.5 right-2.5 badge text-xs ${category.color} bg-opacity-95`}>
            {category.label}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4">
        <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1 group-hover:text-brand transition-colors line-clamp-1">
          {listing.title}
        </h3>

        <div className="flex items-center gap-1 text-gray-500 text-xs mb-2.5">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{listing.commune}, {listing.wilaya}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-base font-bold text-brand">
              {listing.price.toLocaleString('fr-DZ')}
            </span>
            <span className="text-xs text-gray-400 ml-0.5">DZD/j</span>
          </div>
          <div className="flex items-center gap-0.5 text-amber-500 text-xs">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span className="font-medium">{listing.owner.rating}</span>
            <span className="text-gray-400">({listing.owner.reviews})</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
