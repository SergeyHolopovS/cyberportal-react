import { useRef, useState } from 'react'
import clsx from 'clsx'
import { Link } from 'react-router-dom'
import { SectionLink } from './SectionLink'
import { sectionLabels, type SectionId } from '../data/navigation'
import { phoneHref, phoneNumber } from '../data/clubContacts'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header
      className="w-full border-b border-divider"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          closeMenu()
          menuButton.current?.focus()
        }
      }}
    >
      <div className="site-header flex w-full items-center justify-between gap-4 px-16 py-5 max-[760px]:flex-wrap max-[760px]:py-3">
        <Link className="flex shrink-0 gap-0.75 font-display text-[25px] leading-8 font-bold tracking-[0.5px]" to="/" onClick={closeMenu}>
          <span className="text-ink">CYBER</span>
          <span className="text-accent">PORTAL</span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="hidden size-11 shrink-0 items-center justify-center rounded border border-outline text-ink max-[760px]:inline-flex"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" className="relative block size-5">
            <span className={clsx('absolute left-0 top-1 h-0.5 w-full rounded bg-current', menuOpen && 'translate-y-1.25 rotate-45')} />
            <span className={clsx('absolute left-0 top-2.25 h-0.5 w-full rounded bg-current', menuOpen && 'opacity-0')} />
            <span className={clsx('absolute left-0 top-3.5 h-0.5 w-full rounded bg-current', menuOpen && '-translate-y-1.25 -rotate-45')} />
          </span>
        </button>
        <nav
          id="site-navigation"
          className={clsx(
            'site-navigation flex items-center gap-7.5 text-sm font-semibold text-muted',
            'max-[760px]:order-last max-[760px]:w-full max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-0 max-[760px]:border-t max-[760px]:border-divider',
            '[&_a]:max-[760px]:flex [&_a]:max-[760px]:min-h-11 [&_a]:max-[760px]:items-center [&_a]:max-[760px]:px-2',
            !menuOpen && 'max-[760px]:hidden',
          )}
          aria-label="Разделы сайта"
        >
          {(Object.keys(sectionLabels) as SectionId[]).map((section) => (
            <SectionLink key={section} section={section} onClick={closeMenu} />
          ))}
          <div className="hidden max-[760px]:block">
            <a className="interactive-link" href={phoneHref} onClick={closeMenu}>{phoneNumber}</a>
          </div>
        </nav>
        <a className="interactive-link flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[15px] font-semibold max-[760px]:hidden" href={phoneHref}>
          <span className="text-[10px] text-accent" aria-hidden="true">●</span>
          {phoneNumber}
        </a>
      </div>
    </header>
  )
}
