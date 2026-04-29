import React, { useState } from 'react';
import { Plane, Hotel, Utensils } from "lucide-react"; // optional icons

function App() {
  const [formData, setFormData] = useState({
    originCountry: '',
    cities: '',
    duration: '',
    travelers: '',
    interests: '',
    dietary: ''
  });
  const [itinerary, setItinerary] = useState(null);
  const [step, setStep] = useState('form');

  async function generate() {
    try {
      const res = await fetch('https://helix-travel-production.up.railway.app/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originCountry: formData.originCountry,
          cities: formData.cities.split(',').map(c => c.trim()),
          duration: Number(formData.duration),
          travelers: Number(formData.travelers),
          interests: formData.interests.split(',').map(i => i.trim()),
          dietary: formData.dietary
        })
      });

      const json = await res.json();
      setItinerary(json);
      setStep('result');
    } catch (err) {
      console.error(err);
      alert('Failed to fetch itinerary');
    }
  }

  return (
    <div style={{ padding: 20 }}>
      {step === 'form' && (
        <div>
          <h2>Trip Planner</h2>
          <input placeholder="Origin Country" onChange={e => setFormData({...formData, originCountry: e.target.value})} /><br/>
          <input placeholder="Cities (comma separated)" onChange={e => setFormData({...formData, cities: e.target.value})} /><br/>
          <input placeholder="Duration (days)" onChange={e => setFormData({...formData, duration: e.target.value})} /><br/>
          <input placeholder="Travelers" onChange={e => setFormData({...formData, travelers: e.target.value})} /><br/>
          <input placeholder="Interests (comma separated)" onChange={e => setFormData({...formData, interests: e.target.value})} /><br/>
          <input placeholder="Dietary preference" onChange={e => setFormData({...formData, dietary: e.target.value})} /><br/>
          <button onClick={generate}>Generate Itinerary</button>
        </div>
      )}

      {step === 'result' && itinerary && (
        <div>
          <h2>{itinerary.title}</h2>
          <p>{itinerary.overview}</p>
          <h3>Route: {itinerary.route}</h3>

          <h3>Budget</h3>
          <p>Total: {itinerary.budget?.totalEstimate}</p>
          <p>Per Person/Day: {itinerary.budget?.perPersonPerDay}</p>

          <h3>Daily Plan</h3>
          {itinerary.days?.map((day, index) => (
            <div key={index} style={{
              backgroundColor: '#f9f9f9',
              padding: '15px',
              marginBottom: '10px',
              borderRadius: '8px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
            }}>
              <h4>Day {day.day} — {day.city}</h4>
              <p><em>{day.theme}</em></p>

              <h5><Plane size={16}/> Activities</h5>
              <ul>
                {day.activities.map((act, i) => (
                  <li key={i}>
                    {act.time} — {act.activity} ({act.address})  
                    <br/><small>{act.description}</small>
                  </li>
                ))}
              </ul>

              <h5><Utensils size={16}/> Meals</h5>
              <ul>
                {day.meals.map((meal, i) => (
                  <li key={i}>
                    {meal.type}: {meal.restaurant} ({meal.address}) — {meal.cuisine}
                  </li>
                ))}
              </ul>

              {/* Affiliate buttons */}
              <div style={{ marginTop: 10 }}>
                <a href="https://www.booking.com" target="_blank" rel="noopener noreferrer">
                  <button style={{ marginRight: 10 }}>Find Hotels</button>
                </a>
                <a href="https://www.getyourguide.com" target="_blank" rel="noopener noreferrer">
                  <button style={{ marginRight: 10 }}>Book Activities</button>
                </a>
                <a href="https://www.airalo.com" target="_blank" rel="noopener noreferrer">
                  <button>Get eSIM</button>
                </a>
              </div>
            </div>
          ))}

          <button onClick={() => setStep('form')}>Back</button>
        </div>
      )}
    </div>
  );
}

export default App;


