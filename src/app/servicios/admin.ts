import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APP_URL } from '../config';
import { Categoria, ProductoNuevo, ProductoApi } from '../modelos/producto';

// Lo que solo usa el panel de administración
@Injectable({ providedIn: 'root' })
export class Admin {
  private http = inject(HttpClient);

  // Ruta libre: llena el <select> de categorías
  categorias() {
    return this.http.get<Categoria[]>(`${APP_URL}/categorias`);
  }

  // Protegida (verificarToken + soloAdmin). El token lo pone el interceptor.
  crearProducto(datos: ProductoNuevo) {
    return this.http.post<ProductoApi>(`${APP_URL}/productos`, datos);
  }
  actualizarProducto(id: number, datos: ProductoNuevo) {
    return this.http.put<ProductoApi>(`${APP_URL}/productos/${id}`, datos);
  }
  desactivarProducto(id: number) {
    return this.http.delete(`${APP_URL}/productos/${id}`);
  }

}