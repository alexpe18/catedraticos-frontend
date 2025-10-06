import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import Rating from '../components/Rating';
import { getCatedraticosConCursos, getPreguntas, submitEvaluation, } from '../api';
export default function Evaluate() {
    const [catedraticos, setCatedraticos] = useState([]);
    const [cursos, setCursos] = useState([]);
    const [preguntas, setPreguntas] = useState([]);
    const [catedraticoId, setCatedraticoId] = useState('');
    const [cursoId, setCursoId] = useState('');
    const [answers, setAnswers] = useState({});
    const [comentarios, setComentarios] = useState('');
    const [loadingCatedraticos, setLoadingCatedraticos] = useState(true);
    const [loadingPreguntas, setLoadingPreguntas] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);
    // Load catedraticos (with cursos) and preguntas on mount
    useEffect(() => {
        let mounted = true;
        setLoadingCatedraticos(true);
        getCatedraticosConCursos()
            .then((data) => {
            if (!mounted)
                return;
            setCatedraticos(data);
        })
            .catch((e) => setError(e?.message || 'Error al cargar catedráticos'))
            .finally(() => setLoadingCatedraticos(false));
        setLoadingPreguntas(true);
        getPreguntas()
            .then((qs) => {
            if (!mounted)
                return;
            setPreguntas(qs);
            // Init answers map to 0 for each pregunta
            const init = {};
            qs.forEach((q) => (init[q.preguntaId] = 0));
            setAnswers(init);
        })
            .catch((e) => setError(e?.message || 'Error al cargar preguntas'))
            .finally(() => setLoadingPreguntas(false));
        return () => {
            mounted = false;
        };
    }, []);
    // Update cursos when catedratico changes (from cached list)
    useEffect(() => {
        if (typeof catedraticoId !== 'number') {
            setCursos([]);
            setCursoId('');
            return;
        }
        const cat = catedraticos.find((c) => c.catedraticoId === catedraticoId);
        setCursos(cat?.cursos || []);
        setCursoId('');
    }, [catedraticoId]);
    const totalPreguntas = preguntas.length;
    const allAnswered = useMemo(() => totalPreguntas > 0 && preguntas.every((p) => (answers[p.preguntaId] ?? 0) >= 1), [preguntas, answers, totalPreguntas]);
    const isValid = typeof catedraticoId === 'number' &&
        typeof cursoId === 'number' &&
        comentarios.trim().length >= 10 &&
        allAnswered;
    const handleChangeAnswer = (preguntaId, value) => {
        setAnswers((prev) => ({ ...prev, [preguntaId]: value }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        setError(null);
        if (!isValid) {
            setError('Por favor completa catedrático, curso, comentario y todas las calificaciones (1-5).');
            return;
        }
        try {
            setSubmitting(true);
            const payload = {
                cursoId: cursoId,
                comentarios: comentarios.trim(),
                respuestas: preguntas.map((p) => answers[p.preguntaId]),
            };
            await submitEvaluation(payload);
            setMessage('¡Evaluación registrada! ¡Gracias por tu aporte!');
            // Reset form
            setCatedraticoId('');
            setCursoId('');
            setCursos([]);
            const reset = {};
            preguntas.forEach((p) => (reset[p.preguntaId] = 0));
            setAnswers(reset);
            setComentarios('');
        }
        catch (err) {
            setError(err?.message || 'Error al enviar la evaluación');
        }
        finally {
            setSubmitting(false);
        }
    };
    return (_jsxs("section", { children: [_jsx("h1", { children: "Formulario de Respuesta" }), _jsx("p", { className: "muted", children: "Todas las respuestas son an\u00F3nimas. El comentario es obligatorio." }), _jsxs("form", { className: "card", onSubmit: handleSubmit, children: [_jsxs("div", { className: "grid", children: [_jsxs("label", { children: [_jsx("span", { children: "Catedr\u00E1tico" }), _jsxs("select", { value: catedraticoId === '' ? '' : String(catedraticoId), onChange: (e) => setCatedraticoId(e.target.value ? Number(e.target.value) : ''), children: [_jsx("option", { value: "", children: "Seleccione..." }), loadingCatedraticos ? (_jsx("option", { value: "", disabled: true, children: "Cargando catedr\u00E1ticos..." })) : (catedraticos.map((c) => (_jsx("option", { value: c.catedraticoId, children: c.nombreCompleto }, c.catedraticoId))))] })] }), _jsxs("label", { children: [_jsx("span", { children: "Curso" }), _jsxs("select", { value: cursoId === '' ? '' : String(cursoId), onChange: (e) => setCursoId(e.target.value ? Number(e.target.value) : ''), disabled: typeof catedraticoId !== 'number', children: [_jsx("option", { value: "", children: "Seleccione..." }), cursos.map((c) => (_jsxs("option", { value: c.cursoId, children: [c.nombreCurso, " \u2014 ", c.seminario] }, c.cursoId)))] })] })] }), _jsxs("div", { className: "questions", children: [loadingPreguntas && _jsx("div", { className: "muted", children: "Cargando preguntas..." }), !loadingPreguntas && preguntas.map((q, idx) => (_jsxs("div", { className: "question", children: [_jsxs("div", { className: "q-text", children: [idx + 1, ". ", q.textoPregunta] }), _jsx(Rating, { value: answers[q.preguntaId] || 0, onChange: (v) => handleChangeAnswer(q.preguntaId, v), name: q.textoPregunta })] }, q.preguntaId)))] }), _jsxs("label", { children: [_jsx("span", { children: "Comentario (obligatorio)" }), _jsx("textarea", { value: comentarios, onChange: (e) => setComentarios(e.target.value), placeholder: "Escribe tu comentario...", required: true, rows: 4 })] }), error && _jsx("div", { className: "alert error", children: error }), message && _jsx("div", { className: "alert success", children: message }), _jsx("button", { type: "submit", className: "btn", disabled: !isValid || submitting, children: submitting ? 'Enviando...' : 'Registrar evaluación' })] })] }));
}
