// Lo que responde POST /auth/login cuando el correo y la clave son correctos
export interface RespuestaLogin {
  token: string;
  cliente: { id: number; nombre: string; rol: string };
}