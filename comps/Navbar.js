import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const LINKS = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#contact', id: 'contact', label: 'Contact' },
]

const Navbar = () => {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)

      const sections = LINKS.map((link) => document.getElementById(link.id)).filter(Boolean)
      const offset = window.scrollY + 120
      let current = ''

      for (const section of sections) {
        if (section.offsetTop <= offset) {
          current = section.id
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
        current = 'contact'
      }

      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goHomeSection = (hash) => (event) => {
    setOpen(false)
    if (router.pathname !== '/') {
      return
    }
    event.preventDefault()
    const id = hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(null, '', hash)
    }
  }

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <Link href="/#top">
        <a className="nav-brand" onClick={goHomeSection('#top')}>
          Sizwe Mnothoza
        </a>
      </Link>

      <button
        type="button"
        className="nav-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">{open ? '×' : '≡'}</span>
      </button>

      <ul className={`nav-links${open ? ' is-open' : ''}`}>
        {LINKS.map((link) => (
          <li key={link.id}>
            <Link href={`/${link.href}`}>
              <a
                className={active === link.id ? 'is-active' : undefined}
                onClick={goHomeSection(link.href)}
              >
                {link.label}
              </a>
            </Link>
          </li>
        ))}
      </ul>
    </header>
  )
}

export default Navbar
