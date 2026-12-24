# Traça
### Less interruption. Better workflow.

Traça is a web application designed to simplify photo management in tattoo studios, connecting tattoo artists with studio managers through a shared workspace.

Artists can upload photographs of their work whenever they have time, while managers can access, review and download the content whenever they need it — without interrupting the artists' workflow.

Live application:** https://traca-app.netlify.app/  
GitHub repository:** https://github.com/anaisp91/GoldStreet-Manager

---

## Features

Traça provides two different user roles, each with its own workspace and permissions.

### Manager
- Create, edit and delete artist accounts.
- Access the Media Sets uploaded by their artists.
- View collection details and download photographs.
- Manage content from a centralised dashboard.

### Artist
- Access a personal workspace.
- Create, edit and delete Media Sets.
- Upload multiple photographs to each collection.
- Add descriptions and additional information for the manager.

### Image management
- Cloudinary integration for image storage.
- Support for JPEG, PNG and WEBP formats.
- Maximum file size: 5 MB per image.
- Up to 3 images per upload request.

---

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| HTTP requests | Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| File uploads | Multer, Cloudinary |
| Frontend deployment | Netlify |
| Backend deployment | Render |

---

## Technical Highlights

Some of the main technical aspects implemented in this project:

- **Full Stack architecture:** Separate frontend and backend applications communicating through a REST API.
- **Authentication:** JWT-based authentication with protected routes and bcrypt password hashing.
- **Role-based access control:** Different permissions and views for managers and artists.
- **Resource ownership:** Access to Media Sets is restricted according to the authenticated user and the manager-artist relationship.
- **Database modelling:** MongoDB schemas and relationships managed with Mongoose.
- **Image handling:** File uploads managed with Multer and image storage handled by Cloudinary.
- **CRUD operations:** Complete creation, retrieval, updating and deletion workflows for the main application resources.
- **Responsive interface:** Designed to work across desktop and mobile devices.

---

## Project Structure

The repository is organised into two main applications:

```text
GoldStreet-Manager/
│
├── frontend/
│   └── React + TypeScript application
│
├── backend/
│   └── Node.js + Express API
│
└── README.md
```

---

## Local Development

### Prerequisites
- Node.js
- npm
- MongoDB database
- Cloudinary account

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
MONGO_URI=
BCRYPT_SALT_ROUNDS=
JWT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Build and start the backend:

```bash
npm run build
npm start
```

Run backend tests:

```bash
npm test
```

### Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Other available scripts:

```bash
npm run build
npm run lint
npm run preview
```

**Note:** The frontend API configuration currently points to the deployed backend. To run both applications locally, update the Axios base URL to match your local backend address.

---

## Future Improvements

Traça is an evolving project. Some planned improvements include:

- A demo environment for recruiters and visitors.
- Notifications for important events.
- The ability for managers to mark Media Sets as used.

---

# Traça
### Less interruption. Better workflow.

Traça es una aplicación web diseñada para simplificar la gestión de fotografías en estudios de tatuaje, conectando a artistas y managers mediante un espacio de trabajo compartido.

Los artistas pueden subir fotografías de sus trabajos cuando tienen disponibilidad, mientras que los managers pueden consultarlas y descargarlas cuando las necesitan, sin interrumpir el flujo de trabajo de los artistas.

Aplicación:** https://traca-app.netlify.app/  
Repositorio GitHub:** https://github.com/anaisp91/GoldStreet-Manager

---

## Funcionalidades

Traça ofrece dos perfiles de usuario, cada uno con su propio espacio de trabajo y permisos.

### Manager
- Crear, editar y eliminar cuentas de artistas.
- Acceder a los Media Sets de sus artistas.
- Consultar los detalles de las colecciones y descargar fotografías.
- Gestionar el contenido desde un panel centralizado.

### Artista
- Acceder a su espacio de trabajo personal.
- Crear, editar y eliminar Media Sets.
- Subir varias fotografías a cada colección.
- Añadir descripciones e información adicional para el manager.

### Gestión de imágenes
- Integración con Cloudinary para el almacenamiento de imágenes.
- Compatibilidad con formatos JPEG, PNG y WEBP.
- Tamaño máximo de 5 MB por fotografía.
- Hasta 3 imágenes por petición de subida.

---

## Tecnologías

| Área | Tecnologías |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Estilos | Tailwind CSS 4 |
| Rutas | React Router 7 |
| Peticiones HTTP | Axios |
| Backend | Node.js, Express |
| Base de datos | MongoDB, Mongoose |
| Autenticación | JWT, bcrypt |
| Subida de archivos | Multer, Cloudinary |
| Despliegue frontend | Netlify |
| Despliegue backend | Render |

---

## Aspectos técnicos destacados

Principales aspectos técnicos desarrollados en el proyecto:

- **Arquitectura Full Stack:** Aplicaciones frontend y backend independientes que se comunican mediante una API REST.
- **Autenticación:** Autenticación basada en JWT, rutas protegidas y contraseñas cifradas con bcrypt.
- **Control de acceso por roles:** Permisos y vistas diferenciados para managers y artistas.
- **Control de propiedad de recursos:** El acceso a los Media Sets está restringido según el usuario autenticado y la relación entre manager y artista.
- **Modelado de datos:** Esquemas y relaciones de MongoDB gestionados con Mongoose.
- **Gestión de imágenes:** Subida de archivos mediante Multer y almacenamiento de imágenes en Cloudinary.
- **Operaciones CRUD:** Flujos completos de creación, consulta, actualización y eliminación de los principales recursos de la aplicación.
- **Interfaz responsive:** Diseñada para funcionar en dispositivos móviles y escritorio.

---

## Estructura del proyecto

El repositorio está organizado en dos aplicaciones principales:

```text
GoldStreet-Manager/
│
├── frontend/
│   └── Aplicación React + TypeScript
│
├── backend/
│   └── API Node.js + Express
│
└── README.md
```

---

## Instalación y ejecución local

### Requisitos
- Node.js
- npm
- Base de datos MongoDB
- Cuenta de Cloudinary

### Configuración del backend

```bash
cd backend
npm install
```

Crear un archivo `.env` en el directorio del backend:

```env
MONGO_URI=
BCRYPT_SALT_ROUNDS=
JWT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Compilar e iniciar el backend:

```bash
npm run build
npm start
```

Ejecutar los tests:

```bash
npm test
```

### Configuración del frontend

```bash
cd frontend
npm install
npm run dev
```

Otros scripts disponibles:

```bash
npm run build
npm run lint
npm run preview
```

Nota: La configuración de Axios del frontend apunta actualmente al backend desplegado. Para ejecutar ambas aplicaciones en local, es necesario actualizar la URL base de Axios para que apunte al backend local.

---

## Mejoras futuras

Traça es un proyecto en evolución. Algunas de las mejoras previstas son:

- Entorno demo para recruiters y visitantes.
- Notificaciones para eventos importantes.
- Posibilidad de que los managers marquen los Media Sets como utilizados.

---

*Developed as a Full Stack project.*
