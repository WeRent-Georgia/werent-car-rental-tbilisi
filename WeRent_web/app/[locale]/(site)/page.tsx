import { useTranslations } from 'next-intl'
import { Car, Shield, Banknote, Headphones } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const t = useTranslations()

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold font-[family-name:var(--font-montserrat)] text-charcoal mb-4">
              {t('hero.title', { city: 'Tbilisi', price: '27' })}
            </h1>
            <p className="text-gray-secondary text-lg mb-8">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                  {t('search.pickUp')}
                </label>
                <select className="w-full border border-gray-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-focus-blue transition-colors">
                  <option>{t('locations.tbilisi')}</option>
                  <option>{t('locations.tbilisiAirport')}</option>
                  <option>{t('locations.batumi')}</option>
                  <option>{t('locations.batumiAirport')}</option>
                  <option>{t('locations.kutaisi')}</option>
                  <option>{t('locations.kutaisiAirport')}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                  {t('search.return')}
                </label>
                <select className="w-full border border-gray-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-focus-blue transition-colors">
                  <option>{t('locations.tbilisi')}</option>
                  <option>{t('locations.tbilisiAirport')}</option>
                  <option>{t('locations.batumi')}</option>
                  <option>{t('locations.batumiAirport')}</option>
                  <option>{t('locations.kutaisi')}</option>
                  <option>{t('locations.kutaisiAirport')}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                  {t('search.dateRange')}
                </label>
                <input
                  type="text"
                  placeholder="Select dates"
                  className="w-full border border-gray-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-focus-blue transition-colors"
                  readOnly
                />
              </div>
              <div className="flex items-end">
                <button className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-lg">
                  {t('search.search')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-montserrat)] text-charcoal text-center mb-12">
            {t('whyChoose.title')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Car className="w-8 h-8" />}
              title={t('whyChoose.carsForEveryTrip')}
              description={t('whyChoose.carsForEveryTripDesc')}
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title={t('whyChoose.fullyCovered')}
              description={t('whyChoose.fullyCoveredDesc')}
            />
            <FeatureCard
              icon={<Banknote className="w-8 h-8" />}
              title={t('whyChoose.zeroDeposit')}
              description={t('whyChoose.zeroDepositDesc')}
            />
            <FeatureCard
              icon={<Headphones className="w-8 h-8" />}
              title={t('whyChoose.support')}
              description={t('whyChoose.supportDesc')}
            />
          </div>
        </div>
      </section>

      {/* Most Popular Cars — placeholder until DB connected */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-montserrat)] text-charcoal text-center mb-12">
            {t('popularCars.title', { city: 'Tbilisi' })}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Car cards will be populated from Supabase */}
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all p-4"
              >
                <div className="bg-gray-100 rounded-xl h-40 mb-4 flex items-center justify-center text-gray-400">
                  <Car className="w-12 h-12" />
                </div>
                <h3 className="font-semibold text-charcoal mb-1">Car Model</h3>
                <p className="text-sm text-gray-secondary mb-3">2023 • Auto • 5 seats</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-primary">€XX</span>
                  <span className="text-sm text-gray-secondary">{t('common.perDay')}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/en/cars"
              className="inline-block bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-8 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              {t('common.bookNow')}
            </Link>
          </div>
        </div>
      </section>

      {/* Why Rent Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-montserrat)] text-charcoal text-center mb-12">
            {t('whyRent.title')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Car className="w-8 h-8" />}
              title="Flexible Pickup & Dropoff"
              description="Free delivery to major cities and airports across Georgia"
            />
            <FeatureCard
              icon={<Banknote className="w-8 h-8" />}
              title="Transparent Pricing"
              description="No hidden fees, no surprises. What you see is what you pay."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Comprehensive Insurance"
              description="Every rental includes full Casco insurance coverage"
            />
            <FeatureCard
              icon={<Headphones className="w-8 h-8" />}
              title="24/7 Multilingual Support"
              description="Round-the-clock assistance in English and Russian"
            />
          </div>
        </div>
      </section>

      {/* Testimonials — placeholder */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-montserrat)] text-charcoal text-center mb-12">
            {t('testimonials.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-secondary text-sm mb-4">
                  &ldquo;Great service and excellent car quality. Will definitely rent again!&rdquo;
                </p>
                <p className="text-charcoal font-semibold text-sm">Customer {i}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section — placeholder */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-montserrat)] text-charcoal text-center mb-12">
            {t('faqSection.title')}
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {/* FAQ items will be populated from CMS/DB */}
            <div className="bg-white rounded-xl shadow-sm p-5">
              <p className="font-semibold text-charcoal">FAQ questions will appear here</p>
            </div>
          </div>
        </div>
      </section>

      {/* Other Locations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-montserrat)] text-charcoal text-center mb-8">
            {t('otherLocations.title')}
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['tbilisi', 'batumi', 'kutaisi', 'tbilisiAirport', 'batumiAirport', 'kutaisiAirport'].map(
              (loc) => (
                <Link
                  key={loc}
                  href={`/en/${loc.replace(/([A-Z])/g, '-$1').toLowerCase()}`}
                  className="bg-white border border-gray-border hover:border-primary hover:text-primary px-6 py-3 rounded-xl text-sm font-medium transition-colors"
                >
                  {t(`locations.${loc}`)}
                </Link>
              )
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="text-center p-6">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-charcoal mb-2">{title}</h3>
      <p className="text-sm text-gray-secondary">{description}</p>
    </div>
  )
}
