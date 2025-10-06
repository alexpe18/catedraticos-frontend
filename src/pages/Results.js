import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { getEstadisticas } from '../api';
export default function Results() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        let mounted = true;
        setLoading(true);
        getEstadisticas()
            .then((d) => {
            if (mounted) {
                setData(d);
                setError(null);
            }
        })
            .catch((err) => {
            if (mounted)
                setError(err?.message || 'Error al cargar resultados');
        })
            .finally(() => mounted && setLoading(false));
        return () => {
            mounted = false;
        };
    }, []);
    return (_jsxs("section", { children: [_jsx("h1", { children: "Resultados" }), _jsx("p", { className: "muted", children: "Informaci\u00F3n agregada desde un \u00FAnico endpoint." }), loading && _jsx("div", { className: "card", children: "Cargando..." }), error && _jsx("div", { className: "alert error", children: error }), data && (_jsxs("div", { className: "card", children: [_jsxs("div", { className: "overall", children: [_jsx("div", { className: "overall-title", children: "Calificaci\u00F3n General promedio del Seminario" }), _jsx("div", { className: "overall-score", children: Number(data.calificacion_general_seminario || 0).toFixed(2) })] }), Array.isArray(data.promedios_por_seminario) && data.promedios_por_seminario.length > 0 && (_jsxs(_Fragment, { children: [_jsx("h3", { children: "Promedios por Seminario" }), _jsxs("div", { className: "table", children: [_jsxs("div", { className: "table-head", children: [_jsx("div", { children: "Seminario" }), _jsx("div", { style: { textAlign: 'right' }, children: "Promedio" })] }), _jsx("div", { className: "table-body", children: data.promedios_por_seminario.map((s, i) => (_jsxs("div", { className: "table-row", children: [_jsx("div", { children: s.seminario }), _jsx("div", { style: { textAlign: 'right' }, children: Number(s.promedio_general || 0).toFixed(2) })] }, s.seminario + i))) })] })] })), Array.isArray(data.catedraticos) && data.catedraticos.length > 0 && (_jsxs(_Fragment, { children: [_jsx("h3", { children: "Por Catedr\u00E1tico" }), _jsxs("div", { className: "table", children: [_jsxs("div", { className: "table-head", children: [_jsx("div", { children: "Nombre del catedr\u00E1tico" }), _jsx("div", { children: "Respuestas" }), _jsx("div", { children: "Promedio" })] }), _jsx("div", { className: "table-body", children: data.catedraticos.map((p, i) => {
                                            // Tolerante a distintos nombres de propiedades
                                            const name = p.nombre_catedratico || p.nombreCompleto || p.nombre || p.catedratico || `Catedrático ${i + 1}`;
                                            const responses = p.cantidad_respuestas ?? p.cantidadRespuestas ?? p.respuestas ?? p.total_respuestas ?? 0;
                                            const avg = p.calificacion_promedio_catedratico ?? p.promedio ?? p.promedio_calificacion ?? p.promedio_general ?? p.average ?? 0;
                                            return (_jsxs("div", { className: "table-row", children: [_jsx("div", { children: name }), _jsx("div", { children: responses }), _jsx("div", { children: Number(avg || 0).toFixed(2) })] }, (p.catedraticoId ?? name) + '_' + i));
                                        }) })] })] }))] }))] }));
}
