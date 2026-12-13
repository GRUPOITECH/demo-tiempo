/**
 * Módulo de API - Gestión de peticiones a OpenWeatherMap
 * Se encarga de todas las llamadas a la API y el manejo de errores
 */

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.openweathermap.org/data/2.5";

/**
 * Mapeo de códigos de clima a emojis
 */
const weatherIcons = {
    "01d": "☀️",
    "01n": "🌙",
    "02d": "⛅",
    "02n": "🌤️",
    "03d": "☁️",
    "03n": "☁️",
    "04d": "☁️",
    "04n": "☁️",
    "09d": "🌧️",
    "09n": "🌧️",
    "10d": "🌦️",
    "10n": "🌧️",
    "11d": "⛈️",
    "11n": "⛈️",
    "13d": "❄️",
    "13n": "❄️",
    "50d": "🌫️",
    "50n": "🌫️",
};

/**
 * Clase personalizada para errores de API
 */
class WeatherApiError extends Error {
    constructor(message, code = null, originalError = null) {
        super(message);
        this.name = "WeatherApiError";
        this.code = code;
        this.originalError = originalError;
    }
}

/**
 * Obtiene el clima actual de una ciudad
 * @param {string} city - Nombre de la ciudad
 * @returns {Promise<Object>} Datos del clima
 * @throws {WeatherApiError} Si hay error en la petición
 */
export async function getWeatherByCity(city) {
    if (!city || city.trim() === "") {
        throw new WeatherApiError("El nombre de la ciudad no puede estar vacío", "EMPTY_CITY");
    }

    try {
        const response = await fetch(
            `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&lang=es&appid=${API_KEY}`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new WeatherApiError(
                    `No se encontró información para la ciudad: ${city}`,
                    "CITY_NOT_FOUND"
                );
            }
            throw new WeatherApiError(
                `Error en la API (${response.status}): ${response.statusText}`,
                `HTTP_${response.status}`
            );
        }

        const data = await response.json();
        return formatWeatherData(data);
    } catch (error) {
        if (error instanceof WeatherApiError) {
            throw error;
        }

        if (error instanceof TypeError) {
            throw new WeatherApiError(
                "No se pudo conectar con el servicio de clima. Verifica tu conexión a internet.",
                "NETWORK_ERROR",
                error
            );
        }

        throw new WeatherApiError(
            "Error desconocido al obtener el clima",
            "UNKNOWN_ERROR",
            error
        );
    }
}

/**
 * Obtiene el clima usando coordenadas GPS
 * @param {number} latitude - Latitud
 * @param {number} longitude - Longitud
 * @returns {Promise<Object>} Datos del clima
 * @throws {WeatherApiError} Si hay error en la petición
 */
export async function getWeatherByCoordinates(latitude, longitude) {
    if (typeof latitude !== "number" || typeof longitude !== "number") {
        throw new WeatherApiError(
            "Las coordenadas deben ser números válidos",
            "INVALID_COORDINATES"
        );
    }

    try {
        const response = await fetch(
            `${BASE_URL}/weather?lat=${latitude}&lon=${longitude}&units=metric&lang=es&appid=${API_KEY}`
        );

        if (!response.ok) {
            throw new WeatherApiError(
                `Error en la API (${response.status}): ${response.statusText}`,
                `HTTP_${response.status}`
            );
        }

        const data = await response.json();
        return formatWeatherData(data);
    } catch (error) {
        if (error instanceof WeatherApiError) {
            throw error;
        }

        if (error instanceof TypeError) {
            throw new WeatherApiError(
                "No se pudo conectar con el servicio de clima.",
                "NETWORK_ERROR",
                error
            );
        }

        throw new WeatherApiError(
            "Error al obtener el clima por coordenadas",
            "UNKNOWN_ERROR",
            error
        );
    }
}

/**
 * Obtiene la ubicación del usuario usando Geolocation API
 * @returns {Promise<Object>} Objeto con latitude y longitude
 * @throws {WeatherApiError} Si el usuario no permite acceso a la ubicación
 */
export function getUserLocation() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(
                new WeatherApiError(
                    "Tu navegador no soporta geolocalización",
                    "GEOLOCATION_NOT_SUPPORTED"
                )
            );
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });
            },
            (error) => {
                let message = "Error al obtener tu ubicación";
                let code = "GEOLOCATION_ERROR";

                if (error.code === error.PERMISSION_DENIED) {
                    message = "Permiso denegado para acceder a tu ubicación";
                    code = "PERMISSION_DENIED";
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                    message = "Tu ubicación no está disponible";
                    code = "POSITION_UNAVAILABLE";
                } else if (error.code === error.TIMEOUT) {
                    message = "El tiempo de espera para obtener la ubicación se agotó";
                    code = "GEOLOCATION_TIMEOUT";
                }

                reject(new WeatherApiError(message, code, error));
            }
        );
    });
}

/**
 * Formatea los datos de la API de OpenWeatherMap
 * @param {Object} data - Datos crudos de la API
 * @returns {Object} Datos formateados
 */
function formatWeatherData(data) {
    const weather = data.weather[0];
    const main = data.main;
    const wind = data.wind;
    const clouds = data.clouds;
    const visibility = data.visibility;

    return {
        city: data.name,
        country: data.sys.country,
        temperature: Math.round(main.temp),
        feelsLike: Math.round(main.feels_like),
        tempMin: Math.round(main.temp_min),
        tempMax: Math.round(main.temp_max),
        humidity: main.humidity,
        pressure: main.pressure,
        description: weather.main,
        descriptionDetailed: weather.description,
        icon: weatherIcons[weather.icon] || "🌤️",
        windSpeed: wind.speed,
        windDeg: wind.deg || 0,
        cloudiness: clouds.all,
        visibility: visibility / 1000, // Convertir a km
        sunrise: new Date(data.sys.sunrise * 1000),
        sunset: new Date(data.sys.sunset * 1000),
        timezone: data.timezone,
        timestamp: new Date(data.dt * 1000),
    };
}

/**
 * Exporta la clase de error para su uso en otros módulos
 */
export { WeatherApiError };
