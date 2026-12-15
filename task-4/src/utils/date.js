export function toJalali(isoDate) {
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}
