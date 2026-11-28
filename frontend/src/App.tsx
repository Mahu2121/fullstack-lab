import {useEffect, useMemo, useState} from "react";
import {getProductos} from "./services/ProductService";
import {isLoggedIn, logout, esAdmin} from "./services/AuthService";
import type {Producto} from "./types/Producto";
import Login from "./components/Login";
import ProductCard from "./components/ProductCard";
import Sidebar from "./components/Sidebar";
import Inicio from "./components/Inicio";
import type {Seccion, SeccionAdmin} from "./components/Sidebar";
import Topbar from "./components/Topbar";
import AdminPanel from "./components/admin/AdminPanel";
import { registrarVisita } from "./services/VisitaService";
import {BlurFade} from "./components/ui/blur-fade.tsx";

const esSeccionAdmin = (s: Seccion): s is SeccionAdmin => s.startsWith("admin-");

function App() {
    const [logged, setLogged] = useState(isLoggedIn());
    const [productos, setProductos] = useState<Producto[]>([]);
    const [seccion, setSeccion] = useState<Seccion>("inicio");
    const [busqueda, setBusqueda] = useState("");
    const [categoria, setCategoria] = useState("Todos");

    // Se recalcula cada vez que cambia el estado de sesión
    const admin = useMemo(() => esAdmin(), [logged]);

    // Un no-admin nunca puede ver una sección de administración
    const seccionActual: Seccion =
        esSeccionAdmin(seccion) && !admin ? "inicio" : seccion;

    const categorias = ["Todos", ...new Set(productos.map((p) => p.categoria))];

    const filtrados = productos.filter((p) => {
        const coincideNombre = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
        const coincideCategoria = categoria === "Todos" || p.categoria === categoria;
        return coincideNombre && coincideCategoria;
    });

    useEffect(() => {
        if (!logged) return;
        getProductos()
            .then((datos) => setProductos(datos.filter((p) => p.activo)))
            .catch(console.error);
    }, [logged]);

    useEffect(() => {
        registrarVisita().catch(console.error);
    }, []);

    function handleLogout() {
        logout();
        setProductos([]);
        setSeccion("inicio"); // evita que el siguiente usuario herede la sección admin
        setLogged(false);
    }

    if (!logged) {
        return <Login onLogin={() => setLogged(true)}/>;
    }

    return (
        <div className="flex h-screen bg-slate-50">
            <Sidebar
                activa={seccionActual}
                onChange={setSeccion}
                onLogout={handleLogout}
                esAdmin={admin}
            />

            <div className="flex flex-1 flex-col overflow-hidden">
                <main className="flex-1 overflow-y-auto p-6">
                    {esSeccionAdmin(seccionActual) ? (
                        <AdminPanel seccion={seccionActual}/>
                    ) : seccionActual === "inicio" ? (
                        <Inicio
                            productos={productos}
                            onVerColeccion={() => setSeccion("productos")}
                        />
                    ) : seccionActual === "productos" ? (
                        <>
                            <Topbar busqueda={busqueda} onBusqueda={setBusqueda}/>
                            <h1 className="text-3xl font-bold">Productos</h1>
                            <p className="mb-6 text-slate-500">
                                Descubre nuestros productos y encuentra lo que necesitas.
                            </p>

                            <div className="mb-6 flex flex-wrap gap-2">
                                {categorias.map((c) => (
                                    <button
                                        key={c}
                                        onClick={() => setCategoria(c)}
                                        className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                                            categoria === c
                                                ? "bg-slate-900 text-white"
                                                : "bg-white text-slate-600 hover:bg-slate-100"
                                        }`}
                                    >
                                        {c}
                                    </button>
                                ))}
                            </div>

                            {filtrados.length === 0 ? (
                                <p className="text-slate-500">No hay productos.</p>
                            ) : (
                                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                                    {filtrados.map((p, i) => (
                                        <BlurFade key={p.id} delay={0.1 + i * 0.05}>
                                            <ProductCard producto={p}/>
                                        </BlurFade>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <h1 className="text-3xl font-bold capitalize">{seccionActual}</h1>
                    )}
                </main>
            </div>
        </div>
    );
}

export default App;