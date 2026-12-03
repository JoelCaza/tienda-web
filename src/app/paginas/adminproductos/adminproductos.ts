import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { Admin } from '../../servicios/admin';
import { Tienda } from '../../servicios/tienda';
import { Categoria } from '../../modelos/producto';

@Component({
  imports: [FormsModule],
  selector: 'app-adminproductos',
  styleUrl: './adminproductos.css',
  templateUrl: './adminproductos.html',
})
export class AdminProductos {
  private admin = inject(Admin);
  protected tienda = inject(Tienda);

  // Lo que escribe el admin (ngModel, igual que el login)
  nombre = '';
  precio: number | null = null;
  stock: number | null = null;
  categoriaId: number | null = null;

  readonly categorias = signal<Categoria[]>([]);
  readonly guardando = signal(false);
  readonly exito = signal('');
  readonly error = signal('');

  constructor() {
    this.admin.categorias().subscribe({
      next: lista => this.categorias.set(lista),
      error: () => this.error.set('No se pudieron cargar las categorías'),
    });
  }

  guardar(form: NgForm) {
    this.exito.set('');
    this.error.set('');
    this.guardando.set(true);

    this.admin.crearProducto({
      nombre: this.nombre.trim(),
      precio: Number(this.precio),
      stock: Number(this.stock),
      categoria_id: Number(this.categoriaId),
    }).subscribe({
      next: nuevo => {                                // 201: se creó
        this.exito.set(`Se creó "${nuevo.nombre}" con id ${nuevo.id}`);
        form.resetForm();                              // limpia el formulario
        this.tienda.cargarProductos();                 // el catálogo lo muestra
        this.guardando.set(false);
      },
      error: (e: HttpErrorResponse) => {              // 400, 403, 401...
        this.error.set(e.error?.error ?? 'No hay conexión con la API');
        this.guardando.set(false);
      },
    });
  }
}