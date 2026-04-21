 import Card from '@mui/material/Card';
import './InfoBox.css'
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
 export default function InfoBox({info}){
    const rain="https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cmFpbnxlbnwwfHwwfHx8MA%3D%3D";
    const hot="https://images.unsplash.com/photo-1662272402017-841a1a79f02e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG90JTIwdGVtcCUyMHN1biUyMG5hdHVyZXxlbnwwfHwwfHx8MA%3D%3D";
    const cold="https://plus.unsplash.com/premium_photo-1769099603678-310f38b84d54?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aHVtaWRpdHklMjBpY2V8ZW58MHx8MHx8fDA%3D";
    return(

        <div className="InfoBox">
            
            <div className='cardContainer'>
  <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80?rain:info.temp>15?hot:cold}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
      {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
    <div>
    <p>    Temperature={info.temp}&deg;C</p>
    <p>   humitity:{info.humidity}</p>
    <p>MinTemp:{info.tempMin}&deg;C</p>
    <p>MaxTemp:{info.tempMax}&deg;C</p>
    <p>the weather can be described as {info.weather} andfeelsLike:{info.feelslike}&deg;C</p>
    <p>

    </p>
    </div>
        </Typography>
      </CardContent>
     
    </Card>
</div>
            
        </div>
    )
 }