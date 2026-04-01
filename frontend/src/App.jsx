import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import Farmers from './components/Farmers'
import Sensors from './components/Sensors'
import Crops from './components/Crops'
import Predictions from './components/Predictions'
import './App.css'

const pages = ['dashboard', 'farmers', 'crops', 'sensors', 'predictions']

function Dashboard({ farmers, crops, sensors, predictions }) {
  const highRiskCount = predictions.filter(
    p => p.risk_level?.toLowerCase() === 'high'
  ).length

  const avgSoilMoisture = sensors.length
    ? (
        sensors.reduce((sum, s) => sum + Number(s.soil_moisture || 0), 0) /
        sensors.length
      ).toFixed(1)
    : '0.0'

  const avgHumidity = sensors.length
    ? (
        sensors.reduce((sum, s) => sum + Number(s.humidity || 0), 0) /
        sensors.length
      ).toFixed(1)
    : '0.0'

  const latestPredictions = [...predictions].slice(-3).reverse()
  const latestSensors = [...sensors].slice(-3).reverse()

  return (
    <div className="dashboard-page">
      <section className="hero-card">
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="hero-badge">Live Monitoring</span>
            <h1>FarmShield AI Dashboard</h1>
            <p>
              Smart overview of crop monitoring, sensor activity, and AI-based
              disease risk insights.
            </p>

            <div className="hero-chips">
              <span>{farmers.length} Farmers</span>
              <span>{crops.length} Crops</span>
              <span>{sensors.length} Readings</span>
              <span>{highRiskCount} High Risk Alerts</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <p>Total Farmers</p>
          <h3>{farmers.length}</h3>
          <span>Registered profiles</span>
        </div>
        <div className="stat-card">
          <p>Total Crops</p>
          <h3>{crops.length}</h3>
          <span>Tracked crop records</span>
        </div>
        <div className="stat-card">
          <p>Avg Soil Moisture</p>
          <h3>{avgSoilMoisture}%</h3>
          <span>Across sensor entries</span>
        </div>
        <div className="stat-card danger">
          <p>High Risk Predictions</p>
          <h3>{highRiskCount}</h3>
          <span>Requires attention</span>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="panel-card">
          <div className="panel-header">
            <h2>AI Smart Insights</h2>
            <span className="status-pill success">Active</span>
          </div>
          <div className="insight-list">
            <div className="insight-item">
              <strong>Humidity Status</strong>
              <p>Average humidity is {avgHumidity}%, which may affect fungal disease risk.</p>
            </div>
            <div className="insight-item">
              <strong>Moisture Monitoring</strong>
              <p>Average soil moisture is {avgSoilMoisture}%. Review low-moisture zones if values continue to drop.</p>
            </div>
            <div className="insight-item">
              <strong>Prediction Watch</strong>
              <p>{highRiskCount} high-risk prediction(s) detected. Prioritize field inspection and treatment planning.</p>
            </div>
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h2>Critical Alerts</h2>
            <span className="status-pill warning">Needs Review</span>
          </div>
          <div className="alert-list">
            {latestPredictions.length === 0 ? (
              <p className="empty-text">No alerts yet.</p>
            ) : (
              latestPredictions.map(item => (
                <div className="alert-item" key={item.id}>
                  <div>
                    <strong>{item.disease}</strong>
                    <p>Farmer #{item.farmer} • Sensor #{item.sensor}</p>
                  </div>
                  <span className={`risk-badge ${item.risk_level?.toLowerCase()}`}>
                    {item.risk_level}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="panel-card">
          <div className="panel-header">
            <h2>Recent Sensor Activity</h2>
          </div>
          <div className="activity-list">
            {latestSensors.length === 0 ? (
              <p className="empty-text">No recent sensor readings.</p>
            ) : (
              latestSensors.map(item => (
                <div className="activity-item" key={item.id}>
                  <strong>Reading #{item.id}</strong>
                  <p>
                    Soil Moisture: {item.soil_moisture}% • Humidity: {item.humidity}% •
                    Air Temp: {item.air_temperature}°C
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h2>Quick Summary</h2>
          </div>
          <div className="summary-boxes">
            <div className="summary-mini">
              <span>Profiles</span>
              <strong>{farmers.length}</strong>
            </div>
            <div className="summary-mini">
              <span>Crop Records</span>
              <strong>{crops.length}</strong>
            </div>
            <div className="summary-mini">
              <span>Sensor Logs</span>
              <strong>{sensors.length}</strong>
            </div>
            <div className="summary-mini">
              <span>Predictions</span>
              <strong>{predictions.length}</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [farmers, setFarmers] = useState([])
  const [crops, setCrops] = useState([])
  const [sensors, setSensors] = useState([])
  const [predictions, setPredictions] = useState([])

  const fetchDashboardData = async () => {
    try {
      const [farmersRes, cropsRes, sensorsRes, predictionsRes] = await Promise.all([
        axios.get('http://127.0.0.1:8000/api/farmers/'),
        axios.get('http://127.0.0.1:8000/api/crops/'),
        axios.get('http://127.0.0.1:8000/api/sensors/'),
        axios.get('http://127.0.0.1:8000/api/predictions/')
      ])

      setFarmers(farmersRes.data)
      setCrops(cropsRes.data)
      setSensors(sensorsRes.data)
      setPredictions(predictionsRes.data)
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const pageTitle = useMemo(() => {
    if (activePage === 'dashboard') return 'Dashboard'
    return activePage.charAt(0).toUpperCase() + activePage.slice(1)
  }, [activePage])

  return (
    <div className="app-shell">
      <nav className="topbar">
  <div className="brand brand-text-only">
    <div>
      <h2>FarmShield AI</h2>
      <p>Smart crop monitoring system</p>
    </div>
  </div>

  <div className="nav-links">
    {pages.map(page => (
      <button
        key={page}
        onClick={() => setActivePage(page)}
        className={activePage === page ? 'nav-btn active' : 'nav-btn'}
      >
        {page}
      </button>
    ))}
  </div>
</nav>

      {activePage !== 'dashboard' && (
        <section className="page-banner">
          <div>
            <span className="banner-label">FarmShield AI</span>
            <h1>{pageTitle}</h1>
            <p>Manage and monitor your {activePage} data more efficiently.</p>
          </div>
        </section>
      )}

      <main className="main-content">
        {activePage === 'dashboard' && (
          <Dashboard
            farmers={farmers}
            crops={crops}
            sensors={sensors}
            predictions={predictions}
          />
        )}

        {activePage === 'farmers' && <Farmers />}
        {activePage === 'crops' && <Crops />}
        {activePage === 'sensors' && <Sensors />}
        {activePage === 'predictions' && <Predictions />}
      </main>
    </div>
  )
}

export default App