const cityCoordinates = {
  "تهران": { latitude: 35.69, longitude: 51.39 },
  "شیراز": { latitude: 29.59, longitude: 52.58 },
};
console.log(cityCoordinates["تهران"]);
const weather = {
    city: "تهران",
    temperature: 14,
    description: "باران ملایم",
    min: 17,
    max: 21,
    icon: "🌦️"
};
const forecast = [
    { day: "چهارشنبه", icon: "⛈️", max: 18, min: 11 },
    { day: "پنجشنبه", icon: "🌧️", max: 15, min: 10 },
    { day: "جمعه", icon: "🌩️", max: 13, min: 7 },
    { day: "شنبه", icon: "🌧️", max: 9, min: 5 },
    { day: "یکشنبه", icon: "🌦️", max: 14, min: 11 },
    { day: "دوشنبه", icon: "🌤️", max: 24, min: 17 }
];
const shirazWeather = {
    city: "شیراز",
    temperature: 25,
    description: "آفتابی",
    min: 18,
    max: 28,
    icon: "☀️"
};
const shirazForecast = [
    { day: "چهارشنبه", icon: "☀️", max: 28, min: 18 },
    { day: "پنجشنبه", icon: "☀️", max: 29, min: 19 },
    { day: "جمعه", icon: "🌤️", max: 26, min: 17 },
    { day: "شنبه", icon: "☁️", max: 24, min: 16 },
    { day: "یکشنبه", icon: "🌧️", max: 21, min: 14 },
    { day: "دوشنبه", icon: "☀️", max: 27, min: 18 }
];
function renderForecast(data) {
    const list = document.querySelector(".forecast-list");
    list.innerHTML = "";

    for (const item of data) {
        const row = document.createElement("div");
        row.className = "forecast-row";
        row.innerHTML = `
            <span>${item.day}</span>
            <span class="condition">${item.icon}</span>
            <span>حداکثر <bdi dir="ltr">${item.max}°</bdi></span>
            <span>حداقل <bdi dir="ltr">${item.min}°</bdi></span>
        `;
        list.appendChild(row);
    }
}

function renderCurrent(data) {

    document.querySelector(".weather-icon").textContent =
        data.icon;

    document.querySelector("#message").textContent =
        data.city;

    document.querySelector("#temp").textContent =
        `${data.temperature}°`;

    document.querySelector("#description").textContent =
        data.description;

  document.querySelector("#min").innerHTML =
    `حداقل <bdi dir="ltr">${data.min}°</bdi>`;

document.querySelector("#max").innerHTML =
    `حداکثر <bdi dir="ltr">${data.max}°</bdi>`;
}

const cityList = document.querySelector("#city-list");
const cityInput = document.querySelector("#city-input");
const overlay = document.querySelector("#overlay");

function toggleCityList() {
    cityList.hidden = !cityList.hidden;
    overlay.hidden = cityList.hidden;
}

cityInput.addEventListener("click", toggleCityList);

const searchBtn = document.querySelector("#search-btn");
searchBtn.addEventListener("click", toggleCityList);
function selectCity(city) {
    if (city === "تهران") {        
        cityInput.value = "تهران، تهران";
    } else if (city === "شیراز") {    
        cityInput.value = "شیراز، فارس";
    }

    cityList.hidden = true;
    overlay.hidden = true;
    getWeather(city);
}
const cityButtons = document.querySelectorAll("#city-list button");

for (const button of cityButtons) {
    button.addEventListener("click", function () {
        selectCity(button.textContent.trim());
    });
}

// تبدیل همه اعداد انگلیسی به فارسی
function toPersianNumbers(text) {
    return String(text).replace(/[0-9]/g, function (digit) {
        return "۰۱۲۳۴۵۶۷۸۹"[digit];
    });
}

// فارسی کردن اعداد تمام متن‌های صفحه
function convertPageNumbers() {
    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
    );

    let node;
    while (node = walker.nextNode()) {
        node.nodeValue = toPersianNumbers(node.nodeValue);
    }
}

convertPageNumbers();
const apiUrl = "https://api.open-meteo.com/v1/forecast?latitude=35.69&longitude=51.39&current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max,weather_code&timezone=auto&forecast_days=7";
const weatherCodes = {
    0: { description: "آفتابی", icon: "☀️" },
    1: { description: "عمدتاً صاف", icon: "🌤️" },
    2: { description: "نیمه‌ابری", icon: "⛅" },
    3: { description: "ابری", icon: "☁️" },
    45: { description: "مه‌آلود", icon: "🌫️" },
    48: { description: "مه یخ‌زن", icon: "🌫️" },
    51: { description: "نم‌نم باران خفیف", icon: "🌦️" },
    53: { description: "نم‌نم باران متوسط", icon: "🌦️" },
    55: { description: "نم‌نم باران شدید", icon: "🌧️" },
    56: { description: "نم‌نم باران یخ‌زن خفیف", icon: "🌧️" },
    57: { description: "نم‌نم باران یخ‌زن شدید", icon: "🌧️" },
    61: { description: "باران خفیف", icon: "🌧️" },
    63: { description: "باران متوسط", icon: "🌧️" },
    65: { description: "باران شدید", icon: "🌧️" },
    66: { description: "باران یخ‌زن خفیف", icon: "🌧️" },
    67: { description: "باران یخ‌زن شدید", icon: "🌧️" },
    71: { description: "برف خفیف", icon: "🌨️" },
    73: { description: "برف متوسط", icon: "🌨️" },
    75: { description: "برف شدید", icon: "❄️" },
    77: { description: "دانه‌های برف", icon: "❄️" },
    80: { description: "رگبار خفیف", icon: "🌦️" },
    81: { description: "رگبار متوسط", icon: "🌧️" },
    82: { description: "رگبار شدید", icon: "🌧️" },
    85: { description: "رگبار برف خفیف", icon: "🌨️" },
    86: { description: "رگبار برف شدید", icon: "🌨️" },
    95: { description: "رعد و برق", icon: "⛈️" },
    96: { description: "رعد و برق با تگرگ خفیف", icon: "⛈️" },
    99: { description: "رعد و برق با تگرگ شدید", icon: "⛈️" }
};
async function getWeather(city) {
    document.querySelector(".loader").hidden = false;
    document.querySelector(".content").style.display = "none";
    document.querySelector("#date").style.visibility = "hidden";
    try {
    const coordinates = cityCoordinates[city];
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_min,temperature_2m_max,weather_code&timezone=auto&forecast_days=7`;
    const response = await fetch(url);
    if (!response.ok) {
    throw new Error("HTTP " + response.status);
    }
    const data = await response.json();
    console.log(data);
    const newForecast = [];
    for (let i = 1; i <= 6; i++) {
      newForecast.push({
      max: data.daily.temperature_2m_max[i],
      min: data.daily.temperature_2m_min[i],
      icon: weatherCodes[data.daily.weather_code[i]]?.icon ?? "❓",
      day: new Date(data.daily.time[i]).toLocaleDateString("fa-IR", { weekday: "long" })
                      });
    }
    console.log(newForecast);
    weather.city = city;
    weather.temperature = data.current.temperature_2m;
    weather.min = data.daily.temperature_2m_min[0];
    weather.max = data.daily.temperature_2m_max[0];
    const code = data.current.weather_code;
    weather.description = weatherCodes[code]?.description ?? "نامشخص";
    weather.icon = weatherCodes[code]?.icon ?? "❓";
    renderCurrent(weather);
    renderForecast(newForecast);
    document.querySelector("#date").textContent =
    new Date().toLocaleDateString("fa-IR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone: "Asia/Tehran"
    });
    convertPageNumbers();
    document.querySelector(".loader").hidden = true;
    document.querySelector(".content").style.display = "";
    document.querySelector("#date").style.visibility = "";
    } catch (error) {
    console.log(error);
    document.querySelector(".loader").hidden = true;
    alert("دریافت اطلاعات ناموفق بود. اتصال اینترنت خود را بررسی کنید.");
}
}

selectCity("تهران");