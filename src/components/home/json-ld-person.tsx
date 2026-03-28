const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Kunanon Jarat',
  jobTitle: 'Blockchain Product Developer',
  worksFor: {
    '@type': 'Organization',
    name: 'GoGoCash',
  },
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  sameAs: [] as string[],
}

export function JsonLdPerson(): React.ReactElement {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
    />
  )
}
