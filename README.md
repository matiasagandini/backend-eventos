# Plataforma de Eventos e Inscripciones

## Descripción

API REST desarrollada con Node.js y Express para la gestión de eventos e inscripciones.

Esta es la base arquitectónica del proyecto final de Backend II y será ampliada en futuras entregas con autenticación, autorización, JWT, Passport, gestión de eventos e inscripciones.

---

## Tecnologías

- Node.js
- Express
- dotenv
- JavaScript (ES Modules)

---

## Instalación

Clonar el repositorio

```bash
git clone <url-del-repositorio>
```

Instalar dependencias

```bash
npm install
```

Crear un archivo `.env` tomando como ejemplo `.env.example`.

---

## Variables de entorno

```
PORT=
NODE_ENV=
MONGO_URL=
JWT_SECRET=
```

---

## Ejecutar

Modo desarrollo

```bash
npm run dev
```

Modo producción

```bash
npm start
```

---

## Estructura

```
src
│
├── config
├── controllers
├── dao
├── middlewares
├── models
├── repositories
├── routes
├── services
├── utils
├── app.js
└── server.js
```

---

## Endpoints disponibles

### Health Check

GET

```
/api/health
```

### Eventos

GET

```
/api/events
```

### Sessions

GET

```
/api/sessions
```