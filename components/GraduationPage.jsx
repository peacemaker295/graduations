'use client'
import { useState } from 'react'
import Header from './Header'
import Hero from './Hero'
import Invitation from './Invitation'
import EventDetails from './EventDetails'
import Letter from './Letter'
import Album from './Album'
import Reply from './Reply'
import BackgroundMusic from './BackgroundMusic'

export default function GraduationPage({ guest }) {
  const [opened, setOpened] = useState(false)
  return <>
    <Invitation guestName={guest?.name} onOpen={() => setOpened(true)}>
      <Header/>
      <main><Hero/><EventDetails/><Letter guest={guest}/><Album/><Reply guestName={guest?.name}/></main>
    </Invitation>
    <BackgroundMusic enabled={opened}/>
  </>
}
