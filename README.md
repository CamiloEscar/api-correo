# Correo Argentino Tracking API (No Oficial)

Esta es una API REST no oficial que permite consultar el estado de seguimiento (tracking) de envíos de Correo Argentino. Utiliza técnicas de scraping para obtener la información directamente del sitio público de Correo Argentino.

**ADVERTENCIA LEGAL**: Esta API no es oficial, no está afiliada, mantenida, autorizada ni respaldada por Correo Argentino. Es un proyecto independiente y debe ser utilizado de manera responsable. El uso de esta API es bajo su propio riesgo.

## Características

-   **Seguimiento en tiempo real**: Consulta el estado actual e historial de tus envíos.
-   **Cache con Redis**: Almacena en caché los resultados para reducir la carga al sitio de Correo Argentino y mejorar la velocidad de respuesta. (Opcional)
-   **Rate Limiting**: Limita la cantidad de peticiones para prevenir abusos.
-   **Documentación con Swagger**: Endpoint documentado y listo para probar en `/api-docs`. La documentación se genera automáticamente a partir de los comentarios en el código fuente (`src/routes`).
-   **Contenerizada con Docker**: Fácil de desplegar en cualquier entorno compatible con Docker.
-   **Logging**: Sistema de logs profesional con Winston.
-   **Calidad de Código**: Configuración de ESLint para un código limpio y consistente.
-   **Testing**: Pruebas unitarias y de integración con Jest y Supertest.
-   **CI/CD**: Pipeline automatizado con GitHub Actions para linting, testing y despliegue.

## Stack Tecnológico

-   Node.js
-   Express
-   Axios & Cheerio (para scraping)
-   Redis (cache opcional)
-   Docker
-   Winston (logging)
-   Swagger (documentación)
-   Jest & Supertest (testing)
-   ESLint (linting)

## Estructura del Proyecto

El proyecto sigue una arquitectura modular para facilitar el mantenimiento y la escalabilidad. La lógica de negocio está separada de la configuración del servidor y de la capa de acceso a datos.

-   `src/controllers`: Manejan la lógica de las peticiones HTTP.
-   `src/services`: Contienen la lógica de negocio principal (ej. scraping).
-   `src/routes`: Definen los endpoints de la API.
-   `src/middlewares`: Contienen funciones que se ejecutan antes de las rutas (rate-limit, errores).
-   `src/utils`: Utilidades como el logger o el cliente de Redis.
-   `tests`: Contiene las pruebas automatizadas.
-   `.github/workflows`: Define el pipeline de CI/CD.

## Instalación

1.  Clona el repositorio:
    ```bash
    git clone https://github.com/tu-usuario/correo-argentino-api.git
    cd correo-argentino-api
    ```

2.  Instala las dependencias:
    ```bash
    npm install
    ```

3.  Crea un archivo `.env` a partir del ejemplo y configúralo:
    ```bash
    cp .env.example .env
    ```
    Edita el archivo `.env` con tu configuración.

## Cómo Correr la Aplicación

### Con Node.js (Desarrollo)

```bash
npm run dev
```

La API estará disponible en `http://localhost:3000`.

### Con Docker (Producción)

Este es el método recomendado para producción.

1.  Asegúrate de tener Docker y Docker Compose instalados.
2.  Levanta los servicios:

    ```bash
    docker-compose up -d
    ```

La API estará disponible en `http://localhost:3000` y se conectará automáticamente al contenedor de Redis.

## Uso de la API

### Endpoint Principal (Tracking)

`GET /api/tracking/:codigo`

Realiza una petición `GET` para obtener la información de seguimiento.

### Endpoint de Consulta de CPA

`POST /api/cpa-lookup`

Realiza una petición `POST` para obtener el Código Postal Argentino (CPA) de una dirección.

#### Ejemplo de Request (CPA)

```bash
curl -X POST http://localhost:3000/api/cpa-lookup \
     -H "Content-Type: application/json" \
     -d '{
           "provincia": "BUENOS AIRES",
           "localidad": "LA PLATA",
           "calle": "GALARZA",
           "altura": "825"
         }'
```

#### Ejemplo de Respuesta Exitosa (CPA)

```json
{
  "provincia": "BUENOS AIRES",
  "localidad": "LA PLATA",
  "calle": "GALARZA",
  "altura": "825",
  "cpa": "B1900ABC",
  "recomendaciones": [
    "Ingresá la dirección sin acentos ni apóstrofes.",
    "No indiques el tipo de calle (como ser Avenida, Diagonal, Calle, Pasaje, Boulevard) o sus abreviaturas.",
    "No es necesario que escribas el nombre completo, solo la parte más importante."
  ],
  "notas": [
    "El CPA está compuesto por un código alfanumérico de 8 caracteres..."
  ]
}
```

#### Ejemplo de Request

```bash
curl http://localhost:3000/api/tracking/TU_CODIGO_DE_SEGUIMIENTO
```

#### Ejemplo de Respuesta Exitosa

```json
{
  "codigo": "TU_CODIGO_DE_SEGUIMIENTO",
  "estado": "ENTREGADO",
  "ultima_actualizacion": "2024-05-21T15:30:00.000Z",
  "historial": [
    { "fecha": "21-05-2024 12:30", "evento": "INTENTO DE ENTREGA" }
  ]
}
```

## Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

## Changelog

Todas las actualizaciones y cambios importantes del proyecto se documentan en el archivo `CHANGELOG.md`.
