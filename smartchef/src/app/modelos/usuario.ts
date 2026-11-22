// Los tres papeles que tendrá la API: cada uno puede hacer cosas distintas
export type Rol = 'USUARIO' | 'CHEF' | 'ADMIN';

export interface Usuario {
  nombre: string;
  correo: string;
  rol: Rol;
}
