import { fleet } from '@/data/fleet';
import { SITE_URL, WHATSAPP_NUMBER } from '@/lib/constants';

function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: 'Drive For Less Dubai',
    description:
      'Premium car rentals in Dubai at below-market rates. Luxury vehicles including Brabus, Lamborghini, G63, Bentley with free delivery and full insurance.',
    url: SITE_URL,
    telephone: `+${WHATSAPP_NUMBER}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dubai',
      addressCountry: 'AE',
    },
    priceRange: 'AED 1,000 - AED 3,000/day',
    openingHours: 'Mo-Su 00:00-23:59',
    areaServed: {
      '@type': 'City',
      name: 'Dubai',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function ProductSchemas() {
  const schemas = fleet.map((car) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${car.fullName} ${car.year} Rental`,
    description: `Rent a ${car.fullName} ${car.year} in Dubai — ${car.description}. AED ${car.pricing.ourPrice.toLocaleString()}/day with free delivery and full insurance.`,
    image: `${SITE_URL}${car.image}`,
    offers: {
      '@type': 'Offer',
      price: car.pricing.ourPrice.toString(),
      priceCurrency: 'AED',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/#fleet`,
    },
  }));

  return (
    <>
      {schemas.map((schema) => (
        <script
          key={schema.name}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

export default function JsonLd() {
  return (
    <>
      <LocalBusinessSchema />
      <ProductSchemas />
    </>
  );
}
