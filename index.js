// Simple async function to fetch weather data from Open-Meteo API
async function getWeather(latitude, longitude) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching weather:', error.message);
    throw error;
  }
}

// Example usage
async function main() {
  try {
    // New York coordinates
    const weather = await getWeather(40.7128, -74.0060);
    
    console.log('Current Weather:');
    console.log(`Temperature: ${weather.current.temperature_2m}°C`);
    console.log(`Humidity: ${weather.current.relative_humidity_2m}%`);
    console.log(`Weather Code: ${weather.current.weather_code}`);
  } catch (error) {
    process.exit(1);
  }
}

main();
