// weather form
const weatherForm = document.querySelector(".weatherForm")
const cityInput = document.querySelector(".cityInput")
const card = document.querySelector(".card")
const apikey = "3878aabe6d846c4ffdd8b7aee961b3e4"

//The async keyword lets you use await inside this function.
weatherForm.addEventListener("submit", async function(event){   //When the form is submitted, func inside runs
    event.preventDefault();  // Prevents form from refreshing the page

    const city = cityInput.value;  // Gets the user's input    // #(.value ask)

    if(city){
        try{
            const weatherData = await getWeatherData(city);  // Calls a function getWeatherData() and Waits for data
            displayWeatherInfo(weatherData);  //Passes the weather data to another function named 
        }                                    //displayWeatherInfo() and  Show result using the data on page
        catch(error){   // If the try block had an error this part runs.
            console.log(error);  //Logs the error in your browser’s console — useful for debugging.
            displayError(error);  //Calls a function to show an error message to the user
        }
    }
    else{
        displayError("Please enter a city")  
    }
} );


async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const response = await fetch(apiUrl);
    console.log(response);

    if(!response.ok){   //#
        throw new Error("Could not fetch weather data")
    }
     return await response.json(); //#
}


function displayWeatherInfo(data){

    const { name: city, 
            main: {temp, humidity},
            weather:[{description, id}]} = data;

    card.textContent = "";
    card.style.display= "flex";

    const cityDisplay = document.createElement("h1")
    const tempDisplay = document.createElement("p")
    const humidityDisplay = document.createElement("p")
    const descDisplay = document.createElement("p")
    const weatherEmoji = document.createElement("p")

    cityDisplay.textContent = city;
    tempDisplay.textContent=  `${(temp - 273.15).toFixed(1)}°C`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay")
    tempDisplay.classList.add("tempDisplay")
    humidityDisplay.classList.add("humidityDisplay")
    descDisplay.classList.add("descDisplay")
    weatherEmoji.classList.add("weatherEmoji")

    card.appendChild(cityDisplay)
    card.appendChild(tempDisplay)
    card.appendChild(humidityDisplay)
    card.appendChild(descDisplay)
    card.appendChild(weatherEmoji)

}

function getWeatherEmoji(weatherId){
    switch(true){
        case(weatherId >= 200 && weatherId < 300):
            return "⛈️";
         case(weatherId >= 300 && weatherId < 400):
            return "🌧️";

         case(weatherId >= 500 && weatherId < 600):
            return "🌧️";

        case(weatherId >= 600 && weatherId < 700):
            return "❄️";
         case(weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case(weatherId == 800):
            return "☀️";
         case(weatherId >= 801 && weatherId < 810):
            return "☁️";
        default:
             return "❓🛸"
    }

}

function displayError(message){
    const errorDisplay = document.createElement("p");  //Creates a new paragraph (<p>) element in JavaScript.
    errorDisplay.textContent = message;  //Sets the paragraph's visible text to the error message passed into the function.
    errorDisplay.classList.add("errorDisplay")  //Adds a CSS class (errorDisplay) for custom styling (like red color or bold).

    card.textContent= "";  //Clears any existing content inside the card element
    card.style.display= "flex"; //Makes sure the card container is visible and in flex layout, in case it was hidden before.
    card.appendChild(errorDisplay);  //Adds the newly created error <p> into the card div so it shows up on screen.

}