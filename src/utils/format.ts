function getDatePart(
  parts: Intl.DateTimeFormatPart[],
  partType: Intl.DateTimeFormatPartTypes,
): string {
  return parts.find((part) => part.type === partType)?.value ?? "";
}

export function formatDate(isoDate: string): string {
  const date = new Date(isoDate);

  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  const parts = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(date);

  const day = getDatePart(parts, "day");
  const month = getDatePart(parts, "month").replace(".", "");
  const year = getDatePart(parts, "year");
  const hours = getDatePart(parts, "hour");
  const minutes = getDatePart(parts, "minute");

  return `${day} ${month} ${year}, ${hours}:${minutes}`;
}

export function formatDuration(durationSeconds?: number): string {
  if (durationSeconds === undefined || durationSeconds === null) {
    return "—";
  }

  const totalMinutes = Math.floor(durationSeconds / 60);
  const remainingSeconds = Math.floor(durationSeconds % 60);

  return `${String(totalMinutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}
