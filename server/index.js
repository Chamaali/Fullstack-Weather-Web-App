import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());

app.get("/api/weather", async (req, res) => {
    const name = req.query;
    const result = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${name.city}`);
    const data = await result.json();
    
    const resultData = {result:data.results?.[0]};
    console.log(resultData);
    const long = resultData.result.longitude;
    const lati = resultData.result.latitude;
    console.log(long,lati);
    

    const weatherResult = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lati}&longitude=${long}&current_weather=true`);
    const weatherData = await weatherResult.json();
    console.log(weatherData);
    const temperature = weatherData.current_weather.temperature;
    const windspeed = weatherData.current_weather.windspeed;
    const condition = weatherData.current_weather.weathercode;
    res.json({temperature,windspeed,condition});

});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
