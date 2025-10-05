// //API KEY


// export async function fetchGeocode(){
//       const cityName= document.getElementById("cityName")!; //grab the id
//      const cityElement = cityName as HTMLInputElement;
//     //  console.log(cityElement.value);
//      const geocodeUrl=`https://geocoding-api.open-meteo.com/v1/search?name=${cityElement.value}&count=10&language=en&format=json`;
    
//     // const url = `https://api.openweathermap.org/data/2.5/weather?q=${id}&appid=${api}&units=metric`;
//    //using await/async
//    try{

//       const response = await fetch(geocodeUrl);
//      if(!response.ok){
//         throw new Error("City not found");
//      }
//         const data = await response.json();
//         const longitude = data.results[0].longitude;
//         const latitude = data.results[0].latitude;
//         console.log(longitude, latitude);

//         const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,weathercode,apparent_temperature,precipitation_probability,precipitation,rain,snowfall,cloudcover,windspeed_10m&current_weather=true&timezone=auto`;
//         const weatherResponse = await fetch(url);
//         const weatherData = await weatherResponse.json();
//         const temp = weatherData.current_weather.temperature;
//         console.log(temp);
//         document.getElementById("location-info")!.innerHTML = `
//         <p>Location: ${cityElement.value}</p>
//         <p>Temperature: ${temp}°C</p>
//         `;
//         document.getElementById("weather-info")!.innerHTML = `
//         <p>Condition: ${weatherData.current_weather.weathercode}</p>
//         `;
       
    
//     // console.log(document.getElementById("showResult").classList);
//     //  const data = await response.json();
//     //  const longitude = data.results[0].longitude;
//     //  const latitude = data.results[0].latitude;
//    //console.log(longitude, latitude);
//     // const resultDiv = document.getElementById("showResult");
//     // resultDiv.style.display = "flex";
    
//     // const iconCode = data.weather[0].icon;
//     // const iconUrl = `http://openweathermap.org/img/w/${iconCode}.png`;
// //const iconElement = document.getElementById('weatherIcon'); // Assuming you have an img element with id "weatherIcon"
// //iconElement.src = iconUrl;
// // const minTempInF = Math.floor((data.main.temp_min*9/5) + 32);
// // const maxTempInF = Math.floor((data.main.temp_max*9/5) + 32);
// //             resultDiv.innerHTML = `
// //             <img src=${iconUrl}>
// //             <p>City Name: ${data.name}</p>
// //             <p>Weather Description: ${data.weather[0].description}</p>
// //             <p>Min Temp in °F: ${minTempInF}</p>
// //             <p>Max Temp in °F: ${maxTempInF}</p>`;

//     //  const countryResult = weatherData.country;
//     //  const temperatureResult = weatherData.temperature;
//     //  const humidityResult = weatherData.humidity;
//     //  const windResult = weatherData.wind;
//     //  const precipitationResult = weatherData.precipitation;

//     //  document.getElementById("city").innerHTML = cityName;
//     //  document.getElementById("country").innerHTML = countryResult;
//     //  document.getElementById("temperature").innerHTML = temperatureResult;
//     //  document.getElementById("humidity").innerHTML = humidityResult;
//     //  document.getElementById("wind").innerHTML = windResult;
//     //  document.getElementById("precipitation").innerHTML = precipitationResult;
//       }

//   catch (error){
//       console.log(error);
// //     // const resultDiv = document.getElementById("showResult");
// //     // resultDiv.innerHTML = `<h2>Invalid city name</h2>`;
//    } 
// }             
 




   
 