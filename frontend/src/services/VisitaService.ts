import { getToken } from "./AuthService";
import type { Visita } from "../types/Visita";
const API_URL = `${import.meta.env.VITE_API_URL}/api/visitas`;


function authHeaders(): HeadersInit {
    const token = getToken();
    return {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
    };
}

// Público: lo llama cualquier visitante, no lleva token
export async function registrarVisita(): Promise<void> {
    // Solo una vez por sesión
    if (sessionStorage.getItem("visitaRegistrada")) return;

    const res = await fetch("https://ipwho.is/");
    const geo = await res.json();
    if (!geo.success) return;

    const post = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            ip: geo.ip,
            pais: geo.country,
            codigoPais: geo.country_code,
        }),
    });
    if (post.ok) sessionStorage.setItem("visitaRegistrada", "1");
}

// Privado: solo admin, lleva token
export async function getVisitas(): Promise<Visita[]> {
    const res = await fetch(API_URL, { headers: authHeaders() });
    if (!res.ok) throw new Error("Error al obtener visitas");
    return res.json();
}