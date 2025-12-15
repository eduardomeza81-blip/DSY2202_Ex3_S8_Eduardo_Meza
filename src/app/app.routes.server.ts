import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // ✅ Estas dos NO prerender (porque llaman /data/juego.json)
  { path: 'catalogo', renderMode: RenderMode.Client },
  { path: 'admin-juegos', renderMode: RenderMode.Client },

  // ✅ También la ruta con parámetro
  { path: 'producto/:id', renderMode: RenderMode.Client },

  // (opcional) el resto puedes dejarlas como Prerender o también Client
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'login', renderMode: RenderMode.Prerender },
  { path: 'registro', renderMode: RenderMode.Prerender },
  { path: 'recuperar', renderMode: RenderMode.Prerender },
  { path: 'perfil', renderMode: RenderMode.Prerender },
  { path: 'carrito', renderMode: RenderMode.Prerender },
  { path: 'admin/inventario', renderMode: RenderMode.Prerender },
  { path: 'admin/ordenes', renderMode: RenderMode.Prerender },

  { path: '**', renderMode: RenderMode.Client },
];
