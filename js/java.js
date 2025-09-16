let loader = document.getElementById("loader");
let search = document.getElementById("search");
let submit = document.getElementById("submit");
let rowData = document.querySelector(".row");
let forecast=[];
async function weather(location) {
  try {
    loader.classList.replace("d-none", "d-flex");

    let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=69faf176b315406f9fd162934251609&q=${location}&days=3`);
    let data = await response.json();
    console.log(data);
    forecast = data.forecast.forecastday;
    display(data);

  } catch (err) {
    console.error("Fetch error:", err);
    rowData.innerHTML = `<div class="alert alert-danger w-50 text-center">${location} No Match any Location</div>`;
  } finally {
    loader.classList.replace("d-flex", "d-none");
  }
}


function display(data){
  let cartona = "";
    forecast.forEach((day, index) => {
      cartona += `
      <div class="col-lg-3 p-0">
      <div class="card border-0 ${index === 0 ? "rounded-end-0" :index === 2 ? "rounded-start-0" : "rounded-0"}" id="${index === 1 ? "middle" : ""}">
        <div class="card-header d-flex justify-content-between">
          <h4 id="dayName">${new Date(day.date).toLocaleDateString("en-US", { weekday: "long" })}</h4>
          <h4 id="dateName">${day.date}</h4>
        </div>
        <div class="card-body text-center">
        <h3 id="nameGover">${data.location.name}</h3>
        <p id="degree" class="fs-3">${day.day.avgtemp_c}°C</p>
        <img src="https:${day.day.condition.icon}" alt="">
        <p id="discDegree">${day.day.condition.text}</p>
        </div>
        <div class="card-footer ${index === 1 ? "p-2" : ""}">
          <span class="me-3"><i class="fa-solid fa-umbrella"></i> ${day.day.daily_chance_of_rain}%</span>
          <span class="me-3"><i class="fa-solid fa-wind"></i> ${day.day.maxwind_kph} km/h</span>
          <span class="me-3"><i class="fa-solid fa-compass"></i> ${day.day.condition.text}</span>
        </div>
        </div>
        </div>
      `;
    });

    rowData.innerHTML = cartona;
}

submit.addEventListener("click", function () {
  if(search.value != "" && verifyLocationInput(search.value)){
  weather(search.value);
  }
  else{
    getLocation()
  }
});


function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
  } else {
    alert( "Geolocation is not supported by this browser.");
  }
}


function success(position) {
  var lat =  position.coords.latitude;
  var long =  position.coords.longitude;
  weather(`${lat},${long}`)
}

function error() {
  alert("Sorry, no position available. choose allow to specify your location");
}

function verifyLocationInput(input) {
  if (!/^[a-zA-Z\s]+$/.test(input.trim())) {
    alert("⚠️ Location name must contain only letters.");
    return false;
  }
  if (input.trim().length < 2 || input.trim().length > 50) {
    alert("⚠️ Location name should be between 2 and 50 characters.");
    return false;
  }
  return true;
}
