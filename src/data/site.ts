export const SITE = {
  name: 'Cortavia',
  legalName: 'CORTAVIA AI Solutions',
  url: 'https://cortavia.in',
  email: 'contact@cortavia.in',
  tagline: 'Safely into AI',
  year: 2026,
};

export function mailto(subject?: string, body?: string): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${SITE.email}${params.length ? `?${params.join('&')}` : ''}`;
}
