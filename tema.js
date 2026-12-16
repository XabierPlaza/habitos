/* Se ejecuta en el <head>, antes de pintar: resuelve el tema (automático, claro u oscuro) y el color de la franja de la hora
 * (el iPhone lo fija al abrir). Archivo aparte porque la política de seguridad no admite scripts en línea. */
(function () {
  var p = null;
  try { p = localStorage.getItem("tema"); } catch (e) { /* sin acceso: automático */ }
  var claro = p === "light" || (p !== "dark" && window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.dataset.theme = claro ? "light" : "dark";
  document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.content = claro ? "#f3f5f9" : "#07090e"; });
})();
