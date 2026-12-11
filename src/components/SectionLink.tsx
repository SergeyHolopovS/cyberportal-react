import clsx from 'clsx'
import { Link, useLocation } from 'react-router-dom'
import { sectionLabels, type SectionId } from '../data/navigation'

export function SectionLink({ section, onClick }: { section: SectionId; onClick?: () => void }) {
  const { hash } = useLocation()
  const selected = hash === '#' + section

  return (
    <Link
      to={`/#${section}`}
      onClick={onClick}
      className={clsx('interactive-link shrink-0', selected && 'text-accent')}
      aria-current={selected ? 'location' : undefined}
    >
      {sectionLabels[section]}
    </Link>
  )
}
