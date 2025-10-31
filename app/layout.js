export const metadata = {
  title: 'LifeLink - Blood Donation Connector',
  description: 'Connecting donors with those in need. Save lives through blood donation.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
