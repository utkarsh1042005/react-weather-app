import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
export default function SearchBox({updateInfo}){
    let [city,SetCity]=useState("");
    let [error,SetError]=useState(false);
    const API_URL="https://api.openweathermap.org/data/2.5/weather"
    const API_KEY=import.meta.env.VITE_WEATHER_API_KEY

    let getWeatherInfo=async()=>{
        try{
            let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse=await response.json();
        let result={
            city:city,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description
        }
        console.log(result)
        return result
        }
        catch(err){
            throw err;
        }
    }
    

    let handleChange=(event)=>{
        SetCity(event.target.value);
    }

    let handleSubmit=async(event)=>{
        try{
        event.preventDefault();
        console.log(city);
        SetCity("");
        let newinfo=await getWeatherInfo();
        updateInfo(newinfo);
        }
        catch (err){
            SetError(true);
        }
    }
    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
            <TextField 
            id="search-btn" 
            label="Search City"
            variant="filled" 
            required value={city}
            onChange={handleChange}/>

            <br /><br />
            <Button variant="contained" type='submit'>Search</Button>
            {error && <p style={{color:"red"}}>No Such place Exist</p>}
            </form>
        </div>
    )
}