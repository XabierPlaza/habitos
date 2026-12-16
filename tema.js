/* Se ejecuta en el <head>, antes de pintar: resuelve el tema (papel o pizarra, automático por defecto), el estilo del dibujo
 * (lápiz o color) y el color de la franja de la hora (el iPhone lo fija al abrir). Archivo aparte: la política de seguridad
 * no admite scripts en línea. */
(function () {
  var p = null, e = null;
  try { p = localStorage.getItem("tema"); e = localStorage.getItem("estilo"); } catch (x) { /* sin acceso: valores por defecto */ }
  var oscuro = p === "dark" || (p !== "light" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = oscuro ? "dark" : "light";
  document.documentElement.dataset.estilo = e === "color" ? "color" : "lapiz";
  document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.content = oscuro ? "#17191b" : "#fbfaf5"; });
})();
