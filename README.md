Frontend de Evaluación de Catedráticos

Resumen
- Dos pantallas: Formulario de Respuesta y Resultados.
- Cliente de API configurable por `.env` (`VITE_API_BASE_URL`).
- Sin dependencias de UI; estilos simples en `src/styles.css`.

Requisitos
- Node 18+ (recomendado).

Instalación
1) Copia `.env.example` a `.env` y ajusta `VITE_API_BASE_URL`.
2) Instala dependencias e inicia:
   - npm: `npm i && npm run dev`
   - pnpm: `pnpm i && pnpm dev`
   - yarn: `yarn && yarn dev`

Estructura
- `src/pages/Evaluate.tsx`: Formulario con 5 preguntas y comentario obligatorio.
- `src/pages/Results.tsx`: Vista que consume un único endpoint de estadísticas.
- `src/api.ts`: Cliente `fetch` y tipos. Ajusta rutas/payloads aquí.
- `src/config.ts`: `API_BASE_URL`, preguntas y modo de envío.
- `.env.example`: Base URL de la API.

Integración con tu API
- Base URL: define `VITE_API_BASE_URL=https://evaluacion-api.vercel.app` en `.env`.
- Endpoints usados:
  - GET `/api/evaluaciones/catedraticos` → devuelve catedráticos con sus cursos.
  - GET `/api/evaluaciones/preguntas` → devuelve las 5 preguntas fijas.
  - POST `/api/evaluaciones` (payload):
    ```json
    {
      "cursoId": 1,
      "comentarios": "mínimo 10 caracteres",
      "respuestas": [5, 4, 5, 4, 5]
    }
    ```
  - GET `/api/evaluaciones/estadisticas` → `calificacion_general_seminario`, `promedios_por_seminario` y eventualmente `catedraticos`.

Pantallas
- `Evaluate`: selecciona catedrático y curso (cursos vienen embebidos en el endpoint de catedráticos), muestra 5 preguntas y construye `respuestas` como arreglo de 5 enteros (1–5) en el mismo orden que las preguntas. El comentario es obligatorio (≥ 10 caracteres).
- `Results`: muestra calificación general del seminario, promedios por seminario y, si el endpoint lo incluye, tabla por catedrático.

Notas de UX
- El comentario es obligatorio en el formulario; el botón de enviar se desactiva si falta algún dato.
- Las calificaciones se seleccionan con estrellas de 1 a 5.
