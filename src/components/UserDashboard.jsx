import { useState, useEffect } from 'react'
import '../styles/Dashboard.css'

const API = "http://localhost:8080/api/cities";

const UserDashboard = ({ user, onLogout }) => {
  const [cities, setCities] = useState([])

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setCities(data))
  }, [])

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Smart City Portal</h1>
          <div className="user-section">
            <span className="user-name">User: {user.username}</span>
            <button onClick={onLogout} className="logout-button">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-main">
        <h2>City Information</h2>

        {cities.map(city => (
          <div key={city.id} className="info-card">
            <h3>{city.name}</h3>
            <p><b>Services:</b> {city.services}</p>
            <p><b>Infrastructure:</b> {city.infrastructure}</p>
            <p><b>Amenities:</b> {city.amenities}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserDashboard