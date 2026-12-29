// Los personajes que se pueden elegir. El id es también su color en todos lados (luces, letra, marcador, récords).
// Acá no va el nombre de nadie: los nombres viajan cifrados con las canciones (juego/nombres.js). «nombre» es el que se ve sin la clave.
// mechones: le cae pelo por delante de los hombros, así que mueve los brazos un poco más abiertos (muneco.js). invitado: va aparte en el selector.
export const SKINS = [
  { id: 'menta', color: '#7df0c0', nombre: 'Menta', mechones: true },
  { id: 'coral', color: '#ff7565', nombre: 'Coral' },
  { id: 'turquesa', color: '#38cfe0', nombre: 'Turquesa', mechones: true },
  { id: 'plata', color: '#cfd6e6', nombre: 'Plata', mechones: true },
  { id: 'celeste', color: '#58a9ff', nombre: 'Celeste', mechones: true },
  { id: 'azul', color: '#868bff', nombre: 'Azul', mechones: true },
  { id: 'violeta', color: '#d2a4ff', nombre: 'Violeta' },
  { id: 'dorado', color: '#ffc94f', nombre: 'Dorado', mechones: true },
  { id: 'limon', color: '#fff766', nombre: 'Limón', mechones: true },
  { id: 'rosa', color: '#ff86b8', nombre: 'Rosa', mechones: true },
  { id: 'fucsia', color: '#f25fe0', nombre: 'Fucsia', mechones: true },
  { id: 'naranja', color: '#ff9a3d', nombre: 'Naranja', invitado: true },
  { id: 'lima', color: '#b8ea3c', nombre: 'Lima', invitado: true },
  { id: 'verde', color: '#58cf52', nombre: 'Verde', invitado: true },
  { id: 'canela', color: '#c99168', nombre: 'Canela', invitado: true },
];
export const MAXIMO = 4;                          // cuántas personas juegan a la vez, como mucho
export const TODAS = 'todas';                     // cuando cantan o bailan todas juntas
export const COLOR_TODAS = '#fff1d0';
export const skin = (id) => SKINS.find((s) => s.id === id) ?? SKINS[0];
export const colorDe = (id) => (id === TODAS ? COLOR_TODAS : skin(id).color);
/** comun/glb/skins/<id>.glb (el muñeco) y <id>.webp (el retrato para los menús, 320x320 con fondo transparente). */
export const archivoDe = (id, ext) => new URL(`./glb/skins/${id}.${ext}`, import.meta.url).href;
