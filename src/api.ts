import { API_BASE_URL } from './config'

export type Curso = {
  cursoId: number
  nombreCurso: string
  seminario: string
}

export type CatedraticoConCursos = {
  catedraticoId: number
  nombreCompleto: string
  cursos: Curso[]
}

export type Pregunta = {
  preguntaId: number
  textoPregunta: string
}

export type NuevaEvaluacion = {
  cursoId: number
  comentarios: string
  respuestas: number[]
}

export type Estadisticas = {
  catedraticos?: any[]
  calificacion_general_seminario: number
  promedios_por_seminario: { seminario: string; promedio_general: number }[]
}

async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const base = API_BASE_URL.replace(/\/$/, '')
  const res = await fetch(`${base}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`)
  }
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return (await res.json()) as T
  }
  // @ts-expect-error allow void for no-content endpoints
  return undefined
}

export async function getCatedraticosConCursos(): Promise<CatedraticoConCursos[]> {
  const r = await http<{ success: boolean; data: CatedraticoConCursos[]; message: string }>(
    '/api/evaluaciones/catedraticos'
  )
  return r.data
}

export async function getPreguntas(): Promise<Pregunta[]> {
  const r = await http<{ success: boolean; data: Pregunta[]; message: string }>(
    '/api/evaluaciones/preguntas'
  )
  return r.data
}

export async function submitEvaluation(payload: NuevaEvaluacion): Promise<void> {
  await http('/api/evaluaciones', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function getEstadisticas(): Promise<Estadisticas> {
  const r = await http<{ success: boolean; data: Estadisticas; message: string }>(
    '/api/evaluaciones/estadisticas'
  )
  return r.data
}
