import { API_BASE_URL } from './config';
async function http(path, init) {
    const base = API_BASE_URL.replace(/\/$/, '');
    const res = await fetch(`${base}${path}`, {
        headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
        ...init,
    });
    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status}: ${text || res.statusText}`);
    }
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
        return (await res.json());
    }
    // @ts-expect-error allow void for no-content endpoints
    return undefined;
}
export async function getCatedraticosConCursos() {
    const r = await http('/api/evaluaciones/catedraticos');
    return r.data;
}
export async function getPreguntas() {
    const r = await http('/api/evaluaciones/preguntas');
    return r.data;
}
export async function submitEvaluation(payload) {
    await http('/api/evaluaciones', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}
export async function getEstadisticas() {
    const r = await http('/api/evaluaciones/estadisticas');
    return r.data;
}
