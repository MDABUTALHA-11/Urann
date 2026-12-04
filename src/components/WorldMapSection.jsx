import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { MapPin, ArrowRight, Bookmark, ExternalLink, Clock, Globe, RotateCcw } from 'lucide-react'
import { SCHOLARSHIPS_DATA } from '../scholarshipsData'

// Real geographic coordinates (lat, lon) for scholarship countries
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

const ORIGIN_HUB = { country: 'Bangladesh', lat: 23.81, lon: 90.41 }

function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)
  return new THREE.Vector3(x, y, z)
}

// Convert lat/lon to equirectangular canvas coordinates (2048 x 1024)
function latLonToCanvas(lat, lon, w, h) {
  const x = ((lon + 180) / 360) * w
  const y = ((90 - lat) / 180) * h
  return [x, y]
}

// Simplified real-world continent polygons in [lat, lon]
const WORLD_LANDMASSES = [
  // North America
  [
    [70, -162], [71, -135], [68, -105], [63, -82], [60, -64], [52, -55], [44, -66],
    [40, -73], [32, -80], [25, -80], [29, -84], [29, -95], [21, -97], [18, -88],
    [14, -84], [8, -78], [9, -84], [15, -93], [19, -105], [24, -110], [32, -117],
    [40, -124], [48, -125], [58, -137], [60, -150], [56, -162], [63, -166]
  ],
  // Greenland
  [
    [82, -35], [81, -18], [72, -22], [60, -44], [65, -53], [76, -68], [81, -55]
  ],
  // South America
  [
    [11, -74], [10, -62], [5, -52], [0, -49], [-5, -35], [-13, -38], [-23, -42],
    [-33, -52], [-42, -64], [-54, -68], [-53, -74], [-42, -74], [-30, -71],
    [-18, -71], [-5, -81], [2, -79], [8, -77]
  ],
  // Europe
  [
    [36, -9], [43, -9], [44, -2], [48, -5], [51, 2], [54, 8], [58, 5], [64, 10],
    [71, 25], [69, 38], [66, 42], [55, 42], [47, 38], [45, 29], [41, 29],
    [37, 23], [40, 19], [45, 13], [40, 18], [38, 15], [44, 9], [41, 2], [36, -5]
  ],
  // UK & Ireland
  [
    [58.5, -5], [57.5, -1.8], [53, 0.5], [51, 1.3], [50, -5.5], [54, -4.5], [55, -7.5], [52, -10], [54, -6]
  ],
  // Africa
  [
    [35, -6], [37, 10], [32, 15], [31, 32], [22, 37], [12, 44], [11, 51], [2, 45],
    [-10, 40], [-24, 35], [-34, 25], [-34, 18], [-22, 14], [-6, 12], [4, 9],
    [5, -8], [14, -17], [24, -16], [32, -9]
  ],
  // Madagascar
  [[-12, 49], [-18, 50], [-25, 47], [-24, 44], [-15, 46]],
  // Asia + Middle East + India + SE Asia
  [
    [41, 28], [42, 41], [46, 48], [55, 60], [68, 65], [73, 85], [75, 110], [72, 140],
    [68, 175], [60, 165], [52, 142], [43, 134], [38, 128], [35, 126], [39, 122],
    [35, 120], [30, 122], [22, 114], [20, 106], [12, 109], [8, 104], [13, 100],
    [2, 103], [6, 99], [16, 96], [22, 91], [20, 86], [13, 80], [8, 77],
    [20, 72], [24, 67], [25, 57], [24, 52], [13, 45], [16, 42], [29, 34], [36, 36]
  ],
  // Japan
  [[45, 142], [43, 145], [38, 141], [34, 137], [31, 130], [34, 130], [39, 139], [42, 140]],
  // Indonesia / Borneo / Sumatra
  [[5, 95], [-6, 106], [-8, 115], [-4, 118], [5, 118], [4, 109], [1, 103]],
  // Australia
  [
    [-12, 131], [-12, 136], [-15, 136], [-11, 142], [-20, 149], [-28, 153],
    [-37, 150], [-38, 144], [-35, 136], [-32, 128], [-34, 115], [-22, 114], [-16, 124]
  ],
  // New Zealand
  [[-35, 173], [-38, 178], [-46, 168], [-44, 167], [-39, 174]]
]

function createWorldMapTexture(darkMode) {
  const w = 2048
  const h = 1024
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  // Deep ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, h)
  oceanGrad.addColorStop(0, darkMode ? '#061027' : '#0b1d47')
  oceanGrad.addColorStop(0.5, darkMode ? '#0b1d42' : '#12306b')
  oceanGrad.addColorStop(1, darkMode ? '#061027' : '#0b1d47')
  ctx.fillStyle = oceanGrad
  ctx.fillRect(0, 0, w, h)

  // Lat/Lon grid lines
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.14)'
  ctx.lineWidth = 1.5
  for (let lon = -150; lon <= 180; lon += 30) {
    const [x] = latLonToCanvas(0, lon, w, h)
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, h)
    ctx.stroke()
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const [, y] = latLonToCanvas(lat, 0, w, h)
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }

  // Draw continents
  WORLD_LANDMASSES.forEach((poly) => {
    ctx.beginPath()
    poly.forEach(([lat, lon], idx) => {
      const [x, y] = latLonToCanvas(lat, lon, w, h)
      if (idx === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.closePath()
    ctx.fillStyle = '#1e4ea8'
    ctx.fill()
    ctx.strokeStyle = '#60a5fa'
    ctx.lineWidth = 2.5
    ctx.stroke()
  })

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

export default function WorldMapSection({
  onSelectScholarship,
  savedIds = [],
  onToggleSave
}) {
  const [selectedCountry, setSelectedCountry] = useState('Germany')
  const [autoRotate, setAutoRotate] = useState(true)
  const mountRef = useRef(null)
  const pinRefs = useRef({})
  const autoRotateRef = useRef(true)
  const selectedCountryRef = useRef('Germany')
  const targetRotationRef = useRef({ x: 0.45, y: -1.75 })

  useEffect(() => {
    autoRotateRef.current = autoRotate
  }, [autoRotate])

  useEffect(() => {
    selectedCountryRef.current = selectedCountry
  }, [selectedCountry])

  const focusCountry = (countryName) => {
    setSelectedCountry(countryName)
    const pin = MAP_COUNTRIES.find((c) => c.country === countryName)
    if (pin) {
      setAutoRotate(false)
      const theta = (pin.lon + 90) * (Math.PI / 180)
      const phi = pin.lat * (Math.PI / 180) * 0.55
      targetRotationRef.current = { x: phi, y: -theta }
    }
  }

  // Unique country list from SCHOLARSHIPS_DATA
  const allCountries = useMemo(() => {
    const map = new Map()
    SCHOLARSHIPS_DATA.forEach((sch) => {
      if (!map.has(sch.country)) {
        map.set(sch.country, { country: sch.country, flag: sch.flag, count: 1 })
      } else {
        map.get(sch.country).count += 1
      }
    })
    return Array.from(map.values())
  }, [])

  const selectedScholarships = useMemo(
    () => SCHOLARSHIPS_DATA.filter((s) => s.country === selectedCountry),
    [selectedCountry]
  )

  const selectedCountryMeta = useMemo(
    () => allCountries.find((c) => c.country === selectedCountry) || { country: selectedCountry, flag: '🌍' },
    [allCountries, selectedCountry]
  )

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 620
    const height = container.clientHeight || 420

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0.1, 4.9)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35)
    scene.add(ambientLight)

    const dirLight = new THREE.DirectionalLight(0x93c5fd, 1.2)
    dirLight.position.set(5, 3, 5)
    scene.add(dirLight)

    // Globe Group
    const globeGroup = new THREE.Group()
    globeGroup.rotation.set(0.45, -1.75, 0)
    scene.add(globeGroup)

    const GLOBE_RADIUS = 1.65
    const mapTexture = createWorldMapTexture(false)

    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64)
    const earthMat = new THREE.MeshPhongMaterial({
      map: mapTexture,
      shininess: 22,
      specular: new THREE.Color(0x3b82f6)
    })
    const earthMesh = new THREE.Mesh(earthGeo, earthMat)
    globeGroup.add(earthMesh)

    // Atmospheric halo ring
    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.04, 48, 48)
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.09,
      side: THREE.BackSide
    })
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat)
    globeGroup.add(atmosMesh)

    // Origin Point (Bangladesh)
    const originPos = latLonToVector3(ORIGIN_HUB.lat, ORIGIN_HUB.lon, GLOBE_RADIUS * 1.015)
    const originMarker = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x10b981 })
    )
    originMarker.position.copy(originPos)
    globeGroup.add(originMarker)

    // Connect lines + destination markers + traveling pulses
    const countryData3D = []
    const pulses = []

    MAP_COUNTRIES.forEach((c) => {
      const pos = latLonToVector3(c.lat, c.lon, GLOBE_RADIUS * 1.015)

      // Destination marker dot on 3D globe
      const dotMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      const dotMesh = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 14), dotMat)
      dotMesh.position.copy(pos)
      globeGroup.add(dotMesh)

      // Curved connect line from origin to country
      const mid = originPos.clone().add(pos).multiplyScalar(0.5)
      const dist = originPos.distanceTo(pos)
      mid.normalize().multiplyScalar(GLOBE_RADIUS + dist * 0.32)

      const curve = new THREE.QuadraticBezierCurve3(originPos, mid, pos)
      const points = curve.getPoints(44)
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points)
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.42
      })
      const line = new THREE.Line(lineGeo, lineMat)
      globeGroup.add(line)

      // Animated pulse particle along connect line
      const pulseMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.025, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      )
      globeGroup.add(pulseMesh)
      pulses.push({
        curve,
        mesh: pulseMesh,
        progress: Math.random(),
        speed: 0.004 + Math.random() * 0.003
      })

      countryData3D.push({
        country: c.country,
        localPos: pos,
        dotMat,
        lineMat
      })
    })

    // Subtle background stars
    const starCount = 180
    const starPos = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 14
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 10
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.03, transparent: true, opacity: 0.5 })
    )
    scene.add(stars)

    // Pointer Drag to Rotate
    let isDragging = false
    let prev = { x: 0, y: 0 }

    const onPointerDown = (e) => {
      isDragging = true
      setAutoRotate(false)
      prev = { x: e.clientX, y: e.clientY }
    }

    const onPointerMove = (e) => {
      if (!isDragging) return
      const dx = e.clientX - prev.x
      const dy = e.clientY - prev.y
      targetRotationRef.current.y += dx * 0.008
      targetRotationRef.current.x = Math.max(-0.95, Math.min(0.95, targetRotationRef.current.x + dy * 0.006))
      prev = { x: e.clientX, y: e.clientY }
    }

    const onPointerUp = () => {
      isDragging = false
    }

    const domEl = renderer.domElement
    domEl.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return
      const w = container.clientWidth || 620
      const h = container.clientHeight || 420
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(container)

    let frameId = 0
    const tempVec = new THREE.Vector3()
    const globeCenter = new THREE.Vector3(0, 0, 0)

    const animate = () => {
      frameId = requestAnimationFrame(animate)

      if (autoRotateRef.current && !isDragging) {
        targetRotationRef.current.y += 0.0025
      }

      globeGroup.rotation.y += (targetRotationRef.current.y - globeGroup.rotation.y) * 0.08
      globeGroup.rotation.x += (targetRotationRef.current.x - globeGroup.rotation.x) * 0.08
      globeGroup.updateMatrixWorld()

      // Animate pulses along connect lines
      pulses.forEach((p) => {
        p.progress = (p.progress + p.speed) % 1
        p.mesh.position.copy(p.curve.getPointAt(p.progress))
      })

      // Project 3D country pins to 2D overlay labels & highlight active connect line
      const cw = container.clientWidth || 620
      const ch = container.clientHeight || 420
      const activeName = selectedCountryRef.current

      countryData3D.forEach((item) => {
        const isActive = item.country === activeName
        item.lineMat.opacity = isActive ? 0.95 : 0.35
        item.lineMat.color.setHex(isActive ? 0xfbbf24 : 0x38bdf8)
        item.dotMat.color.setHex(isActive ? 0xfbbf24 : 0x38bdf8)

        const el = pinRefs.current[item.country]
        if (!el) return

        tempVec.copy(item.localPos).applyMatrix4(globeGroup.matrixWorld)
        const camDir = camera.position.clone().sub(globeCenter).normalize()
        const pointDir = tempVec.clone().sub(globeCenter).normalize()
        const facing = pointDir.dot(camDir)

        if (facing < 0.08) {
          el.style.opacity = '0'
          el.style.pointerEvents = 'none'
          return
        }

        tempVec.project(camera)
        const x = (tempVec.x * 0.5 + 0.5) * cw
        const y = (-tempVec.y * 0.5 + 0.5) * ch
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
        el.style.opacity = isActive ? '1' : String(Math.min(0.95, 0.45 + facing * 0.6))
        el.style.pointerEvents = 'auto'
      })

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      domEl.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      renderer.dispose()
      mapTexture.dispose()
      earthGeo.dispose()
      earthMat.dispose()
      atmosGeo.dispose()
      atmosMat.dispose()
      starGeo.dispose()
    }
  }, [])

  return (
    <section className="section-world-map" id="world-scholarship-map" aria-label="Interactive 3D World Map">
      <div className="container">
        <div className="world-map-header">
          <div className="world-map-title-group">
            <span className="world-map-pill">
              <Globe size={14} />
              <span>3D World Scholarship Map</span>
            </span>
            <h2 className="world-map-heading">Choose a Country to Explore Scholarships</h2>
          </div>
          <p className="world-map-subtext">
            Drag the 3D world map or click any country name to view its connect line, scholarship name, and description.
          </p>
        </div>

        <div className="world-map-layout">
          {/* Left: 3D World Map with Connect Lines & Country Names */}
          <div className="world-map-board">
            <div ref={mountRef} className="world-map-3d-canvas" title="Drag to rotate 3D world map" />

            {/* 3D-Projected Country Name Pins */}
            <div className="world-map-pins-layer">
              {MAP_COUNTRIES.map((pin) => {
                const isSelected = selectedCountry === pin.country
                return (
                  <button
                    key={pin.country}
                    ref={(el) => {
                      pinRefs.current[pin.country] = el
                    }}
                    type="button"
                    className={`world-map-pin-3d ${isSelected ? 'active' : ''}`}
                    onClick={() => focusCountry(pin.country)}
                    title={`Select ${pin.country}`}
                  >
                    <span className="world-map-pin-dot" />
                    <span className="world-map-pin-label">
                      {pin.flag} {pin.country}
                    </span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              className="world-map-rotate-btn"
              onClick={() => setAutoRotate((prev) => !prev)}
            >
              <RotateCcw size={13} />
              <span>{autoRotate ? 'Pause Spin' : 'Auto-Rotate'}</span>
            </button>
          </div>

          {/* Right: Selected Country Scholarship Name & Description Panel */}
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
                        <span className={`world-map-status ${sch.status.toLowerCase()}`}>
                          {sch.status}
                        </span>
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

        {/* All Country Names Bar for Quick 1-Click Selection */}
        <div className="world-map-country-bar">
          <span className="world-map-country-bar-label">
            <MapPin size={14} />
            <span>All Countries:</span>
          </span>
          <div className="world-map-country-pills">
            {allCountries.map((c) => (
              <button
                key={c.country}
                type="button"
                className={`world-map-country-pill ${selectedCountry === c.country ? 'active' : ''}`}
                onClick={() => focusCountry(c.country)}
              >
                <span>{c.flag}</span>
                <span>{c.country}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
