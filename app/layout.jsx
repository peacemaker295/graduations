import './globals.css'
import { graduate } from '../data/graduation'

export const metadata = { title: `Thiệp tốt nghiệp · ${graduate.name}`, description: 'Thư mời tham dự lễ tốt nghiệp của ' + graduate.name }

export default function Layout({ children }) {
  return <html lang="vi"><body>{children}</body></html>
}
