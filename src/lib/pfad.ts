/** Interner Link, der auch unter einem Unterordner (base) funktioniert. */
export const pfad = (ziel = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + ziel;
