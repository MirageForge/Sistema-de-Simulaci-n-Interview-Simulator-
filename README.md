# 🤖 AI Interview Simulator

<div align="center">

![Interview Simulator](https://img.shields.io/badge/Interview-Simulator-0ea5e9?style=for-the-badge&logo=react&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)
![Cyberpunk](https://img.shields.io/badge/Theme-Cyberpunk-ff00c8?style=for-the-badge)

**Plataforma de simulación técnica interactiva guiada por inteligencia artificial.**

[Características](#-características) · [Arquitectura](#%EF%B8%8F-arquitectura) · [Inicio Rápido](#-inicio-rápido) · [Licencia](#-licencia)

</div>

---

## 📋 Descripción

**AI Interview Simulator** es un entorno interactivo y visualmente disruptivo diseñado para ayudar a desarrolladores a prepararse para entrevistas técnicas del más alto nivel. Mediante la construcción de preguntas dinámicas y evaluaciones multidimensionales impulsadas por agentes estructurados de IA, el software evalúa el rendimiento general, la solidez arquitectónica de respuestas y las capacidades de resolución de problemas del candidato en un contexto simulado.

Todo ello, envuelto en un tema visual **Cyberpunk** fuertemente estilizado para una inmersión completa.

---

## ✨ Características

| Elemento | Enfoque |
|---|---|
| 🎯 **Motor de Entrevistas** | *InterviewEngine* orquestando preguntas adaptativas según la precisión de respuestas previas. |
| 📊 **Evaluación Multidimensional** | Feedback en tiempo casi real que analiza conocimiento técnico y razonamiento. |
| 🏎️ **Estética de Alta Fidelidad** | Interfaz Cyberpunk impulsada por `Framer Motion` con transiciones de vista de datos suaves y micro-animaciones en capas superpuestas. |
| 🔒 **Backend Estable** | Operaciones robustas y bases de datos eficientes para registrar progresiones y perfiles de candidatos. |

---

## 🛠️ Stack Tecnológico

### Frontend (`/client`)
- **Tecnología Base:** React + Vite
- **Estilos:** TailwindCSS v4
- **Animaciones:** Framer Motion
- **Iconos e Interfaz:** Lucide React, clsx, tailwind-merge
- **Estado Global:** Zustand

### Backend (`/server`)
- **Servidor Web:** Node.js + Express
- **Motor de Datos:** MongoDB vía Mongoose
- **Integración de AI:** SDK de OpenAI

---

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js (v18+)
- MongoDB en ejecución local o un clúster de MongoDB Atlas
- Una API Key válida de OpenAI (recomendado el uso de modelos `gpt-4` o superiores para mejor contexto en las entrevistas)

### Configuración del Backend (Server)

1. Ingresa al directorio del servidor e instala dependencias:
   ```bash
   cd server
   npm install
   ```

2. Crea o ajusta el archivo de variables de entorno `.env` en esa misma carpeta:
   ```env
   PORT=3000
   MONGODB_URI=tu_cadena_de_conexion_mongodb
   OPENAI_API_KEY=tu_api_key_de_openai
   ```

3. Arranca el desarrollo:
   ```bash
   npm run dev
   ```

### Configuración del Frontend (Client)

1. En una nueva terminal, ve a la carpeta de cliente:
   ```bash
   cd client
   npm install
   ```

2. Arranca el motor de Vite:
   ```bash
   npm run dev
   ```

3. El navegador te presentará la aplicación (usualmente en `http://localhost:5173`). ¡Comienza la sesión y disfruta la experiencia cyberpunk y la entrevista IA!

---

## 🤝 Contribuir

¡Las Pull Requests son bienvenidas! Si notas detalles gráficos a pulir, o quieres contribuir configurando un soporte para reconocimiento de voz durante la entrevista o ampliación en el agente pre-evaluador de código, no dudes en enviar tus sugerencias.

1. Haz un fork de este repositorio
2. Crea tu rama y realiza los commits (`git checkout -b feature/ManejoDeVoz`)
3. Sube a tu fork e ingresa el Pull Request (`git push origin feature/ManejoDeVoz`)

---

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.

---

<div align="center">
Desarrollado con ❤️ por Luis Fernando Hernández Palizada
</div>
