export interface Producto {
    id: number;
    nombre: string;
    stock: number;
    descripcion: string;
    precio: number;
    categoria: string;
}


export interface ProductoApi {
    id: number;
    nombre: string;
    precio: string;        // PostgreSQL manda NUMERIC como texto: "19.99"
    stock: number;
    categoria_id: number;
    categoria: string;     // viene del JOIN con categorias
}