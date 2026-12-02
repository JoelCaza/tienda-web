import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APP_URL } from '../config';
import { Perfil, RespuestaLogin } from '../modelos/auth';

@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);

  // Al abrir la app, lee lo que quedó guardado (si no hay nada: null)
  readonly token = signal(localStorage.getItem('token'));
  readonly nombre = signal(localStorage.getItem('nombre'));

  login(email: string, password: string) {
    return this.http.post<RespuestaLogin>(`${APP_URL}/auth/login`, { email, password });
  }

  guardar(respuesta: RespuestaLogin) {
    localStorage.setItem('token', respuesta.token);
    localStorage.setItem('nombre', respuesta.cliente.nombre);
    this.token.set(respuesta.token);
    this.nombre.set(respuesta.cliente.nombre);
  }

  salir() {
    localStorage.removeItem('token');
    localStorage.removeItem('nombre');
    this.token.set(null);
    this.nombre.set(null);
  }

  perfil(){
    return this.http.get<Perfil>(`${APP_URL}/auth/perfil`);
  }
}