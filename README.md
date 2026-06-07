# 🛸 Rick & Morty Universe - React App

Aplicación web desarrollada con React que consume la API pública de Rick & Morty para mostrar información de personajes del universo.

Este proyecto incluye rutas, consumo de API, componentes reutilizables y diseño con Shadcn UI.

---

## 👨‍💻 Autor

- Gean Pierre Ayala Andia

---

## 🚀 Deploy

🔗 Link de Vercel: https://exp3react.vercel.app

---

## 🚀 Demo
 
🎥 Video: https://youtube.com/@mtgeangg?si=SQlNRsU75oJzT4qb

---

## 🧠 Tecnologías usadas

- React + Vite
- React Router DOM
- Tailwind CSS
- Shadcn UI
- JavaScript (ES6+)
- Fetch API

---

## 📂 Estructura del proyecto

src/
├── components/
│ └── CharacterCard.jsx
├── pages/
│ ├── Home.jsx
│ └── Entities.jsx
├── router/
│ └── AppRouter.jsx
├── App.jsx
└── main.jsx


---

## 🌐 Funcionalidades

## 🖼️ Capturas del proyecto

### 🏠 Home
![Home](./docs/home.png)

### 📜 Entities
![Entities](./docs/entities.png)

### 🧭 Flujo de navegación
![Router](./docs/router.png)

### 🎨 UI con Shadcn
![UI](./docs/ui.png)
---


## 🌐 Consumo de API

La aplicación consume la API pública de Rick & Morty:

https://rickandmortyapi.com/api/character

Los datos se obtienen utilizando `fetch` dentro de React y se renderizan dinámicamente en pantalla.
---

## 🔗 Rutas de la aplicación

- `/` → Página principal con hero y consumo de API
- `/entities` → Lista de personajes de Rick & Morty con información detallada

---

## ⚙️ Instalación del proyecto

```bash
git clone https://github.com/GeanPAA/exp3react.git
cd exp3react
npm install
npm run dev
