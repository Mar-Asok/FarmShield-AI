import { useEffect, useState } from 'react'
import axios from 'axios'

function Crops() {
  const [crops, setCrops] = useState([])
  const [farmer, setFarmer] = useState('')
  const [cropName, setCropName] = useState('')
  const [area, setArea] = useState('')
  const [plantingDate, setPlantingDate] = useState('')
  const [expectedHarvest, setExpectedHarvest] = useState('')
  const [showForm, setShowForm] = useState(false)

  const fetchCrops = () => {
    axios.get('http://127.0.0.1:8000/api/crops/')
      .then(res => setCrops(res.data))
  }

  useEffect(() => { fetchCrops() }, [])

  const addCrop = () => {
    axios.post('http://127.0.0.1:8000/api/crops/', {
      farmer,
      crop_name: cropName,
      area_hectares: area,
      planting_date: plantingDate,
      expected_harvest: expectedHarvest
    }).then(() => {
      fetchCrops()
      setFarmer('')
      setCropName('')
      setArea('')
      setPlantingDate('')
      setExpectedHarvest('')
      setShowForm(false)
    })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a' }}>Crop Data</h2>
          <p style={{ fontSize: '13px', color: '#888', marginTop: '2px' }}>{crops.length} crops registered</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Crop'}
        </button>
      </div>

      {showForm && (
        <div style={{
          background: 'white', padding: '1.5rem', borderRadius: '10px',
          marginBottom: '1.5rem', boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
        }}>
          <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '1rem', color: '#1a1a1a' }}>New Crop</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Farmer ID</label>
              <input style={{ width: '100%' }} placeholder="e.g. 1" value={farmer} onChange={e => setFarmer(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Crop Name</label>
              <input style={{ width: '100%' }} placeholder="e.g. Rice" value={cropName} onChange={e => setCropName(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Area (hectares)</label>
              <input style={{ width: '100%' }} placeholder="e.g. 2.5" value={area} onChange={e => setArea(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Planting Date</label>
              <input style={{ width: '100%' }} type="date" value={plantingDate} onChange={e => setPlantingDate(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>Expected Harvest</label>
              <input style={{ width: '100%' }} type="date" value={expectedHarvest} onChange={e => setExpectedHarvest(e.target.value)} />
            </div>
          </div>
          <button onClick={addCrop}>Save Crop</button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Farmer ID</th>
            <th>Crop Name</th>
            <th>Area (ha)</th>
            <th>Planting Date</th>
            <th>Expected Harvest</th>
          </tr>
        </thead>
        <tbody>
          {crops.length === 0 ? (
            <tr><td colSpan="6" style={{ textAlign: 'center', color: '#aaa', padding: '2rem' }}>No crops added yet.</td></tr>
          ) : (
            crops.map(c => (
              <tr key={c.id}>
                <td style={{ color: '#aaa', fontSize: '13px' }}>{c.id}</td>
                <td>{c.farmer}</td>
                <td style={{ fontWeight: '500' }}>{c.crop_name}</td>
                <td>{c.area_hectares}</td>
                <td>{c.planting_date}</td>
                <td>{c.expected_harvest}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Crops