<div align="center">
  <img src="./public/favicon.ico" alt="Pourly Logo" width="80" />
  <h1>Pourly</h1>
  <p><a href="#english">English</a> | <a href="#español">Español</a></p>
</div>

<p align="center">
  <img src="./docs/screenshots/pourly_1.png" alt="Pourly - Home & Recipe Search" width="49%" />
  <img src="./docs/screenshots/pourly_2.png" alt="Pourly - Favorites" width="49%" />
</p>
<p align="center">
  <img src="./docs/screenshots/pourly_3.png" alt="Pourly - AI Bartender Assistant" width="49%" />
</p>

---

<a name="english"></a>

## English

Cocktail and drink recipe finder with an interactive AI bartender assistant, built as a learning project with React 19, TypeScript, and Tailwind CSS.

**Live Demo:** [pourly.thepuchadesproject.com](https://pourly.thepuchadesproject.com)

### What the project does

Pourly lets you search and filter cocktail recipes by ingredient and category using TheCocktailDB API, view full ingredients and preparation steps inside an accessible modal, save your favorite drinks to `localStorage`, and ask an AI bartender assistant for custom drink ideas with real-time text streaming formatted in Markdown. To keep the OpenRouter API key out of the browser bundle, local development routes `/api/openrouter` through Vite's proxy using `.env.local`, and production expects a server-side proxy.

### Tech Stack

* **Framework & Language:** React 19, TypeScript
* **Build Tool & Linter:** Vite 8, Oxlint
* **Styling:** Tailwind CSS v4
* **Routing:** React Router DOM 7 (lazy loading with `Suspense`)
* **State Management:** Zustand 5 (Slices Pattern & Redux DevTools)
* **HTTP & Validation:** Axios, Zod 4
* **UI Components & Icons:** Headless UI, Heroicons
* **AI & Markdown:** Vercel AI SDK (`ai`), `@openrouter/ai-sdk-provider`, `react-markdown`

### Roadmap

- [x] Initial project setup with Vite, React 19, TypeScript, and Tailwind CSS v4
- [x] Layout, responsive navigation header, and page routing with lazy loading
- [x] Drink categories and recipes consumption from TheCocktailDB API with Axios and Zod
- [x] Recipe search and filtering by category and ingredients
- [x] Accessible recipe details modal with Headless UI
- [x] Modular global state management with Zustand slices (`recipes`, `favorites`, `notifications`, `ai`)
- [x] Favorites collection with `localStorage` persistence and card badges
- [x] Auto-closing user notifications system
- [x] Dedicated AI assistant page with streaming responses and Markdown formatting
- [x] Secure `/api/openrouter` proxy setup to keep the API key out of the client bundle

### Local Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/Puchades/pourly.git
   cd pourly
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure your environment variables using the template:
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and fill in `OPENROUTER_API_KEY`.

4. Start the development server:
   ```bash
   npm run dev
   ```
   The application will run locally at `http://localhost:5173`.

---

<a name="español"></a>

## Español

Buscador de recetas de cócteles y bebidas con un asistente interactivo de coctelería con IA, desarrollado como proyecto de aprendizaje con React 19, TypeScript y Tailwind CSS.

**Demo en vivo:** [pourly.thepuchadesproject.com](https://pourly.thepuchadesproject.com)

### Qué hace el proyecto

Pourly permite buscar y filtrar recetas de cócteles por ingrediente y categoría consumiendo la API de TheCocktailDB, consultar los ingredientes y pasos de preparación en un modal accesible, guardar tus bebidas favoritas en `localStorage` y pedir recomendaciones personalizadas a un asistente de coctelería con IA que responde en streaming formateado en Markdown. Para no exponer la clave de OpenRouter en el navegador, en desarrollo local Vite redirige `/api/openrouter` mediante su proxy leyendo `.env.local`, y en producción está pensado para usar un proxy en el servidor.

### Tech Stack

* **Framework y Lenguaje:** React 19, TypeScript
* **Build y Linter:** Vite 8, Oxlint
* **Estilos:** Tailwind CSS v4
* **Enrutamiento:** React Router DOM 7 (carga perezosa con `Suspense`)
* **Gestión de estado:** Zustand 5 (Slices Pattern y Redux DevTools)
* **HTTP y Validación:** Axios, Zod 4
* **Componentes UI e Iconos:** Headless UI, Heroicons
* **IA y Markdown:** Vercel AI SDK (`ai`), `@openrouter/ai-sdk-provider`, `react-markdown`

### Roadmap

- [x] Configuración inicial del proyecto con Vite, React 19, TypeScript y Tailwind CSS v4
- [x] Layout general, cabecera responsive y rutas con carga perezosa
- [x] Consumo de categorías y recetas desde TheCocktailDB API con Axios y Zod
- [x] Búsqueda y filtrado de recetas por categoría e ingredientes
- [x] Modal accesible con detalles de receta e ingredientes usando Headless UI
- [x] Gestión de estado global modular con slices de Zustand (`recipes`, `favorites`, `notifications`, `ai`)
- [x] Colección de favoritos con persistencia en `localStorage` e indicador en tarjetas
- [x] Sistema de notificaciones con auto-cierre
- [x] Vista dedicada para el asistente de IA con streaming y formato Markdown
- [x] Proxy `/api/openrouter` para proteger la API key y no incluirla en el bundle cliente

### Instalación local

1. Clona este repositorio:
   ```bash
   git clone https://github.com/Puchades/pourly.git
   cd pourly
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Configura tus variables de entorno a partir de la plantilla:
   ```bash
   cp .env.example .env.local
   ```
   Abre el archivo `.env.local` y completa `OPENROUTER_API_KEY`.

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La aplicación estará disponible localmente en `http://localhost:5173`.

---

## Author / Autor

* **The Puchades Project** - [thepuchadesproject.com](https://thepuchadesproject.com)
