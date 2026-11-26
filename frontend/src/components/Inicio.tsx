
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Producto } from "../types/Producto";

const API_URL = "http://localhost:8080";

const formatoPrecio = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
});

interface InicioProps {
    productos: Producto[];
    onVerColeccion: () => void;
}

function Inicio({ productos, onVerColeccion }: InicioProps) {
    const [indice, setIndice] = useState(0);
    const [imagenError, setImagenError] = useState(false);

    const destacados = productos.slice(0, 6);
    const actual = destacados[indice];

    function cambiar(delta: number) {
        if (destacados.length === 0) return;
        setImagenError(false);
        setIndice((i) => (i + delta + destacados.length) % destacados.length);
    }

    return (
        <section className="relative flex min-h-[620px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#F3F0FF] to-[#E5DEFF] p-10 md:p-14">

            {/* Texto */}
            <div className="relative z-10 flex max-w-xl flex-col justify-center">
                <h1 className="text-4xl font-semibold leading-tight text-[#0C3558] md:text-6xl">
                    Estilo y tecnología para tu día a día
                </h1>

                <p className="mt-6 text-lg text-[#164E70]">
                    Productos seleccionados con un diseño minimalista y atemporal.
                </p>

                <button
                    onClick={onVerColeccion}
                    className="mt-8 w-fit rounded-xl border border-white/70 bg-white/50 px-6 py-3 text-sm font-semibold text-[#0C3558] backdrop-blur-md transition hover:bg-white/80"
                >
                    Ver la colección
                </button>
            </div>

            {/* Producto destacado */}
            {actual && (
                <div className="absolute inset-y-0 right-0 flex w-1/2 items-center justify-center">
                    {imagenError ? (
                        <p className="text-[#164E70]/60">Imagen no disponible</p>
                    ) : (
                        <img
                            key={actual.id}
                            src={`${API_URL}/api/productos/${actual.id}/imagen`}
                            alt={actual.nombre}
                            onError={() => setImagenError(true)}
                            className="max-h-[75%] max-w-[80%] object-contain drop-shadow-2xl"
                        />
                    )}

                    <div className="absolute bottom-10 left-6 rounded-2xl border border-white/70 bg-white/50 px-4 py-3 backdrop-blur-md">
                        <p className="text-sm font-semibold text-[#0C3558]">
                            {actual.nombre}
                        </p>
                        <p className="text-sm text-[#164E70]">
                            {formatoPrecio.format(actual.precio)}
                        </p>
                    </div>
                </div>
            )}

            {/* Flechas */}
            {destacados.length > 1 && (
                <div className="absolute bottom-10 right-10 z-10 flex gap-4">
                    <button
                        onClick={() => cambiar(-1)}
                        aria-label="Anterior"
                        className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/70 bg-white/50 text-[#0C3558] backdrop-blur-md transition hover:bg-white/80"
                    >
                        <ArrowLeft className="h-6 w-6" />
                    </button>

                    <button
                        onClick={() => cambiar(1)}
                        aria-label="Siguiente"
                        className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/70 bg-white/50 text-[#0C3558] backdrop-blur-md transition hover:bg-white/80"
                    >
                        <ArrowRight className="h-6 w-6" />
                    </button>
                </div>
            )}
        </section>
    );
}

export default Inicio;
