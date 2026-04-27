import { useState, useEffect } from 'react'
import '../styles/Dashboard.css'

const API = "http://localhost:8080/api/cities";

const AdminDashboard = ({ user, onLogout }) => {
  const [cities, setCities] = useState([])

  const [form, setForm] = useState({
    name: "",
    services: "",
    infrastructure: "",
    amenities: ""
  })

  // Load data
  const loadCities = () => {
    fetch(API)
      .then(res => res.json())
      .then(data => setCities(data))
  }

  useEffect(() => {
    loadCities()
  }, [])

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Add city
  const addCity = () => {
    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    }).then(() => {
      loadCities()
      setForm({ name: "", services: "", infrastructure: "", amenities: "" })
    })
  }

  // Delete city
  const deleteCity = (id) => {
    fetch(API + "/" + id, {
      method: "DELETE"
    }).then(() => loadCities())
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Smart City Admin Portal</h1>
          <div className="user-section">
            <span className="user-name">Admin: {user.username}</span>
            <button onClick={onLogout} className="logout-button">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-main">

        <h2>Add City</h2>
        <input name="name" placeholder="City Name" value={form.name} onChange={handleChange}/>
        <input name="services" placeholder="Services" value={form.services} onChange={handleChange}/>
        <input name="infrastructure" placeholder="Infrastructure" value={form.infrastructure} onChange={handleChange}/>
        <input name="amenities" placeholder="Amenities" value={form.amenities} onChange={handleChange}/>
        <button onClick={addCity}>Add City</button>

        <h2>City List</h2>
        {cities.map(city => (
          <div key={city.id} className="info-card">
            <h3>{city.name}</h3>
            <p><b>Services:</b> {city.services}</p>
            <p><b>Infrastructure:</b> {city.infrastructure}</p>
            <p><b>Amenities:</b> {city.amenities}</p>
            <button onClick={() => deleteCity(city.id)}>Delete</button>
          </div>
        ))}

      </div>
    </div>
  )
}

export default AdminDashboard