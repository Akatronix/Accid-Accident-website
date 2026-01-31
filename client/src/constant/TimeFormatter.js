export const formatAccidentTime = (isoString) => {
  if (!isoString) return "N/A";

  const date = new Date(isoString);

  // Check if date is valid
  if (isNaN(date.getTime())) return "Invalid Date";

  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium", // Jan 31, 2026
    timeStyle: "short", // 10:08 AM
    hour12: true,
  }).format(date);
};
