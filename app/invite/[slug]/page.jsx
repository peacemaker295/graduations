import { notFound } from 'next/navigation'
import GraduationPage from '../../../components/GraduationPage'
import { findGuest, guestSlugs } from '../../../data/guests'

export const dynamicParams = false

export function generateStaticParams() {
  return guestSlugs()
}

export default async function GuestInvitation({ params }) {
  const { slug } = await params
  const guest = findGuest(slug)
  if (!guest) notFound()
  return <GraduationPage guest={guest} />
}
