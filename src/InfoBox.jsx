import "./InfoBox.css";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({ info }) {
    const SUMMER_URL = "https://img.magnific.com/free-photo/green-field-with-sunny-day_1160-940.jpg?semt=ais_hybrid&w=740&q=80";
    const COLD_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFGsbpwDFK2FSYWsuT-fqqQmTzJjE1Zf_CYAyfSfyfzA&s=10";
    const RAINY_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZNdPGPQ08Veynx60Kq45NI6WVZfXkbMVdlKOY6XaBbw&s=10";

    return (
        <div className="InfoBox">
            <br></br>
            <div className="cardContainer">
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={info.humidity > 95 ? RAINY_URL : info.temp > 15 ? SUMMER_URL : COLD_URL}
                        title="Weather Image"/>
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}
                            {info.humidity > 95 ? <ThunderstormIcon/> : info.temp > 15 ? <SunnyIcon/> : <AcUnitIcon/>}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ color: 'text.secondary' }}
                            component={"span"}>
                            <p>Temperature = {info.temp}&deg;C</p>
                            <p>Feels like = {info.feelsLike}&deg;C</p>
                            <p>Humidity = {info.humidity}</p>
                            <p>Min Temp = {info.tempMin}</p>
                            <p>Max Temp = {info.tempMax}</p>
                            <p>Weather = {info.weather}</p>
                        </Typography>
                        <Typography
                            className="lastUpdated"
                            sx={{
                                color: "white",
                                textAlign: "center",
                                marginTop: "15px",
                                fontSize: "13px"
                            }}>
                            Last Updated: {info.lastUpdated}
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}