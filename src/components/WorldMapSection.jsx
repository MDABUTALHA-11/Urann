import { useMemo, useState } from 'react'
import { MapPin, ArrowRight, Bookmark, ExternalLink, Clock, Globe } from 'lucide-react'
import { SCHOLARSHIPS_DATA } from '../scholarshipsData'

const MAP_COUNTRIES = [
  { country: 'Canada', flag: '🇨🇦', lat: 56.13, lon: -106.34 },
  { country: 'United States', flag: '🇺🇸', lat: 37.09, lon: -95.71 },
  { country: 'Mexico', flag: '🇲🇽', lat: 23.63, lon: -102.55 },
  { country: 'Brazil', flag: '🇧🇷', lat: -14.23, lon: -51.92 },
  { country: 'Argentina', flag: '🇦🇷', lat: -38.41, lon: -63.61 },
  { country: 'United Kingdom', flag: '🇬🇧', lat: 55.37, lon: -3.43 },
  { country: 'France', flag: '🇫🇷', lat: 46.22, lon: 2.21 },
  { country: 'Germany', flag: '🇩🇪', lat: 51.16, lon: 10.45 },
  { country: 'Italy', flag: '🇮🇹', lat: 41.87, lon: 12.56 },
  { country: 'Sweden', flag: '🇸🇪', lat: 60.12, lon: 18.64 },
  { country: 'Hungary', flag: '🇭🇺', lat: 47.16, lon: 19.5 },
  { country: 'Türkiye', flag: '🇹🇷', lat: 38.96, lon: 35.24 },
  { country: 'Egypt', flag: '🇪🇬', lat: 26.82, lon: 30.8 },
  { country: 'Saudi Arabia', flag: '🇸🇦', lat: 23.88, lon: 45.07 },
  { country: 'China', flag: '🇨🇳', lat: 35.86, lon: 104.19 },
  { country: 'South Korea', flag: '🇰🇷', lat: 35.9, lon: 127.76 },
  { country: 'Japan', flag: '🇯🇵', lat: 36.2, lon: 138.25 },
  { country: 'Malaysia', flag: '🇲🇾', lat: 4.21, lon: 101.97 },
  { country: 'Indonesia', flag: '🇮🇩', lat: -7.79, lon: 110.36 },
  { country: 'Australia', flag: '🇦🇺', lat: -25.27, lon: 133.77 }
]

const latLonToSvg = (lat, lon) => ({
  x: ((lon + 180) / 360) * 1000,
  y: ((90 - lat) / 180) * 500
})

export default function WorldMapSection({
  onSelectScholarship,
  savedIds = [],
  onToggleSave
}) {
  const [selectedCountry, setSelectedCountry] = useState('Germany')

  const allCountries = useMemo(() => {
    const countryMap = new Map()
    SCHOLARSHIPS_DATA.forEach((sch) => {
      if (!countryMap.has(sch.country)) {
        countryMap.set(sch.country, { country: sch.country, flag: sch.flag, count: 1 })
      } else {
        countryMap.get(sch.country).count += 1
      }
    })
    return Array.from(countryMap.values())
  }, [])

  const selectedScholarships = useMemo(
    () => SCHOLARSHIPS_DATA.filter((sch) => sch.country === selectedCountry),
    [selectedCountry]
  )

  const selectedCountryMeta = useMemo(
    () => allCountries.find((country) => country.country === selectedCountry) || {
      country: selectedCountry,
      flag: '🌍'
    },
    [allCountries, selectedCountry]
  )

  const bangladeshPoint = latLonToSvg(23.81, 90.41)

  return (
    <section className="section-world-map" id="world-scholarship-map" aria-label="2D world scholarship map">
      <div className="container">
        <div className="world-map-header">
          <div className="world-map-title-group">
            <span className="world-map-pill">
              <Globe size={14} />
              <span>2D World Scholarship Map</span>
            </span>
            <h2 className="world-map-heading">Choose a Country to Explore Scholarships</h2>
          </div>
          <p className="world-map-subtext">
            Select a country flag to view verified opportunities, funding, deadlines and official portals.
          </p>
        </div>

        <div className="world-map-layout">
          <div className="world-map-board world-map-board-2d">
            <svg
              className="world-map-2d-svg"
              viewBox="0 0 1000 500"
              role="img"
              aria-label="Flat world map with scholarship country locations"
            >
              <defs>
                <pattern id="world-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="1000" height="500" rx="0" fill="var(--surface)" />
              <rect width="1000" height="500" rx="0" fill="url(#world-grid)" opacity="0.32" />

              <g className="world-map-continent-shapes">
                <path d="M96 151 L141 78 L238 67 L309 116 L281 178 L217 201 L165 178 Z" />
                <path d="M236 226 L300 252 L318 331 L286 414 L242 379 L220 290 Z" />
                <path d="M429 132 L472 108 L538 119 L568 154 L549 213 L485 217 L449 184 Z" />
                <path d="M473 221 L552 215 L579 300 L535 401 L466 352 L450 281 Z" />
                <path d="M558 128 L661 91 L797 111 L870 165 L824 204 L702 194 L618 166 Z" />
                <path d="M780 278 L872 281 L909 337 L853 392 L773 356 Z" />
                <path d="M879 180 L904 190 L894 213 L872 205 Z" />
              </g>

              {MAP_COUNTRIES.map((country) => {
                const point = latLonToSvg(country.lat, country.lon)
                const originLine = {
                  x: bangladeshPoint.x,
                  y: bangladeshPoint.y
                }
                const controlX = (originLine.x + point.x) / 2
                const controlY = Math.min(originLine.y, point.y) - 55
                return (
                  <path
                    key={`route-${country.country}`}
                    className={`world-map-route ${selectedCountry === country.country ? 'active' : ''}`}
                    d={`M ${originLine.x} ${originLine.y} Q ${controlX} ${controlY} ${point.x} ${point.y}`}
                  />
                )
              })}

              {MAP_COUNTRIES.map((country) => {
                const point = latLonToSvg(country.lat, country.lon)
                return (
                  <g
                    key={country.country}
                    className={`world-map-pin-2d ${selectedCountry === country.country ? 'active' : ''}`}
                    transform={`translate(${point.x} ${point.y})`}
                    role="button"
                    tabIndex="0"
                    aria-label={`Select ${country.country}`}
                    onClick={() => setSelectedCountry(country.country)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        setSelectedCountry(country.country)
                      }
                    }}
                  >
                    <circle r="9" />
                    <circle r="3" />
                    <text x="12" y="5">{country.flag} {country.country}</text>
                  </g>
                )
              })}

              <g
                className="world-map-origin"
                transform={`translate(${bangladeshPoint.x} ${bangladeshPoint.y})`}
              >
                <circle r="12" />
                <circle r="4" />
                <text x="-38" y="-18">🇧🇩 Bangladesh</text>
              </g>
            </svg>
          </div>

          <div className="world-map-details-panel">
            <div className="world-map-selected-header">
              <span className="world-map-selected-flag">{selectedCountryMeta.flag}</span>
              <div>
                <div className="world-map-selected-kicker">Selected Country</div>
                <h3 className="world-map-selected-country">{selectedCountry}</h3>
              </div>
              <span className="world-map-count-badge">
                {selectedScholarships.length} {selectedScholarships.length === 1 ? 'Scholarship' : 'Scholarships'}
              </span>
            </div>

            <div className="world-map-scholarships-list">
              {selectedScholarships.length === 0 ? (
                <p className="world-map-empty">No scholarships listed for this country yet.</p>
              ) : (
                selectedScholarships.map((sch) => {
                  const isSaved = savedIds.includes(sch.id)
                  return (
                    <div key={sch.id} className="world-map-sch-card">
                      <div className="world-map-sch-top">
                        <h4>{sch.name}</h4>
                        <span className={`world-map-status ${sch.status.toLowerCase()}`}>{sch.status}</span>
                      </div>
                      <p className="world-map-sch-desc">{sch.description}</p>
                      <div className="world-map-sch-meta">
                        <span>{sch.fundingType}</span>
                        <span>&bull;</span>
                        <span>{sch.degreeLevel}</span>
                        <span>&bull;</span>
                        <span>
                          <Clock size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
                          {sch.deadline}
                        </span>
                      </div>
                      <div className="world-map-sch-actions">
                        <button
                          type="button"
                          className="world-map-btn-primary"
                          onClick={() => onSelectScholarship && onSelectScholarship(sch)}
                        >
                          <span>Full Details</span>
                          <ArrowRight size={14} />
                        </button>
                        <a
                          href={sch.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="world-map-btn-outline"
                        >
                          <span>Official Site</span>
                          <ExternalLink size={13} />
                        </a>
                        {onToggleSave && (
                          <button
                            type="button"
                            className={`world-map-btn-save ${isSaved ? 'saved' : ''}`}
                            onClick={() => onToggleSave(sch.id)}
                            title={isSaved ? 'Saved in Shortlist' : 'Save to Shortlist'}
                          >
                            <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>

        <div className="world-map-country-bar">
          <span className="world-map-country-bar-label">
            <MapPin size={14} />
            <span>All Countries:</span>
          </span>
          <div className="world-map-country-pills">
            {allCountries.map((country) => (
              <button
                key={country.country}
                type="button"
                className={`world-map-country-pill ${selectedCountry === country.country ? 'active' : ''}`}
                onClick={() => setSelectedCountry(country.country)}
              >
                <span>{country.flag}</span>
                <span>{country.country}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
