import { useEffect, useMemo, useState } from 'react'
import Rating from '../components/Rating'
import {
  CatedraticoConCursos,
  Curso,
  Pregunta,
  getCatedraticosConCursos,
  getPreguntas,
  submitEvaluation,
  NuevaEvaluacion,
} from '../api'

type AnswersMap = Record<number, number>

export default function Evaluate() {
  const [catedraticos, setCatedraticos] = useState<CatedraticoConCursos[]>([])
  const [cursos, setCursos] = useState<Curso[]>([])
  const [preguntas, setPreguntas] = useState<Pregunta[]>([])

  const [catedraticoId, setCatedraticoId] = useState<number | ''>('')
  const [cursoId, setCursoId] = useState<number | ''>('')
  const [answers, setAnswers] = useState<AnswersMap>({})
  const [comentarios, setComentarios] = useState('')

  const [loadingCatedraticos, setLoadingCatedraticos] = useState(true)
  const [loadingPreguntas, setLoadingPreguntas] = useState(true)

  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Load catedraticos (with cursos) and preguntas on mount
  useEffect(() => {
    let mounted = true
    setLoadingCatedraticos(true)
    getCatedraticosConCursos()
      .then((data) => {
        if (!mounted) return
        setCatedraticos(data)
      })
      .catch((e: any) => setError(e?.message || 'Error al cargar catedráticos'))
      .finally(() => setLoadingCatedraticos(false))

    setLoadingPreguntas(true)
    getPreguntas()
      .then((qs) => {
        if (!mounted) return
        setPreguntas(qs)
        // Init answers map to 0 for each pregunta
        const init: AnswersMap = {}
        qs.forEach((q) => (init[q.preguntaId] = 0))
        setAnswers(init)
      })
      .catch((e: any) => setError(e?.message || 'Error al cargar preguntas'))
      .finally(() => setLoadingPreguntas(false))

    return () => {
      mounted = false
    }
  }, [])

  // Update cursos when catedratico changes (from cached list)
  useEffect(() => {
    if (typeof catedraticoId !== 'number') {
      setCursos([])
      setCursoId('')
      return
    }
    const cat = catedraticos.find((c) => c.catedraticoId === catedraticoId)
    setCursos(cat?.cursos || [])
    setCursoId('')
  }, [catedraticoId])

  const totalPreguntas = preguntas.length
  const allAnswered = useMemo(
    () => totalPreguntas > 0 && preguntas.every((p) => (answers[p.preguntaId] ?? 0) >= 1),
    [preguntas, answers, totalPreguntas]
  )

  const isValid =
    typeof catedraticoId === 'number' &&
    typeof cursoId === 'number' &&
    comentarios.trim().length >= 10 &&
    allAnswered

  const handleChangeAnswer = (preguntaId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [preguntaId]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    setError(null)
    if (!isValid) {
      setError('Por favor completa catedrático, curso, comentario y todas las calificaciones (1-5).')
      return
    }
    try {
      setSubmitting(true)
      const payload: NuevaEvaluacion = {
        cursoId: cursoId as number,
        comentarios: comentarios.trim(),
        respuestas: preguntas.map((p) => answers[p.preguntaId]),
      }
      await submitEvaluation(payload)
      setMessage('¡Evaluación registrada! ¡Gracias por tu aporte!')
      // Reset form
      setCatedraticoId('')
      setCursoId('')
      setCursos([])
      const reset: AnswersMap = {}
      preguntas.forEach((p) => (reset[p.preguntaId] = 0))
      setAnswers(reset)
      setComentarios('')
    } catch (err: any) {
      setError(err?.message || 'Error al enviar la evaluación')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section>
      <h1>Formulario de Respuesta</h1>
      <p className="muted">Todas las respuestas son anónimas. El comentario es obligatorio.</p>
      <form className="card" onSubmit={handleSubmit}>
        <div className="grid">
          <label>
            <span>Catedrático</span>
            <select
              value={catedraticoId === '' ? '' : String(catedraticoId)}
              onChange={(e) => setCatedraticoId(e.target.value ? Number(e.target.value) : '')}
            >
              <option value="">Seleccione...</option>
              {loadingCatedraticos ? (
                <option value="" disabled>
                  Cargando catedráticos...
                </option>
              ) : (
                catedraticos.map((c) => (
                  <option key={c.catedraticoId} value={c.catedraticoId}>
                    {c.nombreCompleto}
                  </option>
                ))
              )}
            </select>
          </label>
          <label>
            <span>Curso</span>
            <select
              value={cursoId === '' ? '' : String(cursoId)}
              onChange={(e) => setCursoId(e.target.value ? Number(e.target.value) : '')}
              disabled={typeof catedraticoId !== 'number'}
            >
              <option value="">Seleccione...</option>
              {cursos.map((c) => (
                <option key={c.cursoId} value={c.cursoId}>
                  {c.nombreCurso} — {c.seminario}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="questions">
          {loadingPreguntas && <div className="muted">Cargando preguntas...</div>}
          {!loadingPreguntas && preguntas.map((q, idx) => (
            <div className="question" key={q.preguntaId}>
              <div className="q-text">{idx + 1}. {q.textoPregunta}</div>
              <Rating value={answers[q.preguntaId] || 0} onChange={(v) => handleChangeAnswer(q.preguntaId, v)} name={q.textoPregunta} />
            </div>
          ))}
        </div>

        <label>
          <span>Comentario (obligatorio)</span>
          <textarea
            value={comentarios}
            onChange={(e) => setComentarios(e.target.value)}
            placeholder="Escribe tu comentario..."
            required
            rows={4}
          />
        </label>

        {error && <div className="alert error">{error}</div>}
        {message && <div className="alert success">{message}</div>}

        <button type="submit" className="btn" disabled={!isValid || submitting}>
          {submitting ? 'Enviando...' : 'Registrar evaluación'}
        </button>
      </form>
    </section>
  )
}
