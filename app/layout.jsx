import './globals.css'
import { graduate } from '../data/graduation'

export const metadata = { title: `Graduation invitation · ${graduate.name}`, description: 'Join the graduation celebration of ' + graduate.name }

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
