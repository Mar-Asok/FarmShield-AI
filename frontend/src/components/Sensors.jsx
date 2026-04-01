import { useEffect, useState } from 'react'
import axios from 'axios'

function Sensors() {
  const [readings, setReadings] = useState([])

  const fetchReadings = () => {
    axios.get('http://127.0.0.1:8000/api/sensors/')
      .then(res => setReadings(res.data))
      .catch(err => console.error('Failed to fetch sensor readings:', err))
  }

  useEffect(() => {
    fetchReadings()

    const interval = setInterval(fetchReadings, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="panel-card">
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a' }}>
          Sensor Readings
        </h2>
        <p style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>
          {readings.length} readings recorded • auto-updated from sensors
        </p>
      </div>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Farmer ID</th>
            <th>Soil Moisture</th>
            <th>Soil Temp</th>
            <th>Soil pH</th>
            <th>Air Temp</th>
            <th>Humidity</th>
            <th>Leaf Wetness</th>
            <th>Timestamp</th>
          </tr>
        </thead>

        <tbody>
          {readings.length === 0 ? (
            <tr>
              <td
                colSpan="9"
                style={{
                  textAlign: 'center',
                  padding: '2rem',
                  color: '#aaa'
                }}
              >
                No sensor readings yet.
              </td>
            </tr>
          ) : (
            readings.map((r, index) => (
              <tr key={r.id}>
                <td>{index + 1}</td>
                <td>{r.farmer}</td>
                <td>{r.soil_moisture}</td>
                <td>{r.soil_temp ?? r.soil_temperature}</td>
                <td>{r.soil_ph}</td>
                <td>{r.air_temp ?? r.air_temperature}</td>
                <td>{r.humidity}</td>
                <td>{r.leaf_wetness}</td>
                <td>{r.timestamp}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Sensors