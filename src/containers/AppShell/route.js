// utils/route.js
export const isUrlActive = (to, loc = window.location) => {
  const norm = s => (s || '').replace(/\/+$/, '');

  try {
    const u = new URL(to, loc.origin);

    // если другой origin (домен/порт/протокол) — считаем неактивным
    if (u.origin !== loc.origin) return false;

    const currentPath = norm(loc.pathname);
    const targetPath  = norm(u.pathname);

    return (
      currentPath === targetPath ||
      currentPath.startsWith(`${targetPath}/`)
    );
  } catch (e) {
    // Фоллбэк: тоже парсим через текущий origin, чтобы достать pathname
    const u = new URL(to, window.location.origin);
    const currentPath = norm(window.location.pathname);
    const targetPath  = norm(u.pathname);

    return (
      currentPath === targetPath ||
      currentPath.startsWith(`${targetPath}/`)
    );
  }
};
