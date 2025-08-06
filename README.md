# Million Luxury - Prueba Técnica

## Descripción
Aplicación web desarrollada en React + Vite para mostrar propiedades inmobiliarias, permitiendo filtrar por nombre, dirección y rango de precio. La información se obtiene desde una API externa.

## Características
- Listado de propiedades con filtros dinámicos.
- Vista de detalle de cada propiedad.
- Modal para ampliar la imagen de la propiedad.
- Navegación entre pantallas usando React Router.
- Diseño responsivo para dispositivos móviles y escritorio.
- Uso de variables de entorno para la configuración de la API.

## Instalación
1. Clona el repositorio o descarga el proyecto.
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura la variable de entorno en el archivo `.env`:
   ```env
   VITE_API_BASE_URL=https://localhost:7198/api
   ```
4. Inicia la aplicación:
   ```bash
   npm run dev
   ```

## Estructura principal
- `src/components/PropertyList.jsx`: Vista principal con filtros y listado de propiedades.
- `src/components/PropertyDetails.jsx`: Vista de detalle de la propiedad seleccionada.
- `src/api/propertiesApi.js`: Lógica para consumir la API de propiedades.
- `.env`: Configuración de la URL base de la API.

## Dependencias principales
- React
- Vite
- react-router-dom

## Notas
- La API debe estar corriendo y accesible en la URL configurada en `.env`.
- El diseño es responsivo y se adapta a diferentes tamaños de pantalla.

## Autor
Desarrollado para la prueba técnica Million Luxury.
