import { Helmet } from 'react-helmet-async'

export default function SEO({ 
  title, 
  description, 
  url = 'https://biyikmetal.com', 
  type = 'website' 
}) {
  const siteName = 'Bıyık Metal Hurdacılık'
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      {/* Open Graph / Facebook / WhatsApp */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:image" content="/og-image.jpg" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="/og-image.jpg" />
    </Helmet>
  )
}
