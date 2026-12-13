/**
 * Módulo de DOM - Manipulación de elementos del DOM
 * Se encarga de actualizar la interfaz con la información del clima
 */

/**
 * Elementos del DOM cacheados para mejor rendimiento
 */
const domElements = {
    searchInput: document.getElementById("searchInput"),
    searchBtn: document.getElementById("searchBtn"),
    locationBtn: document.getElementById("locationBtn"),
    weatherContainer: document.getElementById("weatherContainer"),
    errorContainer: document.getElementById("errorContainer"),
    loadingContainer: document.getElementById("loadingContainer"),
    errorText: document.getElementById("errorText"),
    closeErrorBtn: document.getElementById("closeErrorBtn"),
    
    // Elementos de la tarjeta de clima
    cityName: document.getElementById("cityName"),
    weatherDate: document.getElementById("weatherDate"),
    temperature: document.getElementById("temperature"),
    weatherIcon: document.getElementById("weatherIcon"),
    description: document.getElementById("description"),
    feelsLike: document.getElementById("feelsLike"),
    humidity: document.getElementById("humidity"),
    windSpeed: document.getElementById("windSpeed"),
    pressure: document.getElementById("pressure"),
    visibility: document.getElementById("visibility"),
    uvIndex: document.getElementById("uvIndex"),
};

/**
 * Muestra la tarjeta de clima con los datos formateados
 * @param {Object} weatherData - Datos del clima formateados
 */
export function displayWeather(weatherData) {
    const {
        city,
        country,
        temperature,
        feelsLike,
        humidity,
        pressure,
        description,
        descriptionDetailed,
        icon,
        windSpeed,
        visibility,
        timestamp,
    } = weatherData;

    // Actualizar datos principales
    domElements.cityName.textContent = `${city}, ${country}`;
    domElements.weatherDate.textContent = formatDate(timestamp);
    domElements.temperature.textContent = `${temperature}°`;
    domElements.weatherIcon.textContent = icon;
    domElements.description.textContent = descriptionDetailed;

    // Actualizar detalles
    domElements.feelsLike.textContent = `${feelsLike}°`;
    domElements.humidity.textContent = `${humidity}%`;
    domElements.windSpeed.textContent = `${windSpeed.toFixed(1)} m/s`;
    domElements.pressure.textContent = `${pressure} hPa`;
    domElements.visibility.textContent = `${visibility.toFixed(1)} km`;
    domElements.uvIndex.textContent = calculateUVIndex(humidity, pressure);

    // Mostrar la tarjeta y ocultar loading
    hideLoading();
    showWeatherContainer();
    hideError();
}

/**
 * Muestra un mensaje de error
 * @param {string} message - Mensaje de error a mostrar
 */
export function showError(message) {
    domElements.errorText.textContent = message;
    domElements.errorContainer.classList.remove("hidden");
    hideLoading();
}

/**
 * Oculta el mensaje de error
 */
export function hideError() {
    domElements.errorContainer.classList.add("hidden");
}

/**
 * Muestra el indicador de carga
 */
export function showLoading() {
    domElements.loadingContainer.classList.remove("hidden");
    domElements.weatherContainer.classList.add("hidden");
}

/**
 * Oculta el indicador de carga
 */
export function hideLoading() {
    domElements.loadingContainer.classList.add("hidden");
}

/**
 * Muestra la tarjeta de clima
 */
export function showWeatherContainer() {
    domElements.weatherContainer.classList.remove("hidden");
}

/**
 * Oculta la tarjeta de clima
 */
export function hideWeatherContainer() {
    domElements.weatherContainer.classList.add("hidden");
}

/**
 * Obtiene el valor del campo de búsqueda
 * @returns {string} Valor del input de búsqueda
 */
export function getSearchValue() {
    return domElements.searchInput.value.trim();
}

/**
 * Limpia el campo de búsqueda
 */
export function clearSearchInput() {
    domElements.searchInput.value = "";
}

/**
 * Activa o desactiva los botones
 * @param {boolean} disabled - true para desactivar, false para activar
 */
export function setButtonsDisabled(disabled) {
    domElements.searchBtn.disabled = disabled;
    domElements.locationBtn.disabled = disabled;
    domElements.searchInput.disabled = disabled;
}

/**
 * Registra listeners para eventos de búsqueda
 * @param {Function} onSearch - Callback al buscar
 * @param {Function} onLocation - Callback al solicitar ubicación
 */
export function setupEventListeners(onSearch, onLocation) {
    domElements.searchBtn.addEventListener("click", () => onSearch());
    domElements.locationBtn.addEventListener("click", () => onLocation());
    domElements.closeErrorBtn.addEventListener("click", hideError);

    // Buscar al presionar Enter
    domElements.searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            onSearch();
        }
    });
}

/**
 * Formatea la fecha en formato legible
 * @param {Date} date - Fecha a formatear
 * @returns {string} Fecha formateada
 */
function formatDate(date) {
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    };
    return date.toLocaleDateString("es-ES", options);
}

/**
 * Calcula un índice UV aproximado basado en datos disponibles
 * Nota: OpenWeatherMap no proporciona UV index en el plan gratuito
 * Esta es una aproximación basada en presión y humedad
 * @param {number} humidity - Humedad
 * @param {number} pressure - Presión
 * @returns {string} Índice UV aproximado
 */
function calculateUVIndex(humidity, pressure) {
    // Cálculo muy aproximado (sin datos reales de UV)
    // En producción, deberías usar el endpoint UV Index de OpenWeatherMap (plan pagado)
    if (pressure > 1020 && humidity < 50) {
        return "Alto (8-11)";
    } else if (pressure > 1010 && humidity < 70) {
        return "Moderado (5-7)";
    } else {
        return "Bajo (0-2)";
    }
}

/**
 * Exporta los elementos del DOM cacheados
 */
export { domElements };
