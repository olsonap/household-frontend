// src/components/Widgets/Weather.jsx
import React, { useEffect, useState } from 'react';
import { fetchWeatherApi } from 'openmeteo';

function WeatherWidget() {
    const [weatherData, setWeatherData] = useState(null);

    useEffect(() => {
        const retrieveWeatherData = async () => {
            const params = {
                "latitude": "43.09615848303618",
                "longitude": "-88.33138253020387",
                "daily": ["temperature_2m_max", "temperature_2m_min", "sunrise", "sunset"],
                "hourly": "temperature_2m",
                "current": ["temperature_2m", "relative_humidity_2m", "apparent_temperature", "is_day", "wind_speed_10m", "wind_direction_10m", "wind_gusts_10m", "cloud_cover", "snowfall", "showers", "rain", "precipitation"],
                "timezone": "America/Chicago",
                "wind_speed_unit": "mph",
                "temperature_unit": "fahrenheit",
                "precipitation_unit": "inch",
            };
            const url = "https://api.open-meteo.com/v1/forecast";
            const responses = await fetchWeatherApi(url, params);

            // Process first location. Add a for-loop for multiple locations or weather models
            const response = responses[0];

            console.log("\nFull response", response);

            // Attributes for timezone and location
            const latitude = response.latitude();
            const longitude = response.longitude();
            const elevation = response.elevation();
            const timezone = response.timezone();
            const timezoneAbbreviation = response.timezoneAbbreviation();
            const utcOffsetSeconds = response.utcOffsetSeconds();

            console.log(
                `\nCoordinates: ${latitude}°N ${longitude}°E`,
                `\nElevation: ${elevation}m asl`,
                `\nTimezone: ${timezone} ${timezoneAbbreviation}`,
                `\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`,
            );

            const current = response.current();
            const hourly = response.hourly();
            const daily = response.daily();

            // Define Int64 variables so they can be processed accordingly
            const sunrise = daily.variables(2);
            const sunset = daily.variables(3);

            // Note: The order of weather variables in the URL query and the indices below need to match!
            const newWeatherData = {
                current: {
                    // Current time is epoch, convert to CST timezone
                    // Use response.timezone() to get the correct local time (CST) with utcOffsetSeconds
                    time: new Date(),
                    temperature_2m: Math.round(current.variables(0).value()),
                    relative_humidity_2m: current.variables(1).value(),
                    apparent_temperature: Math.round(current.variables(2).value()),
                    is_day: current.variables(3).value(),
                    wind_speed_10m: Math.round(current.variables(4).value()),
                    wind_direction_10m: Math.round(current.variables(5).value()),
                    wind_gusts_10m: Math.round(current.variables(6).value()),
                    cloud_cover: current.variables(7).value(),
                    snowfall: current.variables(8).value(),
                    showers: current.variables(9).value(),
                    rain: current.variables(10).value(),
                    precipitation: current.variables(11).value(),
                },
                hourly: {
                    time: [...Array((Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval())].map(
                        (_, i) => new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000)
                    ),
                    temperature_2m: hourly.variables(0).valuesArray(),
                },
                daily: {
                    time: [...Array((Number(daily.timeEnd()) - Number(daily.time())) / daily.interval())].map(
                        (_, i) => new Date((Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) * 1000)
                    ),
                    temperature_2m_max: daily.variables(0).valuesArray(),
                    temperature_2m_min: daily.variables(1).valuesArray(),
                    // Map Int64 values to according structure
                    sunrise: [...Array(sunrise.valuesInt64Length())].map(
                        (_, i) => new Date((Number(sunrise.valuesInt64(i))) * 1000)
                    ),
                    // Map Int64 values to according structure
                    sunset: [...Array(sunset.valuesInt64Length())].map(
                        (_, i) => new Date((Number(sunset.valuesInt64(i))) * 1000)
                    ),
                },
            };

            console.log(
                `\nCurrent time: ${newWeatherData.current.time}`,
                `\nCurrent temperature_2m: ${newWeatherData.current.temperature_2m}`,
                `\nCurrent relative_humidity_2m: ${newWeatherData.current.relative_humidity_2m}`,
                `\nCurrent apparent_temperature: ${newWeatherData.current.apparent_temperature}`,
                `\nCurrent is_day: ${newWeatherData.current.is_day}`,
                `\nCurrent wind_speed_10m: ${newWeatherData.current.wind_speed_10m}`,
                `\nCurrent wind_direction_10m: ${newWeatherData.current.wind_direction_10m}`,
                `\nCurrent wind_gusts_10m: ${newWeatherData.current.wind_gusts_10m}`,
                `\nCurrent cloud_cover: ${newWeatherData.current.cloud_cover}`,
                `\nCurrent snowfall: ${newWeatherData.current.snowfall}`,
                `\nCurrent showers: ${newWeatherData.current.showers}`,
                `\nCurrent rain: ${newWeatherData.current.rain}`,
                `\nCurrent precipitation: ${newWeatherData.current.precipitation}`,
                `\nMax temperature_2m today: ${newWeatherData.daily.temperature_2m_max[0]}`,
                `\nMin temperature_2m today: ${newWeatherData.daily.temperature_2m_min[0]}`,
                `\nSunrise today: ${newWeatherData.daily.sunrise[0].toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
                `\nSunset today: ${newWeatherData.daily.sunset[0].toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
            );
            console.log("\nHourly data", newWeatherData.hourly)
            setWeatherData(newWeatherData);
        }

        retrieveWeatherData();
    }, []);

    return (
        <div className="weather-widget" style={{
            maxWidth: 400,
            margin: "0 auto",
            background: "linear-gradient(180deg, #e0f7fa 0%, #fff 100%)",
            borderRadius: 16,
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            padding: 24,
            fontFamily: "sans-serif",
            position: "relative",
            overflow: "hidden",
            color: "black"
        }}>
            {/* Animated Sky Background */}
            <div style={{
                position: "absolute",
                top: 0, left: 0, right: 0, bottom: 0,
                zIndex: 0,
                pointerEvents: "none"
            }}>
                {/* Sun */}
                {weatherData && weatherData.current.is_day ? (
                    <div style={{
                        position: "absolute",
                        top: 30,
                        left: 40,
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        background: "radial-gradient(circle at 30% 30%, #ffe066 70%, #ffd700 100%)",
                        boxShadow: "0 0 40px 10px #ffe06688"
                    }} />
                ) : null}
                {/* Clouds */}
                <div className="cloud" style={{
                    position: "absolute",
                    top: 60,
                    left: 120,
                    width: 90,
                    height: 40,
                    background: "#fff",
                    borderRadius: "50%",
                    boxShadow: "40px 0 0 0 #fff, 70px 10px 0 0 #e0e0e0",
                    opacity: weatherData ? Math.max(0.3, Math.min(1, weatherData.current.cloud_cover / 100)) : 0.5,
                    animation: "cloudMove 12s linear infinite"
                }} />
                {/* Rain */}
                {weatherData && weatherData.current.precipitation > 0 ? (
                    <div style={{
                        position: "absolute",
                        top: 100,
                        left: 150,
                        width: 60,
                        height: 60,
                        pointerEvents: "none"
                    }}>
                        {[...Array(8)].map((_, i) => (
                            <div key={i} style={{
                                position: "absolute",
                                left: 5 + i * 7,
                                top: 0,
                                width: 3,
                                height: 18 + Math.random() * 8,
                                background: "linear-gradient(to bottom, #4fc3f7 60%, #81d4fa 100%)",
                                borderRadius: 2,
                                opacity: 0.7,
                                animation: `rainDrop 0.8s linear ${i * 0.1}s infinite`
                            }} />
                        ))}
                    </div>
                ) : null}
                {/* Night Moon */}
                {weatherData && !weatherData.current.is_day ? (
                    <div style={{
                        position: "absolute",
                        top: 35,
                        left: 50,
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        background: "radial-gradient(circle at 60% 40%, #fffde4 70%, #b0bec5 100%)",
                        boxShadow: "0 0 24px 6px #fffde488"
                    }}>
                        <div style={{
                            position: "absolute",
                            top: 10,
                            left: 20,
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            background: "#e0f7fa"
                        }} />
                    </div>
                ) : null}
                {/* Keyframes */}
                <style>
                    {`
                    @keyframes cloudMove {
                        0% { left: 120px; }
                        100% { left: 220px; }
                    }
                    @keyframes rainDrop {
                        0% { top: 0; opacity: 0.8; }
                        80% { opacity: 0.8; }
                        100% { top: 40px; opacity: 0; }
                    }
                    `}
                </style>
            </div>
            {/* Foreground Content */}
            <div style={{ position: "relative", zIndex: 1 }}>
                {!weatherData ? (
                    <div style={{ textAlign: "center", padding: "48px 0", color: "#888" }}>
                        <span role="img" aria-label="cloud">☁️</span> Loading weather data...
                    </div>
                ) : (
                    <div>
                        <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
                            <div style={{
                                fontSize: 48,
                                fontWeight: 700,
                                color: "#0288d1",
                                marginRight: 16,
                                lineHeight: 1
                            }}>
                                {Math.round(weatherData.current.temperature_2m)}°F
                            </div>
                            <div>
                                <div style={{ fontSize: 18, fontWeight: 600 }}>
                                    {weatherData.current.is_day ? "Daytime" : "Night"}
                                </div>
                                <div style={{ fontSize: 14, color: "#555" }}>
                                    Feels like {Math.round(weatherData.current.apparent_temperature)}°F
                                </div>
                                <div style={{ fontSize: 13, color: "#888" }}>
                                    {weatherData.current.time.toLocaleString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>
                        </div>
                        {/* Today's Forecast */}
                        <div style={{
                            background: "#fffde7",
                            borderRadius: 10,
                            padding: "10px 14px",
                            marginBottom: 18,
                            boxShadow: "0 1px 4px #ffe06633"
                        }}>
                            <div style={{ fontWeight: 600, marginBottom: 4, color: "#fbc02d" }}>Today's Forecast</div>
                            <div style={{ fontSize: 14 }}>
                                <span role="img" aria-label="high">🔺</span> High: <b>{Math.round(weatherData.daily.temperature_2m_max[0])}°F</b> &nbsp;
                                <span role="img" aria-label="low">🔻</span> Low: <b>{Math.round(weatherData.daily.temperature_2m_min[0])}°F</b><br />
                                <span role="img" aria-label="sunrise">🌅</span> Sunrise: <b>{weatherData.daily.sunrise[0].toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</b> &nbsp;
                                <span role="img" aria-label="sunset">🌇</span> Sunset: <b>{weatherData.daily.sunset[0].toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</b>
                            </div>
                        </div>
                        {/* 6 x 2 Grid for Next 12 Hours */}
                        <div>
                            <div style={{ fontWeight: 600, marginBottom: 6, color: "#0288d1" }}>Next 12 Hours</div>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(6, 1fr)",
                                    gridTemplateRows: "repeat(2, 1fr)",
                                    gap: 8,
                                    paddingBottom: 6
                                }}
                            >
                                {weatherData.hourly.time.slice(0, 12).map((t, i) => (
                                    <div key={i} style={{
                                        background: "#e1f5fe",
                                        borderRadius: 8,
                                        padding: "6px 0",
                                        textAlign: "center",
                                        fontSize: 13,
                                        boxShadow: "0 1px 2px #0288d122"
                                    }}>
                                        <div style={{ fontWeight: 600 }}>
                                            {t.toLocaleString([], { hour: 'numeric', hour12: true })}
                                        </div>
                                        <div style={{ fontSize: 16, color: "#0288d1", fontWeight: 700 }}>
                                            {Math.round(weatherData.hourly.temperature_2m[i])}°
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Wind Compass Rose Visualization */}
                        <div style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            marginBottom: 18
                        }}>
                            <div style={{
                                position: "relative",
                                width: 90,
                                height: 90,
                                marginBottom: 6
                            }}>
                                {/* Compass Rose */}
                                <svg width={90} height={90} viewBox="0 0 90 90">
                                    {/* Outer Circle */}
                                    <circle cx={45} cy={45} r={40} fill="#e3f2fd" stroke="#90caf9" strokeWidth={2} />
                                    {/* Cardinal Directions */}
                                    <text x={45} y={18} textAnchor="middle" fontSize="10" fill="#0288d1" fontWeight="bold">N</text>
                                    <text x={45} y={82} textAnchor="middle" fontSize="10" fill="#0288d1" fontWeight="bold">S</text>
                                    <text x={77} y={50} textAnchor="middle" fontSize="10" fill="#0288d1" fontWeight="bold">E</text>
                                    <text x={13} y={50} textAnchor="middle" fontSize="10" fill="#0288d1" fontWeight="bold">W</text>
                                    {/* Wind Direction Arrow */}
                                    <g transform={`rotate(${weatherData.current.wind_direction_10m + 180}, 45, 45)`}>
                                        <polygon
                                            points="45,8 41,25 45,25 49,25"
                                            fill="#0288d1"
                                            stroke="#0288d1"
                                            strokeWidth={1}
                                            opacity="0.85"
                                        />
                                        <rect
                                            x={43.5}
                                            y={20}
                                            width={3}
                                            height={55}
                                            rx={1.5}
                                            fill="#0288d1"
                                            opacity="0.7"
                                        />
                                    </g>
                                </svg>
                                {/* Wind Speed Label */}
                                <div style={{
                                    position: "absolute",
                                    left: 0,
                                    right: 0,
                                    top: 36,
                                    textAlign: "center",
                                    fontWeight: 700,
                                    fontSize: 18,
                                    color: "#00679fff",
                                    pointerEvents: "none"
                                }}>
                                    {weatherData.current.wind_speed_10m} <span style={{ fontSize: 12, fontWeight: 400 }}>mph</span>
                                </div>
                            </div>
                            {/* Gusts Label */}
                            <div style={{
                                fontSize: 13,
                                color: "#888",
                                marginTop: -2,
                                marginBottom: 4
                            }}>
                                Gusts up to <b>{weatherData.current.wind_gusts_10m} mph</b>
                            </div>
                        </div>

                        {/* Weather Details */}
                        <div style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 12,
                            marginBottom: 18,
                            marginTop: 18
                        }}>
                            <div style={{
                                flex: "1 1 40%",
                                background: "#e3f2fd",
                                borderRadius: 8,
                                padding: "8px 12px",
                                fontSize: 13
                            }}>
                                <span role="img" aria-label="humidity">💧</span> Humidity: <b>{weatherData.current.relative_humidity_2m}%</b>
                            </div>
                            <div style={{
                                flex: "1 1 40%",
                                background: "#e3f2fd",
                                borderRadius: 8,
                                padding: "8px 12px",
                                fontSize: 13
                            }}>
                                <span role="img" aria-label="cloud">☁️</span> Clouds: <b>{weatherData.current.cloud_cover}%</b>
                            </div>
                            <div style={{
                                flex: "1 1 40%",
                                background: "#e3f2fd",
                                borderRadius: 8,
                                padding: "8px 12px",
                                fontSize: 13
                            }}>
                                <span role="img" aria-label="rain">🌧️</span> Rain: <b>{weatherData.current.rain} in</b>
                            </div>
                            <div style={{
                                flex: "1 1 40%",
                                background: "#e3f2fd",
                                borderRadius: 8,
                                padding: "8px 12px",
                                fontSize: 13
                            }}>
                                <span role="img" aria-label="snow">❄️</span> Snow: <b>{weatherData.current.snowfall} in</b>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

}

export default WeatherWidget;
