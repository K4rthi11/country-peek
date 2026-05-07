import { Link } from 'react-router-dom'

function CountryCard({ country }) {
  return (
    <Link
      to={`/country/${country.name.common}`}
      className="country-card"
    >
      <img
        src={country.flags.svg}
        alt={country.flags.alt || country.name.common}
        className="country-card__flag"
      />

      <div className="country-card__content">
        <h2 className="country-card__title">
          {country.name.common}
        </h2>

        <p>
          <strong>Capital:</strong>{' '}
          {country.capital?.[0] || 'N/A'}
        </p>

        <p>
          <strong>Region:</strong>{' '}
          {country.region}
        </p>

        <p>
          <strong>Population:</strong>{' '}
          {country.population.toLocaleString()}
        </p>
      </div>
    </Link>
  )
}

export default CountryCard