import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Evaluate from './pages/Evaluate';
import Results from './pages/Results';
export default function App() {
    return (_jsxs("div", { className: "container", children: [_jsxs("header", { className: "header", children: [_jsx(Link, { to: "/", className: "brand", children: "Evaluaci\u00F3n de Catedr\u00E1ticos" }), _jsxs("nav", { className: "nav", children: [_jsx(NavLink, { to: "/", end: true, className: ({ isActive }) => isActive ? 'nav-link active' : 'nav-link', children: "Formulario" }), _jsx(NavLink, { to: "/results", className: ({ isActive }) => isActive ? 'nav-link active' : 'nav-link', children: "Resultados" })] })] }), _jsx("main", { className: "main", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Evaluate, {}) }), _jsx(Route, { path: "/results", element: _jsx(Results, {}) })] }) }), _jsx("footer", { className: "footer", children: _jsx("small", { children: "Proyecto de evaluaci\u00F3n an\u00F3nima \u2022 Demo Frontend" }) })] }));
}
