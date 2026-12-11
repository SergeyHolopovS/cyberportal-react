import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from '../components/Header'
import { Hero } from '../sections/Hero'
import { ClubStats } from '../sections/ClubStats'
import { Rooms } from '../sections/Rooms'
import { Games } from '../sections/Games'
import { Pricing } from '../sections/Pricing'
import { Promotions } from '../sections/Promotions'
import { Reviews } from '../sections/Reviews'
import { Contacts } from '../sections/Contacts'
import { Footer } from '../components/Footer'

export function ClubPage() {
  const { hash, key } = useLocation()

  // Router обновляет hash без полной загрузки, поэтому прокручиваем страницу после рендера.
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }

    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, key])

  return (
    <div className="mx-auto w-full max-w-360">
      <Header />
      <main>
        <Hero />
        <ClubStats />
        <Rooms />
        <Games />
        <Pricing />
        <Promotions />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}
