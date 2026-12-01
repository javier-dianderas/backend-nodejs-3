# ShipNow API

API REST de ShipNow desarrollada con Node.js, Express y MongoDB.

El proyecto implementa una arquitectura de 3 capas (**Controller - Service - Repository**) para separar las responsabilidades de la aplicación y facilitar su mantenimiento y escalabilidad.

## Requisitos

- Node.js 22+
- MongoDB local o una instancia de MongoDB accesible
- npm

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/javier-dianderas/backend-nodejs-3.git
```

2. Ingresar al directorio del proyecto:

```bash
cd shipnow
```

3. Instalar las dependencias:

```bash
npm install
```

4. Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`.

Ejemplo:

```env
NODE_ENV=development
PORT=8080
MONGODB_URI=mongodb://localhost:27017/example
JWT_SECRET=example_jwt_secret
SHIPPING_API_KEY=example_shipping_api_key
LOGGER_LEVEL=info
CLIENT_URL=http://localhost:5173
UPLOADS_DIR=uploads
LOGS_DIR=logs
```

Los valores utilizados en `.env.example` son únicamente valores de ejemplo y no corresponden a credenciales reales.

El archivo `.env` contiene la configuración local y posibles datos sensibles, por lo que no debe subirse al repositorio.

5. Crear la carpeta `uploads` en la raíz del proyecto.

6. Iniciar la aplicación en modo desarrollo:

```bash
npm run dev
```

La aplicación valida las variables de entorno requeridas durante el arranque. Si falta alguna variable crítica, muestra un error descriptivo y no se inicia.

## Arquitectura

El proyecto utiliza una arquitectura de tres capas:

```text
Router
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
Model / MongoDB
```

### Controller

Es la capa encargada de gestionar las solicitudes y respuestas HTTP.

Recibe los datos provenientes de `req`, llama al Service correspondiente y devuelve la respuesta con el código HTTP adecuado.

El Controller no accede directamente a Mongoose ni a MongoDB.

### Service

Contiene la lógica de negocio de la aplicación.

Esta capa realiza validaciones y aplica las reglas necesarias antes de consultar o modificar información mediante el Repository.

Por ejemplo, la lógica relacionada con el cálculo del costo de envío de un producto pertenece al Service, ya que representa una regla de negocio y no una operación de acceso a datos.

### Repository

Es la única capa que conoce los detalles de persistencia y acceso a MongoDB mediante Mongoose.

El Repository se encarga de realizar las consultas, aplicar filtros y proyecciones, crear registros y actualizar o eliminar información.

Esta separación permite que la lógica de negocio permanezca independiente de la tecnología utilizada para almacenar los datos.

## ¿Por qué separar Service y Repository?

Se separaron estas responsabilidades para evitar mezclar la lógica de negocio con el acceso a la base de datos.

El **Repository** se ocupa exclusivamente de cómo se obtienen y persisten los datos utilizando Mongoose, mientras que el **Service** determina qué operaciones deben realizarse de acuerdo con las reglas del negocio.

De esta manera, si en el futuro cambia la forma de almacenamiento de datos, la lógica de negocio puede mantenerse sin depender directamente de Mongoose o MongoDB.

Además, esta separación facilita las pruebas, el mantenimiento y la escalabilidad de la aplicación.

## Configuración de entorno

Las variables de entorno se administran de forma centralizada mediante `src/config/index.js`.

Durante el arranque, la aplicación valida que estén definidas las variables críticas necesarias para su funcionamiento:

- `NODE_ENV`: entorno de ejecución (`development`, `test` o `production`).
- `PORT`: puerto en el que se inicia el servidor.
- `MONGODB_URI`: cadena de conexión a MongoDB.
- `JWT_SECRET`: clave utilizada para la generación y validación de tokens JWT.
- `SHIPPING_API_KEY`: clave de acceso al servicio externo de envíos.
- `UPLOADS_DIR`: directorio donde se almacenan los archivos recibidos por la API.
- `LOGS_DIR`: directorio donde se almacenan los archivos de logs.

También se utilizan las siguientes variables de configuración:

- `LOGGER_LEVEL`: nivel mínimo de logging en producción.
- `CLIENT_URL`: URL del cliente autorizado para consumir la API mediante CORS.

El repositorio incluye un archivo `.env.example` con valores ficticios que sirven como referencia para configurar el entorno local.

El archivo `.env` y demás archivos que contengan credenciales o información sensible no deben subirse al repositorio.

## Logging y monitoreo

La aplicación utiliza **Winston** como sistema centralizado de logging para registrar eventos relevantes durante la ejecución de ShipNow API. Esto permite identificar errores, realizar tareas de depuración y consultar el comportamiento interno de la aplicación.

La configuración del logger se centraliza en `src/config/logger.js` y se reutiliza en los distintos módulos del proyecto.

### Niveles de log

Se utilizan seis niveles personalizados para clasificar los eventos según su importancia:

| Nivel     | Prioridad | Uso                                                                                     |
| --------- | --------: | --------------------------------------------------------------------------------------- |
| `fatal`   |         0 | Fallas críticas que comprometen el funcionamiento de la aplicación.                     |
| `error`   |         1 | Errores inesperados durante el procesamiento de solicitudes u operaciones internas.     |
| `warning` |         2 | Situaciones anómalas o errores esperados, como datos inválidos o recursos inexistentes. |
| `info`    |         3 | Eventos relevantes, como el inicio del servidor y la conexión a MongoDB.                |
| `http`    |         4 | Información relacionada con las solicitudes HTTP.                                       |
| `debug`   |         5 | Información detallada utilizada durante el desarrollo y la depuración.                  |

Los registros incluyen una marca de tiempo, el nivel correspondiente y un mensaje descriptivo.

### Configuración por entorno

El comportamiento del logger depende de la configuración del entorno:

- **Desarrollo (`NODE_ENV=development`) y pruebas (`NODE_ENV=test`):** permiten visualizar registros desde el nivel `debug`, facilitando las tareas de desarrollo y depuración.
- **Producción (`NODE_ENV=production`):** utiliza el nivel mínimo definido mediante la variable `LOGGER_LEVEL`. Por ejemplo, con `LOGGER_LEVEL=info`, se muestran los niveles `info`, `warning`, `error` y `fatal`.

### Persistencia y rotación de logs

Los archivos de logs se almacenan en el directorio definido por la variable de entorno `LOGS_DIR`.

La aplicación utiliza `winston-daily-rotate-file` para gestionar los archivos de registro mediante dos archivos independientes:

- **`combined-%DATE%.log`:** almacena los mensajes de todos los niveles habilitados según la configuración global del logger.
- **`errors-%DATE%.log`:** almacena únicamente los mensajes de nivel `error` y `fatal`.

Ambos archivos cuentan con las siguientes características:

- Se realiza una rotación diaria de los archivos.
- Cada archivo tiene un tamaño máximo de 10 MB.
- Se conservan los registros de los últimos 14 días.

En entornos de desarrollo y pruebas también se muestran los registros en consola. En producción, la salida por consola está deshabilitada.

Los archivos generados por la aplicación no deben subirse al repositorio.

### Integración con la aplicación

El logger se utiliza en puntos relevantes de ShipNow API, entre ellos:

- Inicio del servidor y conexión a MongoDB.
- Errores capturados por el middleware global de manejo de errores.
- Validaciones y operaciones relacionadas con la generación de datos mock.
- Operaciones importantes de creación, actualización y consulta de pedidos.
- Situaciones en las que una ruta o un recurso solicitado no existe.

El logging complementa el manejo centralizado de errores, pero no lo reemplaza. Las respuestas HTTP mantienen el formato establecido por la API.

### Endpoint de prueba del logger

Se dispone de un endpoint de prueba para verificar el funcionamiento de los niveles de logging.

| Método | Ruta               | Descripción                                                  |
| ------ | ------------------ | ------------------------------------------------------------ |
| GET    | `/api/logger/test` | Genera registros de prueba de los seis niveles configurados. |

Para probarlo, inicia la aplicación en un entorno distinto de producción y realiza la siguiente solicitud:

`GET http://localhost:8080/api/logger/test`

El endpoint genera mensajes de los niveles `debug`, `http`, `info`, `warning`, `error` y `fatal`, permitiendo comprobar su salida en consola y su persistencia en los archivos de logs, de acuerdo con la configuración de cada transport.

Este endpoint es una herramienta de diagnóstico y se encuentra deshabilitado en producción.

## Documentación de API con Swagger

ShipNow API utiliza **Swagger UI** y **OpenAPI 3.0** para documentar sus endpoints y facilitar la consulta y prueba de las operaciones disponibles.

La documentación interactiva se encuentra disponible en la siguiente ruta:

| Recurso    | URL                              |
| ---------- | -------------------------------- |
| Swagger UI | `http://localhost:8080/api/docs` |

### ¿Cómo acceder a la documentación?

1. Configurar las variables de entorno según las indicaciones de la sección **Instalación**.
2. Iniciar el servidor utilizando `npm run dev`.
3. Abrir `http://localhost:8080/api/docs` en el navegador.
4. Seleccionar el módulo y endpoint que se desea consultar.
5. Utilizar la opción **Try it out** para ejecutar solicitudes directamente desde Swagger UI.

### Módulos documentados

La documentación está organizada mediante tags para facilitar la navegación:

| Módulo         | Descripción                                                                 |
| -------------- | --------------------------------------------------------------------------- |
| **Users**      | Operaciones de consulta, creación, actualización y eliminación de usuarios. |
| **Orders**     | Operaciones relacionadas con la gestión de pedidos.                         |
| **Deliveries** | Operaciones relacionadas con la gestión de entregas.                        |
| **Stores**     | Operaciones relacionadas con la gestión de comercios.                       |
| **Mocks**      | Generación de datos ficticios y carga de datos de prueba en MongoDB.        |
| **Logger**     | Endpoint de validación de los niveles de logging configurados en Winston.   |

### Schemas y respuestas

Se utilizan schemas reutilizables para representar las principales entidades y estructuras de respuesta de la API:

- **User:** estructura de los usuarios.
- **Order:** estructura de los pedidos.
- **Delivery:** estructura de las entregas.
- **Store:** estructura de los comercios.
- **OrderItem:** estructura de los productos incluidos en un pedido.
- **SuccessResponse:** formato estándar de las respuestas exitosas.
- **ErrorResponse:** formato estándar de las respuestas de error.

Los endpoints documentan sus métodos HTTP, parámetros, cuerpos de solicitud cuando corresponda, respuestas exitosas y posibles errores.

También se documentan los errores de validación, recursos no encontrados, errores internos y las validaciones específicas de los módulos de pedidos, entregas, comercios y mocks.

## Testing funcional

El proyecto incorpora una suite de pruebas funcionales automatizadas para validar los principales endpoints de ShipNow API.

Las pruebas permiten verificar tanto los escenarios exitosos como los errores esperados, comprobando los códigos HTTP, la estructura de las respuestas y las propiedades importantes de cada recurso.

### Herramientas utilizadas

Se utilizan las siguientes herramientas para implementar las pruebas:

| Herramienta           | Descripción                                                                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Mocha**             | Framework encargado de organizar y ejecutar los casos de prueba.                                                                 |
| **Chai**              | Librería utilizada para realizar las aserciones y validar los resultados.                                                        |
| **Supertest**         | Permite realizar solicitudes HTTP a la aplicación Express sin necesidad de iniciar manualmente un servidor.                      |
| **MongoMemoryServer** | Permite iniciar una instancia temporal y aislada de MongoDB para ejecutar las pruebas sin depender de una base de datos externa. |

### Configuración del entorno de testing

El entorno de testing se encuentra separado del entorno de desarrollo para evitar que las pruebas modifiquen información utilizada por la aplicación.

Para ello, se utiliza **MongoMemoryServer**, que inicia automáticamente una instancia temporal de MongoDB durante la ejecución de la suite de pruebas.

Las variables de entorno necesarias para ejecutar la aplicación en modo testing se configuran desde el archivo `test/setup.js`, por lo que no es necesario crear un archivo `.env.test` ni configurar manualmente una conexión a MongoDB Atlas o a una instancia local.

La base de datos temporal utiliza el nombre `shipnow-test` y permanece disponible durante la ejecución de las pruebas.

### Ejecución de las pruebas

Para ejecutar la suite completa desde la raíz del proyecto:

```bash
npm run test
```

El comando ejecuta los casos de prueba definidos en la carpeta `test/`.

Las pruebas utilizan la aplicación Express exportada desde `src/app.js`, sin necesidad de levantar manualmente el servidor HTTP.

MongoMemoryServer inicia automáticamente la instancia temporal de MongoDB antes de ejecutar las pruebas y la detiene al finalizar.

### Organización de las pruebas

Los tests se encuentran organizados en la carpeta `test/`, agrupados por recurso o módulo para facilitar su mantenimiento.

```text
test/
├── delivery.test.js
├── health.test.js
├── logger.test.js
├── middleware.test.js
├── mock.test.js
├── order.test.js
├── setup.js
├── store.test.js
├── swagger.test.js
└── user.test.js
```

### Módulos y escenarios cubiertos

La suite contempla los siguientes módulos y escenarios:

| Módulo         | Escenarios exitosos                                                                                      | Escenarios de error                                                       |
| -------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **Users**      | Crear, actualizar, obtener por ID, listar y eliminar.                                                    | Validar errores cuando corresponda en todos los escenarios.               |
| **Orders**     | Crear, actualizar, obtener por ID, listar y eliminar.                                                    | Validar errores cuando corresponda en todos los escenarios.               |
| **Deliveries** | Crear, actualizar, obtener por ID, listar y eliminar.                                                    | Validar errores cuando corresponda en todos los escenarios.               |
| **Stores**     | Crear, actualizar, obtener por ID, listar y eliminar.                                                    | Validar errores cuando corresponda en todos los escenarios.               |
| **Mocks**      | Listar y generar usuarios, pedidos, entregas y comercios ficticios.                                      | Cantidades inválidas, valores negativos o superiores al límite permitido. |
| **Logger**     | Acceder al endpoint de prueba y verificar el código HTTP y el mensaje de respuesta.                      | No se validan escenarios de error específicos del logger.                 |
| **Swagger**    | Acceder a la documentación interactiva.                                                                  | Validar la respuesta de la ruta de documentación.                         |
| **Middleware** | Validar el manejador de rutas inexistentes.                                                              | Validar las respuestas de error correspondientes.                         |
| **Health**     | Verificar el estado del servicio y la información del entorno, tiempo de actividad y fecha de respuesta. | —                                                                         |

También se comprueban los errores de rutas inexistentes y las respuestas generadas por el middleware global de manejo de errores.

Cada prueba valida el código HTTP y la estructura de la respuesta, incluyendo el estado, el mensaje y el código interno de error cuando corresponda.

### Datos de prueba y limpieza

Los datos utilizados durante las pruebas son controlados y descartables.

Se generan o crean dentro del entorno de testing, evitando depender de registros previamente cargados de forma manual.

Para garantizar que las pruebas sean repetibles:

- Se utilizan datos ficticios para la creación de usuarios y pedidos.
- Los recursos necesarios se crean durante la ejecución de las pruebas.
- Se utiliza una instancia temporal de MongoDB mediante MongoMemoryServer, independiente de los entornos de desarrollo y producción.
- Al finalizar la suite, se eliminan los datos de la base temporal, se desconecta Mongoose y se detiene la instancia de MongoMemoryServer.
- También se elimina el directorio de archivos utilizado durante las pruebas (`uploads/test`).

Los archivos de logs generados durante las pruebas se almacenan en el directorio configurado mediante `LOGS_DIR` y no se eliminan automáticamente mediante el proceso de limpieza.

De esta manera, la suite puede ejecutarse sin depender del estado previo de una base de datos externa ni afectar la información de los entornos de desarrollo o producción.

## Constantes

Los valores inmutables del dominio, como los roles de usuario y los estados de pedidos y entregas, se encuentran centralizados en `src/utils/constants.js`.

Esto evita utilizar strings directamente en diferentes partes de la aplicación y permite mantener estos valores en un único lugar.

## Docker

La aplicación se ejecuta mediante Docker Compose, utilizando dos servicios:

- **api:** API ShipNow, construida sobre Node.js 22 Alpine.
- **mongo:** Base de datos MongoDB 7.

La API espera a que MongoDB se encuentre disponible mediante un healthcheck antes de iniciar.

### Construcción de las imágenes

Para construir las imágenes Docker, ejecutar:

```bash
npm run docker:build
```

### Ejecución de los servicios

Para construir e iniciar los servicios en segundo plano, ejecutar:

```bash
npm run docker:up
```

También es posible iniciar los servicios mostrando los logs directamente en la consola:

```bash
npm run docker:up:logs
```

La aplicación estará disponible en:

`http://localhost:8080`

MongoDB estará disponible en el puerto `27017`.

### Comandos disponibles

| Comando                   | Descripción                                         |
| ------------------------- | --------------------------------------------------- |
| `npm run docker:build`    | Construye las imágenes Docker.                      |
| `npm run docker:up`       | Construye e inicia los servicios en segundo plano.  |
| `npm run docker:up:logs`  | Inicia los servicios mostrando los logs en consola. |
| `npm run docker:logs`     | Muestra los logs de todos los servicios.            |
| `npm run docker:logs:api` | Muestra los logs del servicio API.                  |
| `npm run docker:down`     | Detiene y elimina los contenedores.                 |

### Persistencia de archivos, logs y base de datos

Se utilizan volúmenes para conservar los archivos subidos, los logs y los datos de MongoDB fuera de los contenedores:

| Directorio o volumen del host | Directorio del contenedor | Descripción                             |
| ----------------------------- | ------------------------- | --------------------------------------- |
| `./uploads`                   | `/app/uploads`            | Archivos subidos por los usuarios.      |
| `./logs`                      | `/app/logs`               | Archivos de logs generados por Winston. |
| `mongo_data`                  | `/data/db`                | Datos persistentes de MongoDB.          |

Los directorios `uploads` y `logs` se mantienen en el equipo local. El volumen `mongo_data` permite conservar la información de MongoDB incluso cuando se eliminan los contenedores.

**Nota:** El comando `npm run docker:down` elimina los contenedores, pero conserva los datos de MongoDB. Para eliminar también el volumen de datos, ejecutar:

```bash
docker compose down -v
```

### Variables de entorno

Las variables de entorno se proporcionan mediante el archivo `.env`, configurado en Docker Compose.

Adicionalmente, se establecen las siguientes variables para el contenedor de la API:

- `NODE_ENV`: entorno de ejecución (`development`).
- `PORT`: puerto de ejecución de la API (`8080`).
- `MONGODB_URI`: cadena de conexión a MongoDB dentro de la red de Docker (`mongodb://mongo:27017/shipnow`).
- `UPLOADS_DIR`: directorio de almacenamiento de archivos (`/app/uploads`).
- `LOGS_DIR`: directorio de almacenamiento de logs (`/app/logs`).

### Archivos excluidos de la imagen

El archivo `.dockerignore` evita incluir en el contexto de construcción archivos y directorios innecesarios o sensibles, como:

- `node_modules`
- Archivos `.env`
- `.git`
- `logs`
- `uploads`
- `coverage`
- Archivos de logs temporales.

## Endpoints

| Método | Ruta                       | Descripción                                                                                 |
| ------ | -------------------------- | ------------------------------------------------------------------------------------------- |
| GET    | `/api/health`              | Verifica el estado de la API y devuelve el entorno, tiempo de actividad y fecha de consulta |
| GET    | `/api/users`               | Listar usuarios                                                                             |
| POST   | `/api/users`               | Crear usuario                                                                               |
| GET    | `/api/users/:id`           | Obtener usuario                                                                             |
| PUT    | `/api/users/:id`           | Actualizar usuario                                                                          |
| POST   | `/api/users/:id/documents` | Agregar documento asociado al usuario                                                       |
| DELETE | `/api/users/:id`           | Eliminar usuario                                                                            |
| GET    | `/api/orders`              | Listar órdenes                                                                              |
| POST   | `/api/orders`              | Crear orden                                                                                 |
| GET    | `/api/orders/:id`          | Obtener orden                                                                               |
| PUT    | `/api/orders/:id`          | Actualizar orden                                                                            |
| POST   | `/api/orders/:id/proof`    | Agregar comprobante asociado a la orden                                                     |
| DELETE | `/api/orders/:id`          | Eliminar orden                                                                              |
| GET    | `/api/deliveries`          | Listar entregas                                                                             |
| POST   | `/api/deliveries`          | Crear entrega                                                                               |
| GET    | `/api/deliveries/:id`      | Obtener entrega                                                                             |
| PUT    | `/api/deliveries/:id`      | Actualizar entrega                                                                          |
| DELETE | `/api/deliveries/:id`      | Eliminar entrega                                                                            |
| GET    | `/api/stores`              | Listar comercios                                                                            |
| POST   | `/api/stores`              | Crear comercio                                                                              |
| GET    | `/api/stores/:id`          | Obtener comercio                                                                            |
| PUT    | `/api/stores/:id`          | Actualizar comercio                                                                         |
| DELETE | `/api/stores/:id`          | Eliminar comercio                                                                           |
| GET    | `/api/logger/test`         | Prueba los niveles del logger                                                               |
| GET    | `/api/docs`                | Documentación en Swagger                                                                    |

**Nota:** Los endpoints de Swagger (`/api/docs`) y prueba del Logger (`/api/logger/test`) están habilitados únicamente en entornos distintos de producción. Se deshabilitan automáticamente cuando `NODE_ENV=production`.

### Carga de archivos

La API permite cargar documentos y comprobantes mediante Multer, aplicando las siguientes restricciones:

- **Formatos permitidos:** PDF, JPEG, JPG, PNG y WEBP.
- **Tamaño máximo:** 5 MB por archivo.
- **Cantidad máxima:** 1 archivo por solicitud.
- **Validación:** se verifica tanto la extensión como el tipo MIME del archivo.
- **Almacenamiento:** los archivos se guardan en la ruta configurada mediante la variable de entorno `UPLOADS_DIR`.

Si un archivo no cumple las restricciones, la API devuelve un error controlado.

### Mocks

Herramientas de desarrollo para tener datos con los que probar la API. Los usuarios se generan con [Faker](https://fakerjs.dev/).

| Método | Ruta                           | Descripción                                                                        |
| ------ | ------------------------------ | ---------------------------------------------------------------------------------- |
| GET    | `/api/mocks/users?qty=10`      | Devuelve usuarios falsos. **No** los guarda                                        |
| GET    | `/api/mocks/orders?qty=10`     | Devuelve órdenes falsas. **No** los guarda                                         |
| GET    | `/api/mocks/deliveries?qty=10` | Devuelve entregas falsas. **No** los guarda                                        |
| GET    | `/api/mocks/stores?qty=10`     | Devuelve comercios falsos. **No** los guarda                                       |
| POST   | `/api/mocks/seed?qty=10`       | Genera usuarios, órdenes, entregas y comercios falsos y los **inserta** en MongoDB |

**Nota:** Los endpoints de Mocks (`/api/mocks`) están habilitados únicamente en entornos distintos de producción. Se deshabilitan automáticamente cuando `NODE_ENV=production`.

- `qty` llega por query string. En `seed` también se acepta en el body (`{ "qty": 10 }`); si vienen los dos, se usa el query.
- Sin `qty` se usan 10.
- `qty` tiene que ser un entero entre 0 y 400. En `seed` tiene que ser mayor a 0, porque insertar 0 usuarios no tiene sentido.
- Los usuarios generados son `customer` o `driver` (3 a 1, porque los pedidos necesitan clientes), nunca `admin`, y todos tienen la contraseña `coder123!`.
- El email lleva un sufijo random para no chocar con el índice `unique`.
- Las órdenes tienen de 1 a 3 items, en cada item la cantidad va de 1 a 5 y el precio de 10.0 a 100.0

Respuesta de `POST /api/mocks/seed?qty=10`:

```json
{
  "status": "success",
  "message": "Seed de entidades",
  "payload": { "users": 10, "orders": 10, "deliveries": 10, "stores": 10 }
}
```

Errores (400):

| Request                              | Mensaje                                           |
| ------------------------------------ | ------------------------------------------------- |
| `?qty=muchos`, `?qty=-1`, `?qty=2.5` | `qty debe ser un número entero mayor o igual a 0` |
| `?qty=401`                           | `qty no puede superar 400`                        |
| `POST /seed?qty=0`                   | `qty debe ser mayor a 0`                          |

Todas las respuestas siguen el mismo formato:

```json
{ "status": "success", "message": "", "payload": {} }
{ "status": "error", "message": "Pedido no encontrado", "code": "ORDER_NOT_FOUND" }
```

## Paginación y filtros

Para optimizar las consultas y evitar devolver grandes cantidades de registros en una sola solicitud, los endpoints de listado implementan un mecanismo de paginación y filtrado.

### Parámetros de paginación

Los endpoints de listado admiten los siguientes parámetros opcionales:

| Parámetro | Descripción                       | Valor predeterminado | Restricción                                                 |
| --------- | --------------------------------- | -------------------: | ----------------------------------------------------------- |
| `page`    | Número de página solicitada.      |                    1 | Debe ser un entero positivo.                                |
| `limit`   | Cantidad de registros por página. |                   10 | Debe ser un entero positivo, con un máximo de 50 registros. |

Si no se especifican estos parámetros, la API utiliza los valores predeterminados.

Cuando se solicita una cantidad superior al máximo permitido, el valor de `limit` se ajusta automáticamente a 50.

### Filtros disponibles

Los endpoints permiten filtrar los resultados según los siguientes criterios:

| Endpoint              | Parámetro  | Descripción                                    | Ejemplo          |
| --------------------- | ---------- | ---------------------------------------------- | ---------------- |
| `GET /api/users`      | `role`     | Filtra usuarios por su rol.                    | `role=customer`  |
| `GET /api/orders`     | `status`   | Filtra pedidos por su estado.                  | `status=created` |
| `GET /api/deliveries` | `status`   | Filtra entregas por su estado.                 | `status=pending` |
| `GET /api/stores`     | `isActive` | Filtra comercios según su estado de actividad. | `isActive=true`  |

Los filtros son opcionales y pueden combinarse con los parámetros de paginación.

### Ejemplos de solicitudes

Consultar la segunda página de usuarios, mostrando hasta 15 registros por página y filtrando por rol:

`GET /api/users?page=2&limit=15&role=customer`

Consultar pedidos con estado `created`:

`GET /api/orders?page=1&limit=10&status=created`

Consultar entregas pendientes:

`GET /api/deliveries?status=pending`

Consultar únicamente comercios activos:

`GET /api/stores?isActive=true`

### Validación de parámetros

La API valida los parámetros de paginación y los filtros recibidos para evitar consultas con valores incorrectos.

Entre las validaciones implementadas se encuentran:

- Los parámetros `page` y `limit` deben ser números enteros positivos.
- Los filtros `role` y `status` deben contener valores admitidos por la aplicación.
- El parámetro `isActive` debe recibir `true` o `false`.

Cuando se recibe un parámetro inválido, la API devuelve una respuesta HTTP `400 Bad Request`, con un código de error específico según el tipo de validación:

| Código                    | Descripción                                                 |
| ------------------------- | ----------------------------------------------------------- |
| `INVALID_PAGINATION`      | Valor inválido en los parámetros `page` o `limit`.          |
| `INVALID_USER_ROLE`       | El rol especificado no es válido.                           |
| `INVALID_ORDER_STATUS`    | El estado del pedido no es válido.                          |
| `INVALID_DELIVERY_STATUS` | El estado de la entrega no es válido.                       |
| `INVALID_IS_ACTIVE`       | El valor del filtro de actividad del comercio no es válido. |

Las respuestas de los endpoints de listado incluyen los datos de paginación (`page` y `limit`) junto con los registros obtenidos en `payload`.

## Scripts

| Comando                   | Uso                                                   |
| ------------------------- | ----------------------------------------------------- |
| `npm install`             | Instalar las dependencias del proyecto.               |
| `npm run dev`             | Ejecutar la aplicación en modo desarrollo con nodemon |
| `npm start`               | Ejecutar la aplicación                                |
| `npm run test`            | Ejecutar la suite de pruebas                          |
| `npm run docker:build`    | Construye las imágenes                                |
| `npm run docker:up`       | Construye e inicia los servicios en segundo plano     |
| `npm run docker:up:logs`  | Construye e inicia mostrando los logs                 |
| `npm run docker:logs`     | Muestra los logs de todos los servicios               |
| `npm run docker:logs:api` | Muestra únicamente los logs de la API                 |
| `npm run docker:down`     | Detiene y elimina los contenedores                    |

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- nodemon
- Winston
- winston-daily-rotate-file
- Faker.js
- Swagger UI Express
- swagger-jsdoc
- Mocha
- Chai
- Supertest
- Multer
- Docker
- mongodb-memory-server
