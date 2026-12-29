// Lo que queda guardado en el aparato. Todo con «viaje.» adelante: los otros juegos viven en la misma dirección y no se tienen que mezclar.
export const leer = (k, x) => { try { return JSON.parse(localStorage.getItem(`viaje.${k}`)) ?? x; } catch { return x; } };
export const guardar = (k, v) => { try { localStorage.setItem(`viaje.${k}`, JSON.stringify(v)); } catch { /* modo privado */ } };
