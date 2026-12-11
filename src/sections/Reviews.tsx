import { reviewsUrl } from '../data/clubContacts'

const reviews = [
  {
    author: 'Александр Харьковский',
    quote: 'Хорошие игровые компьютеры, чисто и убрано администраторы работают очень хорошо помогают все настроить…',
  },
  {
    author: 'Николай Лидовской',
    quote: 'Отличное место, хорошие компы, с отличными девайсами, и добрыми администраторами, всегда помогут, всегда чисто и убрано',
  },
  {
    author: 'Максим Герасимов',
    quote: 'Очень хороший клуб, цены очень доступные, хорошие девайсы и кресла. К креслам отдельное внимание!!',
  },
]

export function Reviews() {
  return (
    <section className="flex flex-col gap-6.5 items-start overflow-clip pb-17.5 pt-20.25 px-16 relative shrink-0 w-full page-section" id="reviews">
      <div className="[word-break:break-word] flex flex-col gap-3.25 items-start overflow-clip relative shrink-0 w-full">
        <p className="font-sans font-semibold leading-4.25 relative shrink-0 text-accent text-[13px] tracking-[1.5px] whitespace-nowrap">
          05 / СООБЩЕСТВО
        </p>
        <div className="flex gap-7.5 items-center overflow-clip relative shrink-0 w-full section-heading">
          <h2 className="flex-[1_0_0] font-display font-bold leading-16.25 min-w-px relative text-ink text-[56px] tracking-[-0.7px]">
            ЧТО ГОВОРЯТ ИГРОКИ
          </h2>
          <p className="font-sans font-normal leading-6 relative shrink-0 text-muted w-102 whitespace-pre-wrap">{`5,0 ★  ·  Рейтинг клуба на Яндекс Картах`}</p>
        </div>
      </div>
      <ul className="grid w-full grid-cols-3 gap-4.5 max-[760px]:grid-cols-1">
        {reviews.map(({ author, quote }) => (
          <li key={author} className="min-w-0">
            <figure className="flex h-full flex-col gap-3.25 rounded-[5px] border border-outline bg-panel px-5.25 py-4.75">
              <p className="text-[15px] font-semibold tracking-[1.9px] text-accent" aria-label="5 из 5">★★★★★</p>
              <blockquote className="leading-5.5 wrap-break-word text-[15px]">«{quote}»</blockquote>
              <figcaption className="mt-auto text-[13px] leading-4.5 font-semibold text-muted">{author}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <a className="border border-outline border-solid flex flex-col items-start overflow-clip px-4.5 py-3.5 relative rounded-[5px] shrink-0 secondary-action" href={reviewsUrl}>
        <p className="[word-break:break-word] font-sans font-semibold leading-4.5 relative shrink-0 text-ink text-sm ">Все отзывы на Яндекс Картах ↗</p>
      </a>
    </section>
  )
}
