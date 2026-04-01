import { useEffect, useState } from 'react'
import axios from 'axios'

function Predictions() {
  const [predictions, setPredictions] = useState([])

  const fetchPredictions = () => {
    axios.get('http://127.0.0.1:8000/api/predictions/')
      .then(res => setPredictions(res.data))
      .catch(err => console.error('Failed to fetch predictions:', err))
  }

  useEffect(() => {
    fetchPredictions()

    // Auto-refresh every 5 seconds (AI updates feel real-time)
    const interval = setInterval(fetchPredictions, 5000)
    return () => clearInterval(interval)
  }, [])

  const riskBadge = (risk) => {
    const styles = {
      low: { background: '#e6f4ea', color: '#2d7a3a' },
      medium: { background: '#fff8e1', color: '#f59e0b' },
      high: { background: '#fdecea', color: '#d32f2f' }
    }

    return (
      <span style={{
        ...styles[risk],
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'uppercase'
      }}>
        {risk}
      </span>
    )
  }

  return (
    <div className="panel-card">

      {/* Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a' }}>
          Disease Predictions
        </h2>
        <p style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>
          {predictions.length} predictions recorded • AI-generated insights
        </p>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Farmer ID</th>
            <th>Sensor ID</th>
            <th>Disease</th>
            <th>Risk Level</th>
            <th>Recommendation</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {predictions.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center', color: '#888', padding: '2rem' }}>
                Waiting for AI prediction results...
              </td>
            </tr>
          ) : (
            predictions.map(p => (
              <tr key={p.id}>
                <td style={{ color: '#888', fontSize: '13px' }}>{p.id}</td>
                <td>{p.farmer}</td>
                <td>{p.sensor}</td>
                <td style={{ fontWeight: '500' }}>{p.disease}</td>
                <td>{riskBadge(p.risk_level)}</td>
                <td style={{ fontSize: '13px', color: '#555' }}>
                  {p.recommendation}
                </td>
                <td style={{ fontSize: '12px', color: '#666' }}>
                  {new Date(p.created_at).toLocaleString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Predictions