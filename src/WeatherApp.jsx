import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
export default function WeatherApp(){
    const [weatherInfo,SetWeatherInfo]=useState({
        city:"Pune",
        feelsLike: 27.86,
        humidity :  45,
        temp: 27.83,
        tempMax: 27.83,
        tempMin: 24.67,
        weather: "clear sky"
    })
    let updateInfo=(newinfo)=>{
        SetWeatherInfo(newinfo);
    }
    return(
        <div>
            <h2>Weather App By Utkarsh</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}