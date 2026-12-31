import { defineConfig } from 'vite'
import { business } from './src/data.ts'

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'academy-metadata',
      transformIndexHtml(html) {
        const { name, street, city, state, zip, tel, facebook, instagram } = business
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'SportsActivityLocation',
          name,
          sport: 'Brazilian Jiu-Jitsu',
          telephone: tel,
          sameAs: [facebook, instagram],
          address: {
            '@type': 'PostalAddress',
            streetAddress: street,
            addressLocality: city,
            addressRegion: state,
            postalCode: zip,
            addressCountry: 'US',
          },
        }
        return html.replace(
          '<!--local-business-->',
          '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>',
        )
      },
    },
  ],
})
