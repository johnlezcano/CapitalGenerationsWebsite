// Use the same breadcrumb definitions for visible navigation and JSON-LD.
const breadcrumbs = {
  '/services': [{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }],
  '/services/sdr-teams': [{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'SDR teams', href: '/services/sdr-teams' }],
  '/services/ae-teams': [{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'AE teams', href: '/services/ae-teams' }],
  '/services/full-sales-teams': [{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Full sales teams', href: '/services/full-sales-teams' }],
  '/how-it-works': [{ label: 'Home', href: '/' }, { label: 'How it works', href: '/how-it-works' }],
  '/industries/education': [{ label: 'Home', href: '/' }, { label: 'Education', href: '/industries/education' }],
  '/results': [{ label: 'Home', href: '/' }, { label: 'Results', href: '/results' }],
  '/about': [{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }],
  '/contact': [{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }],
  '/faq': [{ label: 'Home', href: '/' }, { label: 'FAQs', href: '/faq' }],
  '/video': [{ label: 'Home', href: '/' }, { label: 'Company video', href: '/video' }],
};

const services = {
  '/services/sdr-teams': { name: 'Outsourced SDR Teams', serviceType: 'Outsourced SDR services' },
  '/services/ae-teams': { name: 'Outsourced AE Teams', serviceType: 'Outsourced account executive services' },
  '/services/full-sales-teams': { name: 'Full Sales Teams', serviceType: 'Full sales team outsourcing' },
  '/industries/education': { name: 'Education Sales Development', serviceType: 'Education and EdTech sales development' },
};

export function pageBreadcrumbs(path) {
  return breadcrumbs[path] || [];
}

export function breadcrumbSchema(site, page) {
  const items = page.breadcrumbs || pageBreadcrumbs(page.path);
  if (items.length < 2) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${site.url}${page.path}#breadcrumb`,
    itemListElement: items.map(({ label, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: label,
      item: `${site.url}${href === '/' ? '' : href}`,
    })),
  };
}

export function serviceSchema(site, page) {
  const service = services[page.path];
  if (!service) return null;
  const pageUrl = `${site.url}${page.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: service.name,
    description: page.description,
    serviceType: service.serviceType,
    url: pageUrl,
    provider: { '@id': `${site.url}/#organization` },
    mainEntityOfPage: { '@id': `${pageUrl}/#webpage` },
  };
}
