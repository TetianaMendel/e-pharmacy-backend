
const days = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Kyiv',
  weekday: 'long',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);

  return hours * 60 + minutes;
};

export const getStoreStatus = (
  workingHours,
  now = new Date(),
) => {
  if (!workingHours) {
    return null;
  }

  const parts = formatter.formatToParts(now);

  const currentDay = parts
    .find((part) => part.type === 'weekday')
    .value.toLowerCase();

  const hours = Number(
    parts.find((part) => part.type === 'hour').value,
  );

  const minutes = Number(
    parts.find((part) => part.type === 'minute').value,
  );

  const currentTime = hours * 60 + minutes;

  const currentDayIndex = days.indexOf(currentDay);

  const previousDay = days[(currentDayIndex + 6) % 7];

  const todaySchedule = workingHours[currentDay];
  const yesterdaySchedule = workingHours[previousDay];

  if (todaySchedule) {
    const open = timeToMinutes(todaySchedule.open);
    const close = timeToMinutes(todaySchedule.close);

    if (open === 0 && close === 0) {
      return 'OPEN';
    }

    if (
      open < close &&
      currentTime >= open &&
      currentTime < close
    ) {
      return 'OPEN';
    }

    if (open > close && currentTime >= open) {
      return 'OPEN';
    }
  }

  if (yesterdaySchedule) {
    const open = timeToMinutes(yesterdaySchedule.open);
    const close = timeToMinutes(yesterdaySchedule.close);

    if (open > close && currentTime < close) {
      return 'OPEN';
    }
  }

  if (
    todaySchedule === undefined ||
    yesterdaySchedule === undefined
  ) {
    return null;
  }

  return 'CLOSE';
};
