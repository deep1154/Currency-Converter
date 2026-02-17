const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const form = document.querySelector("form");

// Populate dropdowns
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }

        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
        updateExchangeRate();
    });
}

// Update Exchange Rate
const updateExchangeRate = async () => {
    let amountInput = document.querySelector(".amount input");
    let amtVal = amountInput.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amountInput.value = "1";
    }

    try {
        const response = await fetch(
            `https://open.er-api.com/v6/latest/${fromCurr.value}`
        );

        const data = await response.json();

        if (data.result !== "success") {
            throw new Error("API Error");
        }

        const rate = data.rates[toCurr.value];

        const finalAmount = amtVal * rate;

        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

    } catch (error) {
        console.error(error);
        msg.innerText = "Error fetching exchange rate";
    }
};

// Update Flag
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];

    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

// Prevent form reload
form.addEventListener("submit", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

// Load default rate on page load
window.addEventListener("load", () => {
    updateExchangeRate();
});
