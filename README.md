# Nebula Flow

**Nebula Flow** is an interactive 3D particle simulation built with **Vite**, **React**, and **Three.js**. It creates a mesmerizing, dynamic nebula‑like visual effect that reacts to user interaction.

---

## Table of Contents
- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Development](#development)
- [Build & Deploy](#build--deploy)
- [Contributing](#contributing)
- [License](#license)

---

## Demo
![Nebula Flow Demo](https://raw.githubusercontent.com/yourusername/wondersOfAi/main/nebula-flow/assets/demo.gif)

*(Replace the URL with an actual screenshot or GIF of the simulation.)*

---

## Features
- Real‑time particle system with custom shaders
- Mouse‑controlled camera orbit and zoom
- Adjustable particle density, speed, and color palette
- Responsive layout that works on desktop and mobile browsers
- Easy configuration via `src/config.js`

---

## Tech Stack
- **Vite** – Lightning‑fast dev server and bundler
- **React** – Component‑based UI
- **Three.js** – 3D rendering engine
- **Tailwind CSS** – Utility‑first styling (optional, already configured)
- **GLSL** – Custom shaders for particle effects

---

## Getting Started
1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/wondersOfAi.git
   cd wondersOfAi/nebula-flow
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Run the development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

---

## Development
- **Source files** are located in `src/`
  - `src/main.jsx` – Entry point
  - `src/App.jsx` – Root component
  - `src/components/ParticleCanvas.jsx` – Three.js canvas and particle system
  - `src/config.js` – Adjustable parameters (particle count, speed, colors)
- **Styling** is in `src/index.css` (Tailwind + custom utilities).
- **Hot‑module replacement** is enabled by Vite; changes appear instantly.

---

## Build & Deploy
To create a production‑ready bundle:
```bash
npm run build
```
The optimized files will be placed in the `dist/` folder. You can serve them with any static file server, e.g.:
```bash
npm install -g serve
serve -s dist
```

---

## Contributing
Contributions are welcome! Please:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/awesome‑effect`).
3. Ensure the dev server runs without errors.
4. Open a Pull Request with a clear description of your changes.

---

## License
This project is licensed under the **MIT License** – see the `LICENSE` file for details.
