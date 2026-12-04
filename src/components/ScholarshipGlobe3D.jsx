import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Globe, Sparkles, Compass, ArrowUpRight, RotateCcw } from 'lucide-react'

const SCHOLARSHIP_HUBS = [
  {
    id: 'dhaka',
    name: 'Dhaka Origin Hub',
    flag: '🇧🇩',
    award: '3,400+ Scholars Guided',
    lat: 23.81,
    lon: 90.41,
    color: 0x10b981,
    isOrigin: true,
    scholarshipId: null
  },
  {
    id: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    award: 'DAAD Fully Funded',
    lat: 51.16,
    lon: 10.45,
    color: 0x38bdf8,
    scholarshipId: 'daad-germany'
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    award: 'Chevening & Commonwealth',
    lat: 55.37,
    lon: -3.43,
    color: 0xa855f7,
    scholarshipId: 'chevening-uk'
  },
  {
    id: 'japan',
    name: 'Japan',
    flag: '🇯🇵',
    award: 'MEXT Gov. Scholarship',
    lat: 36.2,
    lon: 138.25,
    color: 0xf59e0b,
    scholarshipId: 'mext-japan'
  },
  {
    id: 'turkiye',
    name: 'Türkiye',
    flag: '🇹🇷',
    award: 'Türkiye Bursları',
    lat: 38.96,
    lon: 35.24,
    color: 0xef4444,
    scholarshipId: 'turkiye-burslari'
  },
  {
    id: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    award: 'Fulbright Foreign Student',
    lat: 37.09,
    lon: -95.71,
    color: 0x60a5fa,
    scholarshipId: 'fulbright-usa'
  },
  {
    id: 'hungary',
    name: 'Hungary',
    flag: '🇭🇺',
    award: 'Stipendium Hungaricum',
    lat: 47.16,
    lon: 19.5,
    color: 0x34d399,
    scholarshipId: 'stipendium-hungaricum'
  },
  {
    id: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    award: 'Australia Awards',
    lat: -25.27,
    lon: 133.77,
    color: 0xfbbf24,
    scholarshipId: 'australia-awards'
  }
]

function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)
  return new THREE.Vector3(x, y, z)
}

export default function ScholarshipGlobe3D({ onSelectHub, onExploreAll, darkMode }) {
  const mountRef = useRef(null)
  const [activeHub, setActiveHub] = useState(SCHOLARSHIP_HUBS[1])
  const [autoRotate, setAutoRotate] = useState(true)
  const autoRotateRef = useRef(true)
  const targetRotationRef = useRef({ x: 0.25, y: -1.1 })

  useEffect(() => {
    autoRotateRef.current = autoRotate
  }, [autoRotate])

  const focusHub = (hub) => {
    setActiveHub(hub)
    setAutoRotate(false)
    const theta = (hub.lon + 90) * (Math.PI / 180)
    const phi = hub.lat * (Math.PI / 180) * 0.55
    targetRotationRef.current = { x: phi, y: -theta }
  }

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 560
    const height = container.clientHeight || 440

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0.15, 5.2)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85)
    scene.add(ambientLight)

    const dirLight = new THREE.DirectionalLight(0x60a5fa, 1.8)
    dirLight.position.set(5, 3, 5)
    scene.add(dirLight)

    const rimLight = new THREE.PointLight(0xa855f7, 2.2, 14)
    rimLight.position.set(-4, -2, 3)
    scene.add(rimLight)

    // Main Rotating Group
    const globeGroup = new THREE.Group()
    globeGroup.rotation.set(0.25, -1.1, 0)
    scene.add(globeGroup)

    const GLOBE_RADIUS = 1.65

    // Core dark glass sphere
    const coreGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 0.985, 48, 48)
    const coreMat = new THREE.MeshPhongMaterial({
      color: darkMode ? 0x09132b : 0x0f1f4b,
      emissive: 0x0a193f,
      emissiveIntensity: 0.6,
      shininess: 65,
      transparent: true,
      opacity: 0.94
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    globeGroup.add(coreMesh)

    // Wireframe geodesic shell
    const wireGeo = new THREE.IcosahedronGeometry(GLOBE_RADIUS, 3)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    })
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    globeGroup.add(wireMesh)

    // Luminous surface particle cloud (dots on globe)
    const dotCount = 1100
    const dotPositions = new Float32Array(dotCount * 3)
    for (let i = 0; i < dotCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = GLOBE_RADIUS * 1.006
      dotPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      dotPositions[i * 3 + 1] = r * Math.cos(phi)
      dotPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    const dotGeo = new THREE.BufferGeometry()
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3))
    const dotMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.026,
      transparent: true,
      opacity: 0.72
    })
    const dotPoints = new THREE.Points(dotGeo, dotMat)
    globeGroup.add(dotPoints)

    // Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(GLOBE_RADIUS * 1.24, 0.008, 12, 120)
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1)
    ring1.rotation.set(Math.PI / 2.4, 0.35, 0)
    globeGroup.add(ring1)

    const ringGeo2 = new THREE.TorusGeometry(GLOBE_RADIUS * 1.38, 0.006, 12, 120)
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.25 })
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2)
    ring2.rotation.set(-Math.PI / 3, -0.4, 0.2)
    globeGroup.add(ring2)

    // Origin Point (Dhaka) & Destination Beacons + Flight Arcs
    const originHub = SCHOLARSHIP_HUBS[0]
    const originPos = latLonToVector3(originHub.lat, originHub.lon, GLOBE_RADIUS * 1.02)

    const beaconMeshes = []
    const arcPulses = []

    SCHOLARSHIP_HUBS.forEach((hub) => {
      const pos = latLonToVector3(hub.lat, hub.lon, GLOBE_RADIUS * 1.02)

      // Beacon sphere
      const beaconGeo = new THREE.SphereGeometry(hub.isOrigin ? 0.055 : 0.044, 16, 16)
      const beaconMat = new THREE.MeshBasicMaterial({ color: hub.color })
      const beacon = new THREE.Mesh(beaconGeo, beaconMat)
      beacon.position.copy(pos)
      globeGroup.add(beacon)
      beaconMeshes.push({ mesh: beacon, phase: Math.random() * Math.PI * 2 })

      // Halo ring around beacon
      const haloGeo = new THREE.RingGeometry(0.06, 0.09, 24)
      const haloMat = new THREE.MeshBasicMaterial({
        color: hub.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65
      })
      const halo = new THREE.Mesh(haloGeo, haloMat)
      halo.position.copy(pos)
      halo.lookAt(pos.clone().multiplyScalar(2))
      globeGroup.add(halo)

      // Curved arc from origin to destination
      if (!hub.isOrigin) {
        const midPoint = originPos.clone().add(pos).multiplyScalar(0.5)
        const distance = originPos.distanceTo(pos)
        midPoint.normalize().multiplyScalar(GLOBE_RADIUS + distance * 0.34)

        const curve = new THREE.QuadraticBezierCurve3(originPos, midPoint, pos)
        const curvePoints = curve.getPoints(48)
        const arcGeo = new THREE.BufferGeometry().setFromPoints(curvePoints)
        const arcMat = new THREE.LineBasicMaterial({
          color: hub.color,
          transparent: true,
          opacity: 0.55
        })
        const arcLine = new THREE.Line(arcGeo, arcMat)
        globeGroup.add(arcLine)

        // Traveling pulse particle along the arc
        const pulseGeo = new THREE.SphereGeometry(0.028, 10, 10)
        const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
        const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat)
        globeGroup.add(pulseMesh)
        arcPulses.push({
          curve,
          mesh: pulseMesh,
          progress: Math.random(),
          speed: 0.004 + Math.random() * 0.003
        })
      }
    })

    // Ambient floating starfield
    const starCount = 260
    const starPositions = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 14
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 10
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    const starMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.032,
      transparent: true,
      opacity: 0.55
    })
    const starField = new THREE.Points(starGeo, starMat)
    scene.add(starField)

    // Pointer Drag & Parallax Interaction
    let isDragging = false
    let prevPointer = { x: 0, y: 0 }

    const onPointerDown = (e) => {
      isDragging = true
      setAutoRotate(false)
      prevPointer = { x: e.clientX, y: e.clientY }
    }

    const onPointerMove = (e) => {
      if (!isDragging) return
      const dx = e.clientX - prevPointer.x
      const dy = e.clientY - prevPointer.y
      targetRotationRef.current.y += dx * 0.008
      targetRotationRef.current.x = Math.max(-0.9, Math.min(0.9, targetRotationRef.current.x + dy * 0.006))
      prevPointer = { x: e.clientX, y: e.clientY }
    }

    const onPointerUp = () => {
      isDragging = false
    }

    const domEl = renderer.domElement
    domEl.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    // ResizeObserver for crisp responsiveness
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return
      const w = container.clientWidth || 560
      const h = container.clientHeight || 440
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(container)

    // Animation Loop
    let frameId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      if (autoRotateRef.current && !isDragging) {
        targetRotationRef.current.y += 0.0032
      }

      globeGroup.rotation.y += (targetRotationRef.current.y - globeGroup.rotation.y) * 0.07
      globeGroup.rotation.x += (targetRotationRef.current.x - globeGroup.rotation.x) * 0.07

      ring1.rotation.z = elapsed * 0.16
      ring2.rotation.z = -elapsed * 0.12
      starField.rotation.y = elapsed * 0.015

      beaconMeshes.forEach(({ mesh, phase }) => {
        const s = 1 + Math.sin(elapsed * 3.2 + phase) * 0.22
        mesh.scale.set(s, s, s)
      })

      arcPulses.forEach((p) => {
        p.progress = (p.progress + p.speed) % 1
        const point = p.curve.getPointAt(p.progress)
        p.mesh.position.copy(point)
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
      coreGeo.dispose()
      coreMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      dotGeo.dispose()
      dotMat.dispose()
      starGeo.dispose()
      starMat.dispose()
    }
  }, [darkMode])

  return (
    <section className="section-globe-3d" id="global-3d-network" aria-label="Interactive 3D Scholarship Globe">
      <div className="container">
        <div className="globe-3d-shell">
          {/* Left Side: Interactive Info & Hub Selector */}
          <div className="globe-3d-info">
            <div className="globe-3d-pill">
              <Sparkles size={14} />
              <span>Interactive 3D WebGL Network &bull; Three.js</span>
            </div>

            <h2 className="globe-3d-title">
              Explore Global Scholarship <span>Pathways in 3D</span>
            </h2>

            <p className="globe-3d-subtitle">
              Drag the 3D globe or pick a destination hub below to trace live fully funded scholarship corridors connecting ambitious students to top universities worldwide.
            </p>

            {/* Active Hub Spotlight Card */}
            <div className="globe-active-hub-card">
              <div className="globe-hub-flag">{activeHub.flag}</div>
              <div style={{ flex: 1 }}>
                <div className="globe-hub-label">Selected Pathway</div>
                <div className="globe-hub-name">{activeHub.name}</div>
                <div className="globe-hub-award">{activeHub.award}</div>
              </div>
              {activeHub.scholarshipId && (
                <button
                  type="button"
                  className="globe-hub-action-btn"
                  onClick={() => onSelectHub && onSelectHub(activeHub.scholarshipId)}
                >
                  <span>View Award</span>
                  <ArrowUpRight size={15} />
                </button>
              )}
            </div>

            {/* Destination Hub Chips */}
            <div className="globe-hub-chips">
              {SCHOLARSHIP_HUBS.filter((h) => !h.isOrigin).map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  className={`globe-hub-chip ${activeHub.id === hub.id ? 'active' : ''}`}
                  onClick={() => focusHub(hub)}
                >
                  <span>{hub.flag}</span>
                  <span>{hub.name}</span>
                </button>
              ))}
            </div>

            <div className="globe-3d-footer-actions">
              <button
                type="button"
                className="btn-globe-primary"
                onClick={onExploreAll}
              >
                <Compass size={16} />
                <span>Browse All 7 Continents</span>
              </button>
              <button
                type="button"
                className="btn-globe-secondary"
                onClick={() => setAutoRotate((prev) => !prev)}
              >
                <RotateCcw size={15} />
                <span>{autoRotate ? 'Pause Spin' : 'Auto-Rotate'}</span>
              </button>
            </div>
          </div>

          {/* Right Side: Three.js WebGL Canvas */}
          <div className="globe-3d-canvas-wrap">
            <div ref={mountRef} className="globe-3d-canvas" title="Drag to rotate 3D scholarship globe" />
            <div className="globe-3d-hud-hint">
              <Globe size={13} />
              <span>Drag to rotate 3D Globe &bull; Live Orbital Paths</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
