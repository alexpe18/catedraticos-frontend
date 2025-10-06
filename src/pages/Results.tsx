import { useEffect, useState } from 'react'
import { getEstadisticas, Estadisticas } from '../api'

export default function Results() {
  const [data, setData] = useState<Estadisticas | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getEstadisticas()
      .then((d) => {
        if (mounted) {
          setData(d)
          setError(null)
        }
      })
      .catch((err: any) => {
        if (mounted) setError(err?.message || 'Error al cargar resultados')
      })
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [])

  return (
    <section>
      <h1>Resultados</h1>
      <p className="muted">Información agregada desde un único endpoint.</p>

      {loading && <div className="card">Cargando...</div>}
      {error && <div className="alert error">{error}</div>}

      {data && (
        <div className="card">
          <div className="overall">
            <div className="overall-title">Calificación General promedio del Seminario</div>
            <div className="overall-score">{Number(data.calificacion_general_seminario || 0).toFixed(2)}</div>
          </div>

          {Array.isArray(data.promedios_por_seminario) && data.promedios_por_seminario.length > 0 && (
            <>
              <h3>Promedios por Seminario</h3>
              <div className="table">
                <div className="table-head">
                  <div>Seminario</div>
                  <div style={{textAlign:'right'}}>Promedio</div>
                </div>
                <div className="table-body">
                  {data.promedios_por_seminario.map((s, i) => (
                    <div className="table-row" key={s.seminario + i}>
                      <div>{s.seminario}</div>
                      <div style={{textAlign:'right'}}>{Number(s.promedio_general || 0).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {Array.isArray(data.catedraticos) && data.catedraticos.length > 0 && (
            <>
              <h3>Por Catedrático</h3>
              <div className="table">
                <div className="table-head">
                  <div>Nombre del catedrático</div>
                  <div>Respuestas</div>
                  <div>Promedio</div>
                </div>
                <div className="table-body">
                  {data.catedraticos.map((p: any, i: number) => {
                    // Tolerante a distintos nombres de propiedades
                    const name = p.nombre_catedratico || p.nombreCompleto || p.nombre || p.catedratico || `Catedrático ${i + 1}`
                    const responses = p.cantidad_respuestas ?? p.cantidadRespuestas ?? p.respuestas ?? p.total_respuestas ?? 0
                    const avg = p.calificacion_promedio_catedratico ?? p.promedio ?? p.promedio_calificacion ?? p.promedio_general ?? p.average ?? 0
                    return (
                      <div className="table-row" key={(p.catedraticoId ?? name) + '_' + i}>
                        <div>{name}</div>
                        <div>{responses}</div>
                        <div>{Number(avg || 0).toFixed(2)}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  )
}
