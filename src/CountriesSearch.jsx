import { useState, useEffect } from 'react'
import './CountriesSearch.css'

function CountriesSearch() {
  const [countries, setCountries] = useState([])
  const [searchText, setSearchText] = useState("")

  useEffect(() => {
    fetchCountriesData()
  }, [])

  const fetchCountriesData = async () => {
    try {
      const countriesRes = await fetch("https://countries-search-data-prod-812920491762.asia-south1.run.app/countries")
      const data = await countriesRes.json()
      setCountries(data)
    } catch (error) {
      console.error("Error fetching data: ", error)
    }
  }

  let relatedCountries = countries
  if (searchText && searchText.trim()) {
    relatedCountries = countries.filter(eachCountry => eachCountry.common.toLowerCase().includes(searchText.toLowerCase()))
  }

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Search for countries..."
          className='searchInput'
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>
      <div className="countryGrid">
        {
          relatedCountries.map((eachCountry) => (
            <div key={eachCountry.common} className="countryCard">
              <img
                src={eachCountry.png}
                alt={`Flag of ${eachCountry.common}`}
                className='flag'
              />
              <h2>{eachCountry.common}</h2>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default CountriesSearch
