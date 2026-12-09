const DATE_FORMAT = { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' };
const DATE_TIME_FORMAT = {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'UTC',
};

const dateFormatter = new Intl.DateTimeFormat('en-US', DATE_FORMAT);
const dateTimeFormatter = new Intl.DateTimeFormat('en-US', DATE_TIME_FORMAT);
const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatDate(isoDate) {
  if (!isoDate) return 'Not set';
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

export function formatDateTime(isoDateTime) {
  return dateTimeFormatter.format(new Date(isoDateTime));
}

export function formatPrice(amount) {
  return currencyFormatter.format(amount);
}

export function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function truncate(text, maxLength) {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}
