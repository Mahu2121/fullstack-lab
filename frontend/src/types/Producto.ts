export interface Producto {
    id: number;
    nombre: string;
    precio: number;
    categoria: string;
    imagenUrl: string;
    descripcion?:string;
    activo: boolean;
}