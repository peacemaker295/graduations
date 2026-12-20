import Header from './Header'
import Hero from './Hero'
import Invitation from './Invitation'
import EventDetails from './EventDetails'
import Journey from './Journey'
import Letter from './Letter'
import Album from './Album'
import Reply from './Reply'

export default function GraduationPage({ guest }) {
  return <Invitation guestName={guest?.name}>
    <Header />
    <main>
      <Hero />
      <EventDetails />
      <Journey />
      <Letter guest={guest} />
      <Album />
      <Reply guestName={guest?.name} />
    </main>
  </Invitation>
}
