import { Link } from 'react-router-dom'
import { PAY_URL } from '../lib/seo'
import { Button } from './Button'
import { Wordmark } from './Wordmark'

const link = 'hidden px-1 py-2 text-sm text-charcoal/70 transition-colors hover:text-charcoal md:block'

/** A flat bar like oryne.org's, with the way back to the product. */
export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-charcoal/12 bg-white text-charcoal">
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center gap-6 px-6 md:px-10 lg:px-16">
        <Link to="/" aria-label="Oryne docs, home" className="flex shrink-0 items-center gap-3 text-[0.9375rem]">
          <Wordmark />
          <span className="border-l border-charcoal/20 pl-3 text-sm text-charcoal/70">Docs</span>
        </Link>
        <nav aria-label="Primary" className="ml-auto flex items-center gap-4 lg:gap-6">
          <a href={PAY_URL} className={link}>
            Oryne Pay
          </a>
          <a href={`${PAY_URL}/pricing`} className={link}>
            Pricing
          </a>
          <a href="https://github.com/m2moryne/Oryne" className={link}>
            GitHub
          </a>
          <Button href={`${PAY_URL}/app/developers`} variant="accent" size="sm">
            Developer console
          </Button>
        </nav>
      </div>
    </header>
  )
}
