# 🌤️ App del Tiempo

Una aplicación moderna de previsión meteorológica construida con Vite y la API de OpenWeatherMap.

## ✨ Características

- 🔍 **Búsqueda de ciudades**: Busca el clima de cualquier ciudad en el mundo
- 📍 **Geolocalización**: Obtén el clima de tu ubicación actual automáticamente
- 🌡️ **Información detallada**: Temperatura, sensación térmica, humedad, viento, presión, visibilidad
- 🎨 **Interfaz moderna**: Diseño responsive y atractivo
- ⚡ **Rápido y ligero**: Construido con Vite para un rendimiento óptimo
- 🏗️ **Código modular**: Separación clara de responsabilidades

## 🛠️ Estructura del Proyecto

```
demo-tiempo/
├── src/
│   ├── api/
│   │   └── weatherApi.js      # Lógica de peticiones a la API
│   ├── dom/
│   │   └── weatherDisplay.js  # Manipulación del DOM
│   ├── styles/
│   │   └── main.css           # Estilos de la aplicación
│   └── main.js                # Archivo principal (orquestador)
├── index.html                 # Archivo HTML principal
├── vite.config.js             # Configuración de Vite
├── package.json               # Dependencias del proyecto
└── README.md                  # Este archivo
```

## 📦 Instalación

### Requisitos previos
- Node.js (v16 o superior)
- npm o yarn

### Pasos

1. **Clona el repositorio**
```bash
git clone https://github.com/GRUPOITECH/demo-tiempo.git
cd demo-tiempo
```

2. **Instala las dependencias**
```bash
npm install
```

3. **Inicia el servidor de desarrollo**
```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:5173`

## 🚀 Uso

### Búsqueda por ciudad
1. Escribe el nombre de una ciudad en el campo de búsqueda
2. Presiona el botón "🔍 Buscar" o la tecla Enter
3. Los datos del clima aparecerán al instante

### Ubicación actual
1. Haz clic en el botón "📍 Mi Ubicación"
2. Autoriza el acceso a tu ubicación cuando se te pida
3. Los datos del clima de tu ubicación se mostrarán automáticamente

## 🏗️ Arquitectura Modular

### `src/api/weatherApi.js`
Módulo responsable de:
- ✅ Peticiones a la API de OpenWeatherMap
- ✅ Manejo centralizado de errores
- ✅ Geolocalización del usuario
- ✅ Formateo de datos de respuesta
- ✅ Mapeo de códigos de clima a emojis

**Funciones principales:**
- `getWeatherByCity(city)` - Obtiene clima por nombre de ciudad
- `getWeatherByCoordinates(lat, lon)` - Obtiene clima por coordenadas GPS
- `getUserLocation()` - Obtiene la ubicación del usuario
- `WeatherApiError` - Clase personalizada para errores

### `src/dom/weatherDisplay.js`
Módulo responsable de:
- ✅ Manipulación segura del DOM
- ✅ Caché de elementos del DOM
- ✅ Actualización de la interfaz
- ✅ Manejo de estados visuales (carga, error, contenido)

**Funciones principales:**
- `displayWeather(data)` - Muestra los datos del clima
- `showError(message)` - Muestra mensajes de error
- `showLoading()` - Muestra indicador de carga
- `setupEventListeners(onSearch, onLocation)` - Configura eventos

### `src/main.js`
Módulo principal que:
- ✅ Orquesta la comunicación entre API y DOM
- ✅ Maneja la lógica de flujo
- ✅ Captura y maneja errores
- ✅ Inicializa la aplicación

## 🎨 Tecnologías Utilizadas

- **Vite**: Build tool y dev server
- **OpenWeatherMap API**: Datos meteorológicos
- **Geolocation API**: Ubicación del usuario
- **CSS3**: Estilos y animaciones modernas
- **JavaScript (ES6+)**: Lógica de la aplicación

## 📋 Variables de Entorno

La API Key está incluida en el código. Para producción, considera usar variables de entorno:

```javascript
const API_KEY = import.meta.env.VITE_API_KEY || "tu_api_key";
```

## 🌐 Despliegue

### Build para producción
```bash
npm run build
```

Esto generará una carpeta `dist/` con los archivos optimizados.

### Preview de producción
```bash
npm run preview
```

## 🐛 Manejo de Errores

La aplicación maneja varios tipos de errores:

- ❌ **Ciudad no encontrada**: Mensaje amigable si la ciudad no existe
- ❌ **Error de red**: Si no hay conexión a internet
- ❌ **Permiso de ubicación**: Si se deniega acceso a geolocalización
- ❌ **Entrada vacía**: Validación de campos
- ❌ **Errores de API**: Captura y formatea errores HTTP

## 🔐 Privacidad

- La ubicación se obtiene localmente (no se almacena)
- No se recopilan datos personales
- Solo se envían a OpenWeatherMap los datos necesarios para obtener el clima

## 📱 Responsive Design

La aplicación es completamente responsive:
- ✅ Desktop (1920px+)
- ✅ Tablets (768px - 1024px)
- ✅ Mobile (< 768px)

## 🚀 Mejoras Futuras

- [ ] Pronóstico extendido (5-7 días)
- [ ] Guardado de ciudades favoritas
- [ ] Histórico de búsquedas
- [ ] Notificaciones de alerta climática
- [ ] Soporte offline con Service Workers
- [ ] Tema oscuro/claro
- [ ] Internacionalización (i18n)

## 📝 Licencia

Este proyecto está bajo licencia MIT.

## 👨‍💻 Autor

Desarrollado por GRUPOITECH

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/MiFeature`)
3. Commit tus cambios (`git commit -m 'Agrego MiFeature'`)
4. Push a la rama (`git push origin feature/MiFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si encuentras problemas, por favor abre un issue en el repositorio.

---

**Construido con ❤️ usando Vite**
