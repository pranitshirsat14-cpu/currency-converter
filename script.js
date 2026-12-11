// ===== Currency Converter =====
// Gets live rates from the free API: https://open.er-api.com/v6/latest/INR

// list of currencies for the dropdowns
const currencies = {
  INR: "Indian Rupee",
  USD: "US Dollar",
  EUR: "Euro",
  GBP: "British Pound",
  AED: "UAE Dirham",
  JPY: "Japanese Yen",
  AUD: "Australian Dollar",
  CAD: "Canadian Dollar",
  SGD: "Singapore Dollar",
  SAR: "Saudi Riyal",
  CNY: "Chinese Yuan",
  CHF: "Swiss Franc",
};

// get elements from the page
const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const swapBtn = document.getElementById("swap");
const convertBtn = document.getElementById("convert");
const resultBox = document.getElementById("result");

// fill both dropdowns with the currency list
for (const code in currencies) {
  fromSelect.innerHTML += `<option value="${code}">${code} - ${currencies[code]}</option>`;
  toSelect.innerHTML += `<option value="${code}">${code} - ${currencies[code]}</option>`;
}
fromSelect.value = "INR";
toSelect.value = "USD";

// main function: fetch rates and show the answer
async function convert() {
  const amount = parseFloat(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  // check the amount first
  if (isNaN(amount) || amount <= 0) {
    showError("Please enter an amount greater than 0.");
    return;
  }

  resultBox.className = "result";
  resultBox.textContent = "Getting latest rate...";
  convertBtn.disabled = true;

  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    if (!response.ok) {
      throw new Error("Server error " + response.status);
    }

    const data = await response.json();
    if (data.result !== "success") {
      throw new Error("API did not return rates");
    }

    const rate = data.rates[to];
    const converted = amount * rate;

    resultBox.textContent = `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
  } catch (error) {
    console.warn("Conversion failed:", error.message);
    showError("Sorry, could not get the exchange rate. Check your internet connection and try again.");
  } finally {
    convertBtn.disabled = false;
  }
}

// show a friendly error in the result box
function showError(message) {
  resultBox.className = "result error";
  resultBox.textContent = message;
}

// swap From and To, then convert again
swapBtn.addEventListener("click", function () {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  convert();
});

convertBtn.addEventListener("click", convert);


// amount box: numbers only (block e, E, + and - which number boxes normally allow)
amountInput.addEventListener("keydown", function (event) {
  if (["e", "E", "+", "-"].includes(event.key)) {
    event.preventDefault();
  }
});
