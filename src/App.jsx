import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './Components/Header'
import Home from './Pages/Home'
import NotFound from './Pages/NotFound'
import CountryPage from './Pages/CountryPage'

import './styles/App.css'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
  path="/country/:code"
  element={<CountryPage />}
/>

          <Route
            path="/favourites"
            element={<div>Favourites Page</div>}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App