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
        renderCurrent(weather);
        renderForecast(forecast);
        cityInput.value = "تهران، تهران";
    } else if (city === "شیراز") {
        renderCurrent(shirazWeather);
        renderForecast(shirazForecast);
        cityInput.value = "شیراز، فارس";
    }

    cityList.hidden = true;
    overlay.hidden = true;
    convertPageNumbers();
}
const cityButtons = document.querySelectorAll("#city-list button");

for (const button of cityButtons) {
    button.addEventListener("click", function () {
        selectCity(button.textContent.trim());
    });
}
selectCity("تهران");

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
