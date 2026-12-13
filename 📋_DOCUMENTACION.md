# 📚 Documentación del Proyecto

## Guías Disponibles

1. **README.md** - Información general
2. **📖_INICIO_RAPIDO.md** - Comienza en 3 pasos
3. **ARCHITECTURE.md** - Diseño técnico (si existe)
4. **DEVELOPMENT.md** - Guía de desarrollo (si existe)

## Estructura

El proyecto está refactorizado en 3 módulos:

### 📡 API Service (src/api.js)
- Peticiones a OpenWeatherMap
- Gestión de errores
- Validación de entrada

### 🎨 DOM Manager (src/dom.js)
- Actualización de interfaz
- Manejo de eventos
- Formateo de datos

### 🔗 Controlador (src/main.js)
- Orquestación de flujo
- Nexo entre API y DOM
- Inicialización

## Configuración

### Variables de Entorno

Archivo: `.env.local`

```env
VITE_OPENWEATHER_API_KEY=TU_CLAVE_AQUI
VITE_API_BASE_URL=https://api.openweathermap.org/data/2.5
```

Obtén tu clave en: https://openweathermap.org/api

## Scripts

```bash
npm install  # Instalar dependencias
npm run dev  # Desarrollo
npm run build # Build para producción
```

## Tecnología

- Vite 5.4.21
- ES6 Modules
- OpenWeatherMap API
- Geolocation API
- CSS3 Responsive

---

¡Proyecto listo para usar! 🌤️
