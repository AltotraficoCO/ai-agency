/**
 * Pantallas donde la portada va en versión ligera: teléfonos y tabletas.
 * La misma consulta está en landing.css; si cambia una, cambia la otra.
 */
export const CONSULTA_LIGERA = "(max-width: 959px), (pointer: coarse)";

export const esLigero = () => window.matchMedia(CONSULTA_LIGERA).matches;
