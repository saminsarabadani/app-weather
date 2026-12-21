const cityCoordinates = {
  تهران: { latitude: 35.69, longitude: 51.39 },
  شیراز: { latitude: 29.59, longitude: 52.58 },
};
const weather = {};
let forecastData = [];
function getForecastIcon(item) {
  const isNight = main.classList.contains("night");

  if (isNight && item.code === 0) {
    return '<img src="images/moon.svg" alt="ماه">';
  }

  if (isNight && (item.code === 1 || item.code === 2)) {
    return '<img src="images/moon-cloud.svg" alt="ماه پشت ابر">';
  }

  return item.icon;
}
function renderForecast(data) {
  const list = document.querySelector(".forecast-list");
  list.innerHTML = "";

  for (const item of data) {
    const row = document.createElement("div");
    row.className = "forecast-row";
    row.innerHTML = `
            <span>${item.day}</span>
            <span class="condition">${getForecastIcon(item)}</span>
            <span>حداکثر <bdi dir="ltr">${item.max}°</bdi></span>
            <span>حداقل <bdi dir="ltr">${item.min}°</bdi></span>
        `;
    list.appendChild(row);
  }
}
function updateWeatherIcon() {
  const isNight = main.classList.contains("night");

  if (isNight && weather.code === 0) {
    document.querySelector(".weather-icon").innerHTML =
      '<img src="images/moon.svg" width="130" alt="ماه">';
  } else if (weather.code === 0) {
    document.querySelector(".weather-icon").innerHTML =
      '<img src="images/sun.svg" width="130" alt="خورشید">';
  } else if (isNight && (weather.code === 1 || weather.code === 2)) {
    document.querySelector(".weather-icon").innerHTML =
      '<img src="images/moon-cloud.svg" alt="نیمه ابری">';
  } else {
    document.querySelector(".weather-icon").innerHTML = weather.icon;
  }
}
function renderCurrent(data) {
  updateWeatherIcon();

  document.querySelector("#message").textContent = data.city;

  document.querySelector("#temp").textContent = `${data.temperature}°`;

  document.querySelector("#description").textContent = data.description;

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
  localStorage.setItem("city", city);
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
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

  let node;
  while ((node = walker.nextNode())) {
    node.nodeValue = toPersianNumbers(node.nodeValue);
  }
}

convertPageNumbers();
const weatherCodes = {
  0: {
    description: "آسمان صاف",
    icon: '<img src="images/sun.svg" alt="آسمان صاف">',
    nightIcon: "🌙",
  },
  1: {
    description: "عمدتاً صاف",
    icon: '<img src="images/sun-cloud.svg" alt="عمدتاً صاف">',
  },
  2: {
    description: "نیمه ابری",
    icon: '<img src="images/sun-cloud.svg" alt="نیمه ابری">',
  },
  3: {
    description: "ابری",
    icon: '<img src="images/cloud.svg" alt="ابری">',
  },
  45: {
    description: "مه‌آلود",
    icon: "🌫️",
  },
  48: {
    description: "مه یخ‌زن",
    icon: "🌫️",
  },
  51: {
    description: "نم‌نم باران خفیف",
    icon: '<img src="images/cloud-little-rain.svg" alt="نم‌نم باران خفیف">',
  },
  53: {
    description: "نم‌نم باران متوسط",
    icon: '<img src="images/cloud-mid-rain.svg" alt="نم‌نم باران متوسط">',
  },
  55: {
    description: "نم‌نم باران شدید",
    icon: '<img src="images/cloud-big-rain.svg" alt="نم‌نم باران شدید">',
  },
  56: {
    description: "نم‌نم باران یخ‌زن خفیف",
    icon: '<img src="images/cloud-little-rain.svg" alt="نم‌نم باران یخ‌زن خفیف">',
  },
  57: {
    description: "نم‌نم باران یخ‌زن شدید",
    icon: '<img src="images/cloud-big-rain.svg" alt="نم‌نم باران یخ‌زن شدید">',
  },
  61: {
    description: "باران خفیف",
    icon: '<img src="images/cloud-little-rain.svg" alt="باران خفیف">',
  },
  63: {
    description: "باران متوسط",
    icon: '<img src="images/cloud-mid-rain.svg" alt="باران متوسط">',
  },
  65: {
    description: "باران شدید",
    icon: '<img src="images/cloud-big-rain.svg" alt="باران شدید">',
  },
  66: {
    description: "باران یخ‌زن خفیف",
    icon: '<img src="images/cloud-little-rain.svg" alt="باران یخ‌زن خفیف">',
  },
  67: {
    description: "باران یخ‌زن شدید",
    icon: '<img src="images/cloud-big-rain.svg" alt="باران یخ‌زن شدید">',
  },
  71: {
    description: "برف خفیف",
    icon: '<img src="images/cloud-little-snow.svg" alt="برف خفیف">',
  },
  73: {
    description: "برف متوسط",
    icon: '<img src="images/cloud-mid-snow.svg" alt="برف متوسط">',
  },
  75: {
    description: "برف شدید",
    icon: '<img src="images/cloud-snow.svg" alt="برف شدید">',
  },
  77: {
    description: "دانه‌های برف",
    icon: '<img src="images/cloud-little-snow.svg" alt="دانه‌های برف">',
  },
  80: {
    description: "رگبار خفیف",
    icon: '<img src="images/cloud-little-rain.svg" alt="رگبار خفیف">',
  },
  81: {
    description: "رگبار متوسط",
    icon: '<img src="images/cloud-mid-rain.svg" alt="رگبار متوسط">',
  },
  82: {
    description: "رگبار شدید",
    icon: '<img src="images/cloud-big-rain.svg" alt="رگبار شدید">',
  },
  85: {
    description: "رگبار برف خفیف",
    icon: '<img src="images/cloud-little-snow.svg" alt="رگبار برف خفیف">',
  },
  86: {
    description: "رگبار برف شدید",
    icon: '<img src="images/cloud-snow.svg" alt="رگبار برف شدید">',
  },
  95: {
    description: "رعد و برق",
    icon: '<img src="images/cloud-zap.svg" alt="رعد و برق">',
  },
  96: {
    description: "رعد و برق با تگرگ خفیف",
    icon: '<img src="images/cloud-hailstone.svg" alt="تگرگ خفیف">',
  },
  99: {
    description: "رعد و برق با تگرگ شدید",
    icon: '<img src="images/cloud-hailstone.svg" alt="تگرگ شدید">',
  },
};
let hasWeatherData = false;
async function getWeather(city) {
  document.querySelector("#error-message").hidden = true;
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
    const newForecast = [];
    for (let i = 1; i <= 6; i++) {
      newForecast.push({
        max: data.daily.temperature_2m_max[i],
        min: data.daily.temperature_2m_min[i],
        code: data.daily.weather_code[i],
        icon: weatherCodes[data.daily.weather_code[i]]?.icon ?? "❓",
        day: new Date(data.daily.time[i]).toLocaleDateString("fa-IR", {
          weekday: "long",
        }),
      });
    }
    weather.city = city;
    weather.temperature = data.current.temperature_2m;
    weather.min = data.daily.temperature_2m_min[0];
    weather.max = data.daily.temperature_2m_max[0];
    const code = data.current.weather_code;
    weather.description = weatherCodes[code]?.description ?? "نامشخص";
    weather.icon = weatherCodes[code]?.icon ?? "❓";
    weather.code = code;
    renderCurrent(weather);
    forecastData = newForecast;
    renderForecast(forecastData);
    hasWeatherData = true;

    convertPageNumbers();
    document.querySelector(".loader").hidden = true;
    document.querySelector(".content").style.display = "";
    document.querySelector("#date").style.visibility = "";
  } catch (error) {
    console.log(error);
    document.querySelector(".loader").hidden = true;
    if (hasWeatherData) {
      document.querySelector(".content").style.display = "";
      document.querySelector("#date").style.visibility = "";
    }
    const errorMessage = document.querySelector("#error-message");
    errorMessage.textContent = hasWeatherData
      ? "دریافت اطلاعات جدید ناموفق بود. اطلاعات قبلی نمایش داده می‌شود. لطفاً دوباره شهر را انتخاب کنید."
      : "اتصال اینترنت خود را بررسی کنید و دوباره شهر را انتخاب کنید.";
    errorMessage.hidden = false;
  }
}

const savedCity = localStorage.getItem("city");
selectCity(savedCity || "تهران");
const main = document.querySelector("main");

function updateTheme() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 18) {
    main.classList.remove("night");
  } else {
    main.classList.add("night");
  }
  if (hasWeatherData) {
    updateWeatherIcon();
    renderForecast(forecastData);
    convertPageNumbers();
  }
}

updateTheme();
setInterval(updateTheme, 60000);
const formatter = new Intl.DateTimeFormat("fa-IR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Tehran",
});

function updateDate() {
  document.querySelector("#date").textContent = formatter.format(new Date());
}

updateDate();
setInterval(updateDate, 60000);
