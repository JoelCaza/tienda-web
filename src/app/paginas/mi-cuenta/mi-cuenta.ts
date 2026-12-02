import { Component,inject,signal } from '@angular/core';
import { Auth } from '../../servicios/auth';
import { Perfil } from '../../modelos/auth';
import { HttpErrorResponse } from '@angular/common/http';
@Component({
  imports: [],
  selector: 'app-mi-cuenta',
  styleUrl: './mi-cuenta.css',
  templateUrl: './mi-cuenta.html',
})
export class MiCuenta {

  private auth = inject(Auth);
  readonly perfil = signal<Perfil | null>(null);
  readonly error = signal('');


  constructor() {
    this.auth.perfil().subscribe({
      next: datos => this.perfil.set(datos),
      error: (e: HttpErrorResponse) =>
        this.error.set(e.error?.error ?? 'No hay conexión con la API'),
    });
}
}
