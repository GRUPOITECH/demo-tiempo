/**
 * Módulo principal - Orquestador
 * Actúa como nexo entre la API y la manipulación del DOM
 */

import { 
    getWeatherByCity, 
    getWeatherByCoordinates, 
    getUserLocation,
    WeatherApiError 
} from "./api/weatherApi.js";

import {
    displayWeather,
    showError,
    hideError,
    showLoading,
    getSearchValue,
    clearSearchInput,
    setButtonsDisabled,
    setupEventListeners,
} from "./dom/weatherDisplay.js";

/**
 * Busca el clima de una ciudad
 */
async function handleCitySearch() {
    const city = getSearchValue();

    if (!city) {
        showError("Por favor, ingresa el nombre de una ciudad");
        return;
    }

    await fetchWeatherData(async () => getWeatherByCity(city));
    clearSearchInput();
}

/**
 * Obtiene la ubicación del usuario y busca su clima
 */
async function handleLocationRequest() {
    try {
        setButtonsDisabled(true);
        showLoading();
        hideError();

        const location = await getUserLocation();
        await fetchWeatherData(async () =>
            getWeatherByCoordinates(location.latitude, location.longitude)
        );
    } catch (error) {
        handleError(error);
    } finally {
        setButtonsDisabled(false);
    }
}

/**
 * Obtiene datos del clima y los muestra
 * @param {Function} apiCall - Función que realiza la llamada a la API
 */
async function fetchWeatherData(apiCall) {
    try {
        setButtonsDisabled(true);
        showLoading();
        hideError();

        const weatherData = await apiCall();
        displayWeather(weatherData);
    } catch (error) {
        handleError(error);
    } finally {
        setButtonsDisabled(false);
    }
}

/**
 * Maneja los errores de forma centralizada
 * @param {Error} error - Error a manejar
 */
function handleError(error) {
    console.error("Error en la aplicación:", error);

    let userMessage = "Ocurrió un error al obtener la información del clima";

    if (error instanceof WeatherApiError) {
        userMessage = error.message;

        // Logging adicional para debugging
        if (error.code) {
            console.error(`Código de error: ${error.code}`);
        }
        if (error.originalError) {
            console.error("Error original:", error.originalError);
        }
    }

    showError(userMessage);
}

/**
 * Inicializa la aplicación
 */
function init() {
    setupEventListeners(handleCitySearch, handleLocationRequest);
    
    // Mensaje opcional de bienvenida en consola
    console.log("🌤️ App del Tiempo cargada correctamente");
}

// Iniciar la aplicación cuando el DOM está listo
document.addEventListener("DOMContentLoaded", init);

// También inicializar si el documento ya está cargado
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
