const DAY = 86400000;

export const isHolidaySeason = (now = new Date()) => {
  const month = now.getMonth();
  const day = now.getDate();
  return month === 11 || (month === 0 && day <= 6);
};

export const daysUntil = (month: number, day: number, now = new Date()) => {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(now.getFullYear(), month, day);
  return Math.round((target.getTime() - today.getTime()) / DAY);
};
