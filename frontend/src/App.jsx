import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Use relative path for Vite proxy, or fallback to full URL if env var is set
const API_BASE = import.meta.env.VITE_API_BASE_URL || ''

export default function App() {
  const mapRef = useRef(null)
  const markerRef = useRef(null)
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [output, setOutput] = useState(null)

  useEffect(() => {
    // Initialize map
    mapRef.current = L.map('map').setView([20, 0], 3)

    // Base layers
    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(mapRef.current)

    const satelliteLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: '© Esri',
        maxZoom: 19
      }
    )

    // Add layer control
    L.control.layers(
      { 'OpenStreetMap': osmLayer, 'Satellite': satelliteLayer }
    ).addTo(mapRef.current)

    mapRef.current.on('click', (e) => {
      const lat = parseFloat(e.latlng.lat.toFixed(6))
      const lon = parseFloat(e.latlng.lng.toFixed(6))
      setSelected({ lat, lon })

      if (markerRef.current) {
        markerRef.current.remove()
      }

      markerRef.current = L.marker([lat, lon]).addTo(mapRef.current)
    })

    return () => {
      mapRef.current && mapRef.current.remove()
    }
  }, [])

  useEffect(() => {
    if (selected) {
      setError(null)
      setSuccess(null)
    }
  }, [selected])

  function setDefaultDates() {
    const today = new Date()
    const twoYearsAgo = new Date(today.getFullYear() - 2, today.getMonth(), today.getDate())
    const oneYearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate())

    document.getElementById('start1').valueAsDate = twoYearsAgo
    document.getElementById('end1').valueAsDate = oneYearAgo
    document.getElementById('start2').valueAsDate = oneYearAgo
    document.getElementById('end2').valueAsDate = today
  }

  useEffect(() => setDefaultDates(), [])

  const validate = () => {
    const start1 = document.getElementById('start1').value
    const end1 = document.getElementById('end1').value
    const start2 = document.getElementById('start2').value
    const end2 = document.getElementById('end2').value

    if (!selected) {
      setError('Please select a location on the map.')
      return false
    }
    if (!start1 || !end1 || !start2 || !end2) {
      setError('Please fill all date fields.')
      return false
    }

    if (new Date(start1) >= new Date(end1)) {
      setError('Period 1: start must be before end')
      return false
    }
    if (new Date(start2) >= new Date(end2)) {
      setError('Period 2: start must be before end')
      return false
    }

    return true
  }

  const handleDetect = async () => {
    setError(null)
    setSuccess(null)
    setOutput(null)

    if (!validate()) return

    const payload = {
      lat: selected.lat,
      lon: selected.lon,
      start1: document.getElementById('start1').value,
      end1: document.getElementById('end1').value,
      start2: document.getElementById('start2').value,
      end2: document.getElementById('end2').value
    }

    setLoading(true)

    try {
      const url = `${API_BASE}/api/detect`
      console.log('🔗 Sending request to:', url)
      console.log('📦 Payload:', payload)

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      console.log('📨 Response status:', res.status)

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        const errorMsg = err.error || `Request failed (${res.status})`
        console.error('❌ API Error:', errorMsg)
        throw new Error(errorMsg)
      }

      const data = await res.json()
      console.log('✅ Response data:', data)
      setOutput(data.output || JSON.stringify(data, null, 2))
      setSuccess('Analysis completed successfully')
    } catch (err) {
      console.error('🚨 Error:', err)
      setError(err.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Deforestation Detection (React)</h1>
        <p>Click map to pick a location, choose two periods, then Detect.</p>
      </header>

      <main className="layout">
        <aside className="panel">
          <h3>Parameters</h3>

          <label>Period 1 - Start</label>
          <input id="start1" type="date" />

          <label>Period 1 - End</label>
          <input id="end1" type="date" />

          <div className="divider" />

          <label>Period 2 - Start</label>
          <input id="start2" type="date" />

          <label>Period 2 - End</label>
          <input id="end2" type="date" />

          <div className="location">Selected: {selected ? `${selected.lat}, ${selected.lon}` : 'None'}</div>

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}

          <button className="detect-btn" onClick={handleDetect} disabled={loading}>
            {loading ? 'Analyzing...' : 'Detect Deforestation'}
          </button>
        </aside>

        <section className="map-section">
          <div id="map" />
        </section>
      </main>

      <section className="results">
        <h2>Output</h2>
        <pre className="output">{output || 'No output yet'}</pre>
      </section>
    </div>
  )
}
