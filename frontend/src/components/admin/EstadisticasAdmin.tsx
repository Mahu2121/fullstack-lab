import { useEffect, useState } from "react";
import { getUsuarios } from "../../services/UsuarioService";
import { getProductos } from "../../services/ProductService";
import { getVisitas } from "../../services/VisitaService";
import { Tarjeta } from "./UsuariosAdmin";
import type {Visita} from "../../types/Visita.ts";

function EstadisticasAdmin() {
    const [datos, setDatos] = useState({ usuarios: 0, productos: 0, categorias: 0 });
    const [visitas, setVisitas] = useState<Visita[]>([]);

    useEffect(() => {
        Promise.all([getUsuarios(), getProductos(), getVisitas()])
            .then(([u, p, v]) => {
                setDatos({
                    usuarios: u.length,
                    productos: p.length,
                    categorias: new Set(p.map((x) => x.categoria)).size,
                });
                setVisitas(v);
            })
            .catch(console.error);
    }, []);

    // Visitas agrupadas por país
    const porPais = Object.entries(
        visitas.reduce<Record<string, number>>((acc, v) => {
            acc[v.pais] = (acc[v.pais] || 0) + 1;
            return acc;
        }, {})
    ).sort((a, b) => b[1] - a[1]);

    return (
        <>
            <h1 className="text-3xl font-bold">Estadísticas</h1>
            <p className="mb-6 text-slate-500">Resumen general de la plataforma.</p>

            <div className="grid gap-4 sm:grid-cols-4">
                <Tarjeta titulo="Usuarios registrados" valor={datos.usuarios} />
                <Tarjeta titulo="Productos" valor={datos.productos} />
                <Tarjeta titulo="Categorías" valor={datos.categorias} />
                <Tarjeta titulo="Visitas" valor={visitas.length} />
            </div>

            <h2 className="mt-8 mb-3 text-xl font-bold">Visitas por país</h2>
            <ul className="mb-8 space-y-1">
                {porPais.map(([pais, total]) => (
                    <li key={pais}>{pais}: <strong>{total}</strong></li>
                ))}
            </ul>

            <h2 className="mb-3 text-xl font-bold">Últimas visitas</h2>
            <table className="w-full text-left text-sm">
                <thead>
                <tr className="border-b">
                    <th className="p-2">IP</th>
                    <th className="p-2">País</th>
                    <th className="p-2">Fecha</th>
                </tr>
                </thead>
                <tbody>
                {visitas.slice(-20).reverse().map((v) => (
                    <tr key={v.id} className="border-b">
                        <td className="p-2">{v.ip}</td>
                        <td className="p-2">{v.pais}</td>
                        <td className="p-2">{new Date(v.fecha).toLocaleString()}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </>
    );
}

export default EstadisticasAdmin;