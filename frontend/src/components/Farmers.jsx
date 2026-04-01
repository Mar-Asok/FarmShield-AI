import { useEffect, useState } from 'react'
import axios from 'axios'

function Farmers() {
  const [farmers, setFarmers] = useState([])
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [location, setLocation] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  const fetchFarmers = () => {
    axios.get('http://127.0.0.1:8000/api/farmers/')
      .then(res => setFarmers(res.data))
  }

  useEffect(() => { fetchFarmers() }, [])

  const handleContactChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 11)
    setContact(value)
  }

  const isValidPhilippineMobile = (number) => {
    return /^09\d{9}$/.test(number)
  }

  const addFarmer = () => {
    if (!isValidPhilippineMobile(contact)) {
      setError('Contact number must be a valid Philippine mobile number (e.g. 09123456789).')
      return
    }

    setError('')

    axios.post('http://127.0.0.1:8000/api/farmers/', {
      name,
      contact,
      location
    }).then(() => {
      fetchFarmers()
      setName('')
      setContact('')
      setLocation('')
      setShowForm(false)
    })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a' }}>Farmer Profiles</h2>
          <p style={{ fontSize: '13px', color: '#888', marginTop: '2px' }}>{farmers.length} farmers registered</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Farmer'}
        </button>
      </div>

      {showForm && (
        <div style={{
          background: 'white',
          padding: '1.5rem',
          borderRadius: '10px',
          marginBottom: '1.5rem',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
        }}>
          <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '1rem', color: '#1a1a1a' }}>
            New Farmer
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>
                Full Name
              </label>
              <input
                style={{ width: '100%' }}
                placeholder="e.g. Juan Dela Cruz"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>
                Contact
              </label>
              <input
                style={{ width: '100%' }}
                value={contact}
                onChange={handleContactChange}
                inputMode="numeric"
                maxLength={11}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '4px' }}>
                Location
              </label>
              <input
                style={{ width: '100%' }}
                placeholder="e.g. Davao City"
                value={location}
                onChange={e => setLocation(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <p style={{ color: '#d32f2f', fontSize: '13px', marginBottom: '1rem' }}>
              {error}
            </p>
          )}

          <button onClick={addFarmer}>Save Farmer</button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Contact</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          {farmers.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center', color: '#aaa', padding: '2rem' }}>
                No farmers added yet.
              </td>
            </tr>
          ) : (
            farmers.map(f => (
              <tr key={f.id}>
                <td style={{ color: '#aaa', fontSize: '13px' }}>{f.id}</td>
                <td style={{ fontWeight: '500' }}>{f.name}</td>
                <td>{f.contact}</td>
                <td>{f.location}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Farmers