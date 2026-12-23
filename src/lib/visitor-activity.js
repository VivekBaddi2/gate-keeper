function getLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getVisitorDateKey(visitor, today) {
  if (
    !visitor.checkInTime &&
    visitor.status !== "inside" &&
    visitor.status !== "completed"
  ) {
    return null;
  }

  if (visitor.checkInTime) {
    const checkInDate = new Date(visitor.checkInTime);
    if (!Number.isNaN(checkInDate.getTime())) return getLocalDateKey(checkInDate);
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(visitor.visitDate ?? "")) {
    return visitor.visitDate;
  }

  if (visitor.visitDay === "today") return getLocalDateKey(today);
  if (visitor.visitDay === "yesterday") {
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return getLocalDateKey(yesterday);
  }

  return null;
}

export function buildVisitorActivity(visitors, currentDate = new Date()) {
  const dates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate() - 6 + index,
    );

    return {
      key: getLocalDateKey(date),
      day: new Intl.DateTimeFormat("en", { weekday: "short" }).format(date),
      visitors: 0,
    };
  });
  const dateCounts = new Map(dates.map((date) => [date.key, date]));

  visitors.forEach((visitor) => {
    const visitDateKey = getVisitorDateKey(visitor, currentDate);
    const date = dateCounts.get(visitDateKey);

    if (date) date.visitors += 1;
  });

  return dates.map(({ day, visitors: visitorCount }) => ({
    day,
    visitors: visitorCount,
  }));
}