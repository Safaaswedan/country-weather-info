const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");

searchBtn.addEventListener("click", async () => {
  const countryName = document.getElementById("countryInput").value.trim();
  if (!countryName) { resultDiv.innerHTML = "Please enter a country name."; return; }

  try {
    // بيانات الدولة
    const countryRes = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
    if (!countryRes.ok) throw new Error("Country not found");
    const countryData = await countryRes.json();
    const country = countryData[0];

    const capital = country.capital ? country.capital[0] : "No Capital";
    const population = country.population.toLocaleString();
    const region = country.region;
    const subregion = country.subregion || "";
    const currency = country.currencies ? Object.values(country.currencies).map(c=>c.name).join(", ") : "—";
    const language = country.languages ? Object.values(country.languages).join(", ") : "—";
    const flag = country.flags.png || country.flags.svg;
    const latlng = country.capitalInfo.latlng || country.latlng || [0,0];

    // بيانات الطقس باستخدام إحداثيات العاصمة
    const apiKey = "0acfe5c7d27ea5d644f04ab1a55f1c98"; // ضع مفتاحك هنا
    const weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latlng[0]}&lon=${latlng[1]}&units=metric&appid=${apiKey}`);
    const weatherData = await weatherRes.json();

    const temp = weatherData.main ? weatherData.main.temp : "N/A";
    const weatherDesc = weatherData.weather ? weatherData.weather[0].description : "N/A";

    // عرض النتائج
    resultDiv.innerHTML = `
      <h2>${country.name.common} <img src="${flag}" alt="Flag"></h2>
      <p><strong>Capital:</strong> ${capital}</p>git push -u origin main

      <p><strong>Region:</strong> ${region} / ${subregion}</p>
      <p><strong>Population:</strong> ${population}</p>
      <p><strong>Currency:</strong> ${currency}</p>
      <p><strong>Language:</strong> ${language}</p>
      <p><strong>Coordinates:</strong> ${latlng[0].toFixed(2)}, ${latlng[1].toFixed(2)}</p>
      <p><strong>🌡️ Temperature in ${capital}:</strong> ${temp}°C</p>
      <p><strong>Weather:</strong> ${weatherDesc}</p>
    `;
  } catch (err) {
    resultDiv.innerHTML = `<p style="color:red;">${err.message}</p>`;
  }
});
