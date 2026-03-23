import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'WeRent - Car Rental Georgia',
  description:
    'Rent a car in Georgia with WeRent. 100% insurance, zero deposit, free delivery.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
