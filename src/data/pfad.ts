/** Interner Link, der mit und ohne Unterordner (github.io/<repo>/) funktioniert. */
export const pfad = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p}`;
