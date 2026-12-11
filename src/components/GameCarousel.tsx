import { useLayoutEffect, useRef, useState } from 'react'
import { games } from '../data/games'
import { ClubImage } from './ClubImage'

const arrowClass = 'grid size-11 place-items-center rounded border border-outline text-xl hover:border-accent hover:text-accent disabled:opacity-40 disabled:hover:border-outline disabled:hover:text-ink'

function normalize(value: string) {
  return value.toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

export function GameCarousel() {
  const [query, setQuery] = useState('')
  const [edges, setEdges] = useState({ atStart: true, atEnd: true })
  const trackRef = useRef<HTMLUListElement>(null)
  const words = normalize(query).split(' ').filter(Boolean)
  const matchingGames = games.filter(({ title, genre }) =>
    words.every((word) => normalize(title + ' ' + genre).includes(word)),
  )

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return

    // Native scrolling handles swipes and keyboard input. Read the actual
    // scroll boundaries again when the viewport changes size.
    function updateEdges() {
      if (!track) return
      setEdges({
        atStart: track.scrollLeft <= 1,
        atEnd: track.scrollWidth - track.clientWidth - track.scrollLeft <= 1,
      })
    }

    track.scrollLeft = 0
    updateEdges()
    const observer = new ResizeObserver(updateEdges)
    observer.observe(track)
    track.addEventListener('scroll', updateEdges, { passive: true })
    return () => {
      observer.disconnect()
      track.removeEventListener('scroll', updateEdges)
    }
  }, [query])

  function move(direction: number) {
    const track = trackRef.current
    const first = track?.children[0]
    const second = track?.children[1]
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return

    track?.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <div className="w-full min-w-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <label className="min-w-0 grow sm:max-w-sm">
          <span className="sr-only">Поиск игр</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск по названию или жанру"
            className="min-h-11 w-full rounded border border-outline bg-panel px-3 text-white placeholder:text-muted"
          />
        </label>
        <div className="flex gap-2">
          <button type="button" className={arrowClass} aria-label="Предыдущая игра" aria-controls="game-carousel" disabled={edges.atStart || matchingGames.length < 2} onClick={() => move(-1)}>‹</button>
          <button type="button" className={arrowClass} aria-label="Следующая игра" aria-controls="game-carousel" disabled={edges.atEnd || matchingGames.length < 2} onClick={() => move(1)}>›</button>
        </div>
      </div>
      <p className={matchingGames.length ? 'sr-only' : 'text-muted'} role="status">
        {matchingGames.length ? `Найдено игр: ${matchingGames.length}` : 'Игры не найдены. Попробуй другое название или жанр.'}
      </p>
      <ul
        ref={trackRef}
        id="game-carousel"
        aria-label="Каталог игр"
        tabIndex={matchingGames.length > 1 ? 0 : undefined}
        className="game-carousel relative flex snap-x snap-mandatory gap-3.5 overflow-x-auto overscroll-x-contain pb-2"
      >
        {matchingGames.map((game) => (
          <li key={game.title} className="game-slide min-w-0 shrink-0 snap-start overflow-hidden rounded-[5px] border border-outline bg-panel">
            <div className="relative aspect-205/249">
              <ClubImage alt="" loading="lazy" className="absolute inset-0 size-full object-cover" src={game.cover} />
            </div>
            <div className="px-3 py-3">
              <h3 className="text-[15px] font-semibold">{game.title}</h3>
              <p className="text-xs text-muted">{game.genre}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
