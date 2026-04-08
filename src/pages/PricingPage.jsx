import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Zap, Star, Crown } from 'lucide-react'
import { pricingPlans } from '../data/mockData'

const planIcons = { Basique: Zap, Pro: Star, Premium: Crown }

export default function PricingPage() {
  const navigate = useNavigate()
  const [billing, setBilling] = useState('monthly')
  const discount = 0.2

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-brand text-xs sm:text-sm px-3 sm:px-4 py-1.5 rounded-full mb-3 sm:mb-4 font-medium">
          <Star className="w-3.5 h-3.5" />
          Devenez loueur professionnel
        </div>
        <h1 className="text-2xl sm:text-3xl sm:text-4xl font-black text-gray-900 mb-2 sm:mb-3">Choisissez votre plan</h1>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          Publiez vos annonces et obtenez une visibilité maximale sur toute l'Algérie.
        </p>

        {/* Billing toggle */}
        <div className="inline-flex items-center gap-1 bg-gray-100 p-1 rounded-xl mt-5 sm:mt-8">
          <button
            onClick={() => setBilling('monthly')}
            className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${billing === 'monthly' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
          >
            Mensuel
          </button>
          <button
            onClick={() => setBilling('yearly')}
            className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${billing === 'yearly' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
          >
            Annuel
            <span className="bg-green-100 text-green-700 text-xs px-1.5 py-0.5 rounded-full font-semibold">-20%</span>
          </button>
        </div>
      </div>

      {/* Plans — stacked on mobile, side-by-side on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
        {pricingPlans.map((plan) => {
          const Icon = planIcons[plan.name]
          const isPopular = plan.name === 'Pro'
          const isPremium = plan.name === 'Premium'
          const price = billing === 'yearly' ? Math.round(plan.price * (1 - discount)) : plan.price
          const isColored = isPopular || isPremium

          return (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl border-2 overflow-hidden transition-transform active:scale-[0.99] hover:-translate-y-1 duration-200 ${plan.color} ${isPopular ? 'shadow-xl shadow-blue-100' : 'shadow-sm'}`}
            >
              {plan.badge && (
                <div className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full ${isPopular ? 'bg-brand text-white' : 'bg-amber-400 text-white'}`}>
                  {plan.badge}
                </div>
              )}

              <div className={`${plan.headerColor} p-5 sm:p-6 ${isColored ? 'text-white' : 'text-gray-800'}`}>
                <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center mb-3 sm:mb-4 ${isColored ? 'bg-white/20' : 'bg-blue-50'}`}>
                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isColored ? 'text-white' : 'text-brand'}`} />
                </div>
                <h2 className="text-lg sm:text-xl font-bold mb-1">{plan.name}</h2>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-black">{price.toLocaleString('fr-DZ')}</span>
                  <span className={`text-xs sm:text-sm ${isColored ? 'text-white/70' : 'text-gray-500'}`}>DZD/{plan.period}</span>
                </div>
                {billing === 'yearly' && (
                  <p className={`text-xs mt-1 ${isColored ? 'text-white/60' : 'text-gray-400'}`}>Économisez 20% / an</p>
                )}
              </div>

              <div className="flex-1 bg-white p-5 sm:p-6">
                <ul className="space-y-2.5 sm:space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-green-600" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate('/dashboard')}
                  className={`w-full mt-6 sm:mt-8 py-3 rounded-xl font-semibold text-sm transition-all active:scale-95 ${
                    isPopular
                      ? 'bg-brand text-white hover:bg-brand-dark shadow-md'
                      : isPremium
                      ? 'bg-amber-500 text-white hover:bg-amber-600 shadow-md'
                      : 'border-2 border-gray-200 text-gray-700 hover:border-brand hover:text-brand'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* FAQ */}
      <div className="mt-12 sm:mt-16 bg-gray-50 rounded-3xl p-5 sm:p-8 md:p-12">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 text-center mb-5 sm:mb-8">Questions fréquentes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 max-w-3xl mx-auto">
          {[
            { q: 'Puis-je changer de plan à tout moment ?', a: 'Oui, vous pouvez upgrader ou downgrader votre abonnement à tout moment depuis votre espace loueur.' },
            { q: 'Quels modes de paiement ?', a: 'Nous acceptons CCP, Baridimob, et paiement en espèces dans nos points de vente partenaires.' },
            { q: "Y a-t-il une période d'essai ?", a: "Le plan Basique est disponible gratuitement pendant 30 jours pour tout nouveau loueur inscrit." },
            { q: 'Comment contacter le support ?', a: "Notre équipe est disponible par WhatsApp et email 7j/7 pour les abonnés Pro et Premium." },
          ].map((item) => (
            <div key={item.q} className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100">
              <h3 className="font-semibold text-gray-900 text-xs sm:text-sm mb-1.5">{item.q}</h3>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
