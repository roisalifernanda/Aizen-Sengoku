import { Helmet } from 'react-helmet-async'
import { profile } from '../../data/profile'

export default function Seo({
  title,
  description,
  image = '/og-image.png',
  type = 'website',
}) {
  const defaultTitle = `${profile.brand} | ${profile.role}`
  const pageTitle = title ? `${title} | ${profile.brand}` : defaultTitle
  const pageDescription =
    description ||
    `${profile.brand} - ${profile.role}. Portfolio profesional berisikan proyek, keahlian, pengalaman, dan kontak kerja.`

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}
