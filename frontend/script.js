document.getElementById("prediction-form").addEventListener("submit", async function(event) {
    event.preventDefault();

    const payload = {
        rainfall: parseFloat(document.getElementById("rainfall").value),
        river_level: parseFloat(document.getElementById("river_level").value),
        soil_moisture: parseFloat(document.getElementById("soil_moisture").value),
        humidity: parseFloat(document.getElementById("humidity").value),
        temperature: parseFloat(document.getElementById("temperature").value),
        wind_speed: parseFloat(document.getElementById("wind_speed").value),
        pressure: parseFloat(document.getElementById("pressure").value),
        evaporation: parseFloat(document.getElementById("evaporation").value),
        infiltration: parseFloat(document.getElementById("infiltration").value),
        runoff: parseFloat(document.getElementById("runoff").value),
        groundwater: parseFloat(document.getElementById("groundwater").value),
        land_use: parseFloat(document.getElementById("land_use").value),
        slope: parseFloat(document.getElementById("slope").value),
        vegetation: parseFloat(document.getElementById("vegetation").value)
    };

    const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    const result = await response.json();
    document.getElementById("result").innerText =
        result.flood_risk === 1 ? "⚠️ High Flood Risk" : "✅ Low Flood Risk";
});
