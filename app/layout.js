import './globals.css'

export const metadata = {
  title: 'Coaxxion Business Solutions | Pure-Play ServiceNow Experts',
  description: 'ServiceNow done right — connecting portfolio management, IT operations, asset governance and service delivery into one platform, with the process foundations AI demands.',
  keywords: 'ServiceNow, SPM, ITSM, ITOM, ITAM, AI, automation, consulting, implementation, Montreal, Canada',
  openGraph: {
    title: 'Coaxxion Business Solutions',
    description: 'We turn strategic ambition into operational reality. Pure-play ServiceNow partner.',
    url: 'https://www.coaxxion.com',
    siteName: 'Coaxxion Business Solutions',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
