'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Menu, X, ChevronDown, MessageCircle } from 'lucide-react'

const locations = [
  { key: 'tbilisi', href: '/tbilisi' },
  { key: 'tbilisiAirport', href: '/tbilisi-airport' },
  { key: 'batumi', href: '/batumi' },
  { key: 'batumiAirport', href: '/batumi-airport' },
  { key: 'kutaisi', href: '/kutaisi' },
  { key: 'kutaisiAirport', href: '/kutaisi-airport' },
] as const

export default function Header() {
  const t = useTranslations()
  const locale = useLocale()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [locationsOpen, setLocationsOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)

  const otherLocale = locale === 'en' ? 'ru' : 'en'

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex-shrink-0">
            <span className="text-2xl font-bold font-[family-name:var(--font-montserrat)] text-primary">
              WeRent
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              href={`/${locale}`}
              className="text-charcoal hover:text-primary transition-colors text-sm font-medium"
            >
              {t('nav.home')}
            </Link>

            {/* Locations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setLocationsOpen(true)}
              onMouseLeave={() => setLocationsOpen(false)}
            >
              <button className="flex items-center gap-1 text-charcoal hover:text-primary transition-colors text-sm font-medium">
                {t('nav.locations')}
                <ChevronDown className="w-4 h-4" />
              </button>
              {locationsOpen && (
                <div className="absolute top-full left-0 bg-white rounded-xl shadow-lg py-2 min-w-[180px] border border-gray-border">
                  {locations.map((loc) => (
                    <Link
                      key={loc.key}
                      href={`/${locale}${loc.href}`}
                      className="block px-4 py-2 text-sm text-charcoal hover:bg-gray-light hover:text-primary transition-colors"
                    >
                      {t(`locations.${loc.key}`)}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href={`/${locale}/faq`}
              className="text-charcoal hover:text-primary transition-colors text-sm font-medium"
            >
              {t('nav.faq')}
            </Link>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button className="flex items-center gap-1 text-charcoal hover:text-primary transition-colors text-sm font-medium">
                {t('nav.aboutUs')}
                <ChevronDown className="w-4 h-4" />
              </button>
              {aboutOpen && (
                <div className="absolute top-full left-0 bg-white rounded-xl shadow-lg py-2 min-w-[160px] border border-gray-border">
                  <Link
                    href={`/${locale}/about`}
                    className="block px-4 py-2 text-sm text-charcoal hover:bg-gray-light hover:text-primary transition-colors"
                  >
                    {t('nav.aboutUs')}
                  </Link>
                  <Link
                    href={`/${locale}/team`}
                    className="block px-4 py-2 text-sm text-charcoal hover:bg-gray-light hover:text-primary transition-colors"
                  >
                    {t('nav.team')}
                  </Link>
                  <Link
                    href={`/${locale}/why-us`}
                    className="block px-4 py-2 text-sm text-charcoal hover:bg-gray-light hover:text-primary transition-colors"
                  >
                    {t('nav.whyUs')}
                  </Link>
                </div>
              )}
            </div>

            <Link
              href={`/${locale}/blog`}
              className="text-charcoal hover:text-primary transition-colors text-sm font-medium"
            >
              {t('nav.blog')}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="text-charcoal hover:text-primary transition-colors text-sm font-medium"
            >
              {t('nav.contact')}
            </Link>
          </nav>

          {/* Right side: lang toggle + WhatsApp + mobile menu */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <Link
              href={`/${otherLocale}`}
              className="flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-primary transition-colors"
            >
              {otherLocale === 'ru' ? '🇷🇺 RU' : '🇬🇧 EN'}
            </Link>

            {/* WhatsApp */}
            <a
              href="https://wa.me/message/JJ3OXGCCTZF2F1"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 bg-green-500 text-white px-3 py-1.5 rounded-full text-sm font-medium hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-border px-4 py-4 space-y-3">
          <Link
            href={`/${locale}`}
            className="block text-charcoal text-sm font-medium"
            onClick={() => setMobileOpen(false)}
          >
            {t('nav.home')}
          </Link>
          {locations.map((loc) => (
            <Link
              key={loc.key}
              href={`/${locale}${loc.href}`}
              className="block text-charcoal text-sm pl-3"
              onClick={() => setMobileOpen(false)}
            >
              {t(`locations.${loc.key}`)}
            </Link>
          ))}
          <Link
            href={`/${locale}/faq`}
            className="block text-charcoal text-sm font-medium"
            onClick={() => setMobileOpen(false)}
          >
            {t('nav.faq')}
          </Link>
          <Link
            href={`/${locale}/about`}
            className="block text-charcoal text-sm font-medium"
            onClick={() => setMobileOpen(false)}
          >
            {t('nav.aboutUs')}
          </Link>
          <Link
            href={`/${locale}/team`}
            className="block text-charcoal text-sm pl-3"
            onClick={() => setMobileOpen(false)}
          >
            {t('nav.team')}
          </Link>
          <Link
            href={`/${locale}/why-us`}
            className="block text-charcoal text-sm pl-3"
            onClick={() => setMobileOpen(false)}
          >
            {t('nav.whyUs')}
          </Link>
          <Link
            href={`/${locale}/blog`}
            className="block text-charcoal text-sm font-medium"
            onClick={() => setMobileOpen(false)}
          >
            {t('nav.blog')}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="block text-charcoal text-sm font-medium"
            onClick={() => setMobileOpen(false)}
          >
            {t('nav.contact')}
          </Link>
          <a
            href="https://wa.me/message/JJ3OXGCCTZF2F1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-green-500 text-white px-3 py-2 rounded-full text-sm font-medium w-fit"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
