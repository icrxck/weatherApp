import {Routes, Route} from "react-router-dom"
import Button from "react-bootstrap/Button"

import NavigationBar from './components/NavBar'
import Favorites from "./pages/Favorites"
import PokeInfo from "./pages/PokeInfo"
import Home from "./pages/Home"
import { FavPokemonProvider } from "./context/FavContext"

function App() {

  return (
    <>
      <FavPokemonProvider>
        <NavigationBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Favorites" element={<Favorites />} />
            <Route path="/PokeInfo" element={<PokeInfo />} />
          </Routes>
        </main>
      </FavPokemonProvider>
    </>
  )
}

export default App
