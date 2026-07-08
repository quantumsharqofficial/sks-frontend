export const formatDateReverse = (dateString) => {
  if (!dateString) return "";
  const [year, month, day] = dateString.split("-");
  return `${day}-${month}-${year}`;
};

export const formatDateDDMMYYYY = (dateString) => {
  if (!dateString) return "";

  // handle ISO like "2025-10-28T00:00:00.000Z" or "2025-10-28"
  const isoMatch = dateString.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const [, year, month, day] = isoMatch;
    return `${day}-${month}-${year}`;
  }

  // try Date parsing (covers other formats)
  const d = new Date(dateString);
  if (!isNaN(d)) {
    const day = String(d.getUTCDate()).padStart(2, "0");
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const year = d.getUTCFullYear();
    return `${day}-${month}-${year}`;
  }

  // fallback for strings like "28-10-2025" or other numeric separators
  const parts = dateString.split(/[^0-9]+/).filter(Boolean);
  if (parts.length >= 3) {
    // if starts with year (YYYY-MM-DD)
    if (parts[0].length === 4)
      return `${parts[2].padStart(2, "0")}-${parts[1].padStart(2, "0")}-${
        parts[0]
      }`;
    // assume DD-MM-YYYY
    return `${parts[0].padStart(2, "0")}-${parts[1].padStart(2, "0")}-${
      parts[2]
    }`;
  }

  return "";
};
