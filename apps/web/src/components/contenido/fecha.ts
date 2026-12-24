/** «24 de diciembre de 2026» a partir de «2026-12-24», sin que la zona horaria corra el día. */
export function fechaLarga(iso: string): string {
  return new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
