const weather = {
    city: "تهران",
    temperature: 14,
    description: "باران ملایم",
    min: 17,
    max: 21,
    icon: "🌦️"
};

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

function searchCity() {

    const input = document.querySelector("#city-input");

    const city = input.value.trim();

    if (!city) {
        input.focus();
        return;
    }

    document.querySelector("#message").textContent = city;
}

document.querySelector("#search-btn").addEventListener(
    "click",
    searchCity
);

document.querySelector("#city-input").addEventListener(
    "keydown",
    (event) => {
        if (event.key === "Enter") {
            searchCity();
        }
    }
);

renderCurrent(weather);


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
