/*
  CONFIGURACIÓN DEL RECORRIDO COMPARTIDO

  No hay panel de administración ni base de datos.
  El recorrido cambia automáticamente según estas fechas.

  Escribe cada fecha en formato:
  "2026-12-10T09:00:00-06:00"

  La zona -06:00 corresponde al horario del centro de México.
  Si una fecha queda vacía, esa etapa todavía no se activa.
*/

window.CORREO_CONFIG = {
  etapas: [
    {
      titulo: "Carta recibida",
      descripcion: "El correo mágico ha recibido esta carta. Su viaje está por comenzar.",
      icono: "✉",
      fecha: "" // Ejemplo: "2026-12-08T09:00:00-06:00"
    },
    {
      titulo: "Carta leída",
      descripcion: "La carta llegó a las manos indicadas. Cada palabra ha sido recibida con mucho cariño.",
      icono: "♡",
      fecha: "" // Ejemplo: "2026-12-10T10:00:00-06:00"
    },
    {
      titulo: "En camino",
      descripcion: "¡La aventura continúa! La carta ya está recorriendo su camino hacia su destino.",
      icono: "✧",
      fecha: "" // Ejemplo: "2026-12-15T12:00:00-06:00"
    },
    {
      titulo: "Entregada",
      descripcion: "¡La misión está completa! La carta ha llegado a su destino. Que su mensaje acompañe esta Navidad.",
      icono: "★",
      fecha: "" // Ejemplo: "2026-12-20T18:00:00-06:00"
    }
  ]
};
