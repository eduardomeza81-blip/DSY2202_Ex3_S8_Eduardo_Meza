import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { LoginComponent } from './pages/login/login';
import { RegistroComponent } from './pages/registro/registro';
import { RecuperarComponent } from './pages/recuperar/recuperar';
import { PerfilComponent } from './pages/perfil/perfil';
import { CatalogoComponent } from './pages/catalogo/catalogo';
import { ProductoDetalleComponent } from './pages/producto-detalle/producto-detalle';
import { CarritoComponent } from './pages/carrito/carrito';
import { AdminInventarioComponent } from './pages/admin-inventario/admin-inventario';
import { AdminOrdenesComponent } from './pages/admin-ordenes/admin-ordenes';
import { AdminJuegosComponent } from './pages/admin-juegos/admin-juegos';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'recuperar', component: RecuperarComponent },
  { path: 'perfil', component: PerfilComponent },
  { path: '', redirectTo: 'catalogo', pathMatch: 'full' },
  { path: 'catalogo', component: CatalogoComponent },
  { path: 'producto/:id', component: ProductoDetalleComponent },
  { path: 'carrito', component: CarritoComponent },
  { path: 'admin/inventario', component: AdminInventarioComponent },
  { path: 'admin/ordenes', component: AdminOrdenesComponent },
  { path: 'admin-juegos', component: AdminJuegosComponent },
  { path: '**', redirectTo: '' }
];
