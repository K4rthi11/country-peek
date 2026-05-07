import { useState, useEffect } from 'react'

import SearchBar from '../Components/SearchBar'
import CountryCard from '../Components/CountryCard'

function Home() {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!query.trim()) {
      return
    }

    const timer = setTimeout(() => {
      setLoading(true)

      fetch(`https://restcountries.com/v3.1/name/${query}`)
        .then((response) => {
          if (!response.ok) {
            throw new Error('No countries found.')
          }

          return response.json()
        })
        .then((data) => {
          setCountries(data)
          setError(null)
        })
        .catch(() => {
          setCountries([])
          setError('No countries found.')
        })
        .finally(() => {
          setLoading(false)
        })
    }, 400)

    return () => clearTimeout(timer)
  }, [query])

  return (
    <div className="home">
      <SearchBar
        query={query}
        onQueryChange={setQuery}
      />

      {!query && (
        <p className="home__status">
          Start searching to explore countries.
        </p>
      )}

      {loading && (
        <p className="home__status">
          Loading...
        </p>
      )}

      {error && (
        <p className="home__status home__status--error">
          {error}
        </p>
      )}

      {!loading &&
        !error &&
        countries.length > 0 && (
          <div className="cards-grid">
            {countries.map((country) => (
              <CountryCard
                key={country.cca3}
                country={country}
              />
            ))}
          </div>
        )}
    </div>
  )
}

export default Home