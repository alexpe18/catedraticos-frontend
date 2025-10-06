import { jsx as _jsx } from "react/jsx-runtime";
import { useMemo } from 'react';
export default function Rating({ value, onChange, name }) {
    const stars = useMemo(() => [1, 2, 3, 4, 5], []);
    return (_jsx("div", { className: "rating", role: "radiogroup", "aria-label": name || 'Puntuación', children: stars.map((n) => (_jsx("button", { type: "button", className: n <= value ? 'star active' : 'star', onClick: () => onChange(n), role: "radio", "aria-checked": n === value, "aria-label": `${n} estrella${n > 1 ? 's' : ''}`, children: n <= value ? '★' : '☆' }, n))) }));
}
