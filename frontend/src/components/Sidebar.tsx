
import {
    Home, Tag, Users, Boxes, LogOut,
    ShieldCheck, BarChart3, ShoppingBag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SeccionUsuario = "inicio" | "productos";
export type SeccionAdmin =
    | "admin-usuarios"
    | "admin-productos"
    | "admin-estadisticas";

export type Seccion = SeccionUsuario | SeccionAdmin;

interface Item<T> {
    id: T;
    label: string;
    icon: LucideIcon;
}

const itemsUsuario: Item<SeccionUsuario>[] = [
    { id: "inicio", label: "Inicio", icon: Home },
    { id: "productos", label: "Productos", icon: Tag },
];

const itemsAdmin: Item<SeccionAdmin>[] = [
    { id: "admin-usuarios", label: "Usuarios", icon: Users },
    { id: "admin-productos", label: "Gestión productos", icon: Boxes },
    { id: "admin-estadisticas", label: "Estadísticas", icon: BarChart3 },
];

interface SidebarProps {
    activa: Seccion;
    onChange: (s: Seccion) => void;
    onLogout: () => void;
    esAdmin: boolean;
}

function NavButton({
                       label,
                       icon: Icon,
                       activo,
                       onClick,
                   }: {
    label: string;
    icon: LucideIcon;
    activo: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={`
                flex w-full items-center gap-3 rounded-lg
                px-3 py-2.5 text-left text-sm font-medium
                transition-colors
                ${
                activo
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            }
            `}
        >
            <Icon className="h-5 w-5 shrink-0" />
            {label}
        </button>
    );
}

function Sidebar({
                     activa,
                     onChange,
                     onLogout,
                     esAdmin,
                 }: SidebarProps) {
    return (
        <aside className="
            flex h-screen w-64 shrink-0 flex-col
            bg-sidebar p-4 text-sidebar-foreground
            border-r border-sidebar-border
        ">
            {/* Logo */}
            <div className="
                mb-8 flex items-center gap-2 px-2
                text-sidebar-foreground
            ">
                <ShoppingBag className="h-7 w-7 text-sidebar-primary" />

                <span className="text-xl font-bold">
                    Velumi
                </span>
            </div>

            {/* Navegación */}
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">

                {itemsUsuario.map(({ id, label, icon }) => (
                    <NavButton
                        key={id}
                        label={label}
                        icon={icon}
                        activo={activa === id}
                        onClick={() => onChange(id)}
                    />
                ))}

                {/* Administración */}
                {esAdmin && (
                    <>
                        <div className="
                            mb-1 mt-6 flex items-center gap-2
                            border-t border-sidebar-border
                            px-3 pt-4 text-xs font-semibold
                            uppercase tracking-wider
                            text-sidebar-primary
                        ">
                            <ShieldCheck className="h-4 w-4" />
                            Administración
                        </div>

                        {itemsAdmin.map(({ id, label, icon }) => (
                            <NavButton
                                key={id}
                                label={label}
                                icon={icon}
                                activo={activa === id}
                                onClick={() => onChange(id)}
                            />
                        ))}
                    </>
                )}
            </nav>

            {/* Cerrar sesión */}
            <button
                onClick={onLogout}
                className="
                    flex items-center gap-3 rounded-lg
                    px-3 py-2.5 text-sm
                    text-sidebar-foreground
                    transition-colors
                    hover:bg-sidebar-accent
                    hover:text-sidebar-accent-foreground
                "
            >
                <LogOut className="h-5 w-5" />
                Cerrar sesión
            </button>
        </aside>
    );
}

export default Sidebar;
