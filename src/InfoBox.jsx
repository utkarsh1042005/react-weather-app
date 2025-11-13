import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import "./InfoBox.css"
export default function InfoBox({info}){

    let images={
        clear_sky:"https://images.unsplash.com/photo-1640888760062-731cf8fa1412?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNsZWFyJTIwc2t5fGVufDB8fDB8fHww",
        hot_sky:"https://images.unsplash.com/photo-1447601932606-2b63e2e64331?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D",
        cold_sky:"https://images.unsplash.com/photo-1616951849649-74dd2dd7e662?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww",
        rain_sky:"https://images.unsplash.com/photo-1501691223387-dd0500403074?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFpbnxlbnwwfHwwfHx8MA%3D%3D"
    }
    return(
        <div className="InfoBox">
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
            info.humidity>80 
            ? images.rain_sky
            : info.temp >30
            ? images.hot_sky
            : info.temp>20 
            ? images.clear_sky
            :images.cold_sky
            
        }
        title={info.city}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
        {info.city} {
            info.humidity>80 
            ? <ThunderstormIcon/>
            : info.temp >30
            ? <SunnyIcon/>
            :<AcUnitIcon/>
        }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
            <div className='Info-content'>
        <p>Temperature is {info.temp}</p>
        <p>Minimum Temperature is {info.tempMin}&deg;C</p>    
        <p>Maximum Temperature is {info.tempMax}&deg;C</p>    
        <p> Humidity is {info.humidity} </p>
        <p>The Weather can be descripted as <i>{info.weather}</i> & it feels like {info.feelsLike}&deg;C outside</p>
        </div>
        </Typography>
      </CardContent>
        </Card>
        </div>
    )
}