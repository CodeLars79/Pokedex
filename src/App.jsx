import { Routes, Route } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from './context/ThemeContext'

import { Navbar } from './components/Navbar/Navbar'
import { Footer } from './components/Footer/Footer'
import { ScrollToTop } from './components/ScrollToTop/ScrollToTop'

import Home from './pages/Home/Home'
import Pokedex from './pages/Pokedex/Pokedex'
import PokemonDetail from './pages/Pokemon/PokemonDetail'
import Types from './pages/Types/Types'
import TypeDetail from './pages/TypeDetail/TypeDetail'
import Abilities from './pages/Abilities/Abilities'
import AbilityDetail from './pages/AbilityDetail/AbilityDetail'
import Regions from './pages/Regions/Regions'
import RegionDetail from './pages/RegionDetail/RegionDetail'
import Favorites from './pages/Favorites/Favorites'
import Comparison from './pages/Comparison/Comparison'
import Random from './pages/Random/Random'
import NotFound from './pages/NotFound/NotFound'

export default function App() {
  const { theme } = useContext(ThemeContext)

  return (
    <div data-theme={theme} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokedex" element={<Pokedex />} />
          <Route path="/pokemon/:name" element={<PokemonDetail />} />
          <Route path="/types" element={<Types />} />
          <Route path="/types/:name" element={<TypeDetail />} />
          <Route path="/abilities" element={<Abilities />} />
          <Route path="/abilities/:name" element={<AbilityDetail />} />
          <Route path="/regions" element={<Regions />} />
          <Route path="/regions/:name" element={<RegionDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/compare" element={<Comparison />} />
          <Route path="/random" element={<Random />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
