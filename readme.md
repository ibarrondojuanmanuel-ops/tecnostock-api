# TecnoStock API

Proyecto final del curso de Node.js - Talento Tech 2026.

## Sobre el proyecto

Para este trabajo decidí desarrollar una API REST que permita gestionar un inventario de productos tecnológicos, como placas Arduino, sensores, teclados y otros componentes electrónicos.

La idea fue aplicar los contenidos trabajados durante el curso a un ejemplo concreto. La API permite consultar, agregar, modificar y eliminar productos de una base de datos alojada en Firebase.

También incorporé un sistema de autenticación mediante JWT para que solamente los usuarios autorizados puedan modificar los productos.

## Tecnologías utilizadas

- Node.js
- Express
- JavaScript
- Firebase y Cloud Firestore
- JSON Web Token (JWT)
- Dotenv
- CORS
- Body Parser

Para realizar las pruebas utilicé Postman. El código se encuentra alojado en GitHub y la aplicación está desplegada en Vercel.

## Organización del proyecto

El código está dividido en diferentes carpetas, siguiendo la arquitectura por capas trabajada durante el curso.

`config`: configuración y conexión con Firebase.
`routes`: definición de las rutas de la API.
`controllers`: recepción de solicitudes y envío de respuestas.
`services`: lógica de productos y autenticación.
`models`: operaciones con la base de datos.
`middlewares`: validación de tokens y permisos de acceso.

El archivo `index.js` es el punto de entrada de la aplicación.

Dentro de la carpeta `services` se encuentran los archivos `products.service.js` y `auth.service.js`, que permiten separar la lógica de los controladores.

## Base de datos

Utilicé Cloud Firestore para almacenar los productos dentro de una colección llamada `products`.

Cada producto tiene un nombre, una categoría, un precio y una cantidad disponible en stock. El ID es generado automáticamente por Firestore.

## Rutas de la API

| Método | Ruta | Función |
|---|---|---|
| GET | / | Mensaje de bienvenida |
| GET | /ping | Comprobar el funcionamiento |
| GET | /api/products | Consultar todos los productos |
| GET | /api/products/:id | Consultar un producto por ID |
| POST | /auth/login | Iniciar sesión |
| POST | /api/products/create | Agregar un producto |
| PUT | /api/products/:id | Modificar un producto |
| DELETE | /api/products/:id | Eliminar un producto |

Las consultas son públicas. Para agregar, modificar o eliminar productos es necesario contar con un token válido y permisos de administrador.

## Autenticación

Para obtener el token se debe realizar una solicitud POST a `/auth/login` con el usuario y la contraseña configurados.

```json
{
    "username": "admin",
    "password": ""
}
```

El token obtenido se utiliza en las solicitudes protegidas mediante Bearer Token.

## Ejemplo de un producto

Para agregar un producto se utiliza la ruta POST `/api/products/create`, enviando los datos en formato JSON.

```json
{
    "nombre": "Arduino UNO",
    "categoria": "Robótica",
    "precio": 20000,
    "stock": 15
}
```

## Cómo ejecutar el proyecto

Primero se debe clonar el repositorio:

```bash
git clone https://github.com/ibarrondojuanmanuel-ops/tecnostock-api.git
```

Ingresar a la carpeta:

```bash
cd tecnostock-api
```

Instalar las dependencias:

```bash
npm install
```

Crear un archivo `.env` con las siguientes variables:

```env
PORT=3000
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
FIREBASE_EMAIL=
FIREBASE_PASSWORD=
JWT_SECRET=
API_USER=
API_PASSWORD=
```

Para completar estas variables es necesario contar con un proyecto de Firebase, configurar Firestore, habilitar la autenticación por correo y contraseña y establecer las reglas de acceso correspondientes.

El archivo `.env` no está incluido en GitHub por cuestiones de seguridad.

Para iniciar la aplicación:

```bash
npm start
```

El servidor se ejecutará en:

http://localhost:3000

## Pruebas realizadas

Durante el desarrollo fui realizando diferentes pruebas con Postman, primero de manera local y luego desde Vercel.

Comprobé la consulta, creación, modificación y eliminación de productos, además del inicio de sesión y la generación de tokens.

También realicé pruebas con productos inexistentes, rutas incorrectas y solicitudes sin autorización.

En el entorno local comprobé la validación de datos y los permisos de acceso.

Los códigos de respuesta utilizados en la API son:

- 200: operación exitosa.
- 201: producto creado.
- 400: datos incorrectos.
- 401: falta de autenticación o token inválido.
- 403: acceso no autorizado.
- 404: producto o ruta no encontrada.
- 500: error interno del servidor.

## Despliegue

La API se encuentra disponible en:

https://tecnostock-api.vercel.app/

Para consultar los productos directamente desde el navegador:

https://tecnostock-api.vercel.app/api/products

Para el despliegue utilicé Vercel, incorporando el archivo `vercel.json` para establecer la configuración del framework Express.

## Comentario final

Este proyecto me permitió comprender mejor cómo funciona una aplicación backend, desde la creación de las rutas hasta la conexión con una base de datos y su publicación en Internet.

Uno de los aspectos más interesantes del trabajo fue poder comprobar que las operaciones que realizaba de manera local también funcionaban una vez publicada la aplicación.

## Autor

Juan Manuel Ibarrondo

Talento Tech - Node.js - 2026
