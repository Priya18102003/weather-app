import { useState } from 'react'
import './App.css'
import axios from 'axios'
import weatherImage from './assets/weather2.png'
import { IoSearchOutline } from "react-icons/io5";


function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  const API_KEY = '5f12c0456824466fb565824a2f32e9e5'

  const getWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      setWeather(response.data)
      setError('')
    } catch (err) {
      setError('City not found')
      setWeather(null)
    }
  }
  const toDateFunction=()=>{
    const Months=['January','February','March','April','May','June','July','August','September','October','November','December',];
    const WeekDays=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const currentDate=new Date()
    const date=`${WeekDays[currentDate.getDay()]} ${currentDate.getDate()} ${Months[currentDate.getMonth()]}`
    return date
  }

  return (
    <div class='app' style={{
      textAlign: 'center',
      marginTop: '0 auto',
      padding: '20px',
      minHeight: '100vh',
      backgroundImage: `url(${weatherImage})`,
      backgroundSize:'cover',
      backgroundPosition: 'center',
      color:'black',
      maxWidth:'fitcontent',
    }}>
      <h1 className='style'>Weather</h1>
      <div>
        <input type='text' value={city} className='input'
         onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"/>
        <button onClick={getWeather}><IoSearchOutline />
        </button>
      </div>
      {error && <p>{error}</p>}
      {weather &&  (
        
        <div><div className='float'>
          <div className='date'>{toDateFunction()}</div>
          <h2 className='size'>Now</h2>
          <p className='color'>{weather.name}</p>
              <p className='temp'>{weather.main.temp}°C</p>
         <img  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
               alt={weather.weather[0].description}/>
                <div className='size'><p>Feel like{weather.main.feels_like}°C</p></div>
                <div> <h3><p> {weather.weather[0].description}</p></h3>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind:{weather.wind.speed}kph</p>
          </div>
        </div>
        </div>
      )}
    </div>
  )
}

export default App
