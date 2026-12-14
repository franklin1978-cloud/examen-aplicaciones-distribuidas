# Examen AD - Catálogo distribuido de países

## Requisitos
Docker Engine y Docker Compose v2.

## Instalación
1. Copiar `.env.example` como `.env`.
2. Editar las contraseñas de `.env`.
3. Desde esta carpeta ejecutar:
   ```bash
   docker compose up -d --build
   ```
4. Comprobar:
   ```bash
   docker compose ps
   curl http://localhost:3000/api/salud
   curl http://localhost:3000/api/pais
   ```
5. En otra terminal, servir el frontend desde el host:
   ```bash
   cd frontend
   python3 -m http.server 8080
   ```
6. Abrir http://localhost:8080

## API
- GET `/api` saludo
- GET `/api/salud` salud del backend y MySQL
- GET `/api/pais` lista países
- GET `/api/pais/:id` detalle
- POST `/api/pais` crea país
- PUT `/api/pais/:id` actualiza país
- DELETE `/api/pais/:id` elimina país

Ejemplo POST:
```json
{
  "nombre": "Uruguay",
  "codigo": "URY",
  "capital": "Montevideo",
  "continente": "América del Sur"
}
```

Los campos son validados con Joi. El esquema y los países de ejemplo se cargan mediante migración y seed de Knex al iniciar la API.

## Persistencia
Los datos se almacenan en el volumen Docker `paises_data`. Para detener y volver a iniciar sin borrar datos:
```bash
docker compose down
docker compose up -d
```
No usar `docker compose down -v` si se desea conservar la base de datos.

## Alcance
Esta versión implementa frontend, backend y MySQL. Asterisk y softphones no están incluidos.
