import { PAY_URL } from '../lib/seo'
import { Container } from './Section'
import { Wordmark } from './Wordmark'

const link = 'text-muted transition-colors duration-300 hover:text-white'

export function Footer() {
  return (
    <footer className="tone-navy">
      <Container className="py-12">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <a href={PAY_URL} aria-label="Oryne Pay" className="block text-cream text-[1.75rem]">
            <Wordmark />
          </a>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm">
            <li><a href={PAY_URL} className={link}>Oryne Pay</a></li>
            <li><a href={`${PAY_URL}/status`} className={link}>Status</a></li>
            <li><a href={`${PAY_URL}/contact`} className={link}>Contact</a></li>
            <li><a href="https://github.com/m2moryne/Oryne" className={link}>GitHub</a></li>
            <li><a href={`${PAY_URL}/privacy`} className={link}>Privacy</a></li>
            <li><a href={`${PAY_URL}/terms`} className={link}>Terms</a></li>
          </ul>
        </div>
        <p className="mt-8 border-t border-line pt-6 text-sm text-muted">
          © {new Date().getFullYear()} Oryne Northbridge Network Limited. Oryne Pay is a product of{' '}
          <a href="https://oryne.org" className="underline-offset-4 hover:underline">Oryne</a>.
        </p>
      </Container>
    </footer>
  )
}
